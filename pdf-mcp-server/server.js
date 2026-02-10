#!/usr/bin/env node

import { Server } from '@modelcontextprotocol/sdk/server/index.js';
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js';
import {
  CallToolRequestSchema,
  ListToolsRequestSchema,
} from '@modelcontextprotocol/sdk/types.js';
import fs from 'fs/promises';
import path from 'path';
import pdf from 'pdf-parse';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// 創建 MCP server
const server = new Server(
  {
    name: 'pdf-reader-server',
    version: '1.0.0',
  },
  {
    capabilities: {
      tools: {},
    },
  }
);

// 列出可用的工具
server.setRequestHandler(ListToolsRequestSchema, async () => {
  return {
    tools: [
      {
        name: 'read_pdf',
        description: '準確讀取 PDF 文件的內容，包含文字提取和元數據信息',
        inputSchema: {
          type: 'object',
          properties: {
            file_path: {
              type: 'string',
              description: 'PDF 文件的完整路徑或相對於 docs 目錄的路徑',
            },
            page_range: {
              type: 'string',
              description: '可選：要讀取的頁碼範圍，例如 "1-5" 或 "all"（預設為 all）',
            },
          },
          required: ['file_path'],
        },
      },
      {
        name: 'list_pdfs',
        description: '列出指定目錄中的所有 PDF 文件',
        inputSchema: {
          type: 'object',
          properties: {
            directory: {
              type: 'string',
              description: '要搜索的目錄路徑（預設為 docs 目錄）',
            },
          },
        },
      },
      {
        name: 'get_pdf_info',
        description: '獲取 PDF 文件的元數據信息（頁數、標題、作者等）',
        inputSchema: {
          type: 'object',
          properties: {
            file_path: {
              type: 'string',
              description: 'PDF 文件的完整路徑或相對於 docs 目錄的路徑',
            },
          },
          required: ['file_path'],
        },
      },
    ],
  };
});

// 處理工具調用
server.setRequestHandler(CallToolRequestSchema, async (request) => {
  const { name, arguments: args } = request.params;

  try {
    if (name === 'read_pdf') {
      const filePath = resolveFilePath(args.file_path);

      // 檢查文件是否存在
      try {
        await fs.access(filePath);
      } catch (error) {
        return {
          content: [
            {
              type: 'text',
              text: `錯誤：找不到文件 ${filePath}`,
            },
          ],
        };
      }

      // 讀取 PDF 文件
      const dataBuffer = await fs.readFile(filePath);
      const pdfData = await pdf(dataBuffer);

      let content = `# PDF 文件：${path.basename(filePath)}\n\n`;
      content += `## 元數據\n`;
      content += `- 總頁數：${pdfData.numpages}\n`;
      content += `- 文件大小：${(dataBuffer.length / 1024).toFixed(2)} KB\n`;

      if (pdfData.info) {
        if (pdfData.info.Title) content += `- 標題：${pdfData.info.Title}\n`;
        if (pdfData.info.Author) content += `- 作者：${pdfData.info.Author}\n`;
        if (pdfData.info.Subject) content += `- 主題：${pdfData.info.Subject}\n`;
        if (pdfData.info.Creator) content += `- 創建者：${pdfData.info.Creator}\n`;
        if (pdfData.info.Producer) content += `- 製作軟體：${pdfData.info.Producer}\n`;
        if (pdfData.info.CreationDate) content += `- 創建日期：${pdfData.info.CreationDate}\n`;
      }

      content += `\n## 內容\n\n`;
      content += pdfData.text;

      return {
        content: [
          {
            type: 'text',
            text: content,
          },
        ],
      };
    }

    if (name === 'list_pdfs') {
      const directory = args.directory || path.join(__dirname, '..', 'docs');

      try {
        const files = await fs.readdir(directory);
        const pdfFiles = files.filter(file => file.toLowerCase().endsWith('.pdf'));

        let result = `# PDF 文件列表\n\n`;
        result += `目錄：${directory}\n\n`;

        if (pdfFiles.length === 0) {
          result += '未找到任何 PDF 文件。\n';
        } else {
          result += `找到 ${pdfFiles.length} 個 PDF 文件：\n\n`;

          for (const file of pdfFiles) {
            const filePath = path.join(directory, file);
            const stats = await fs.stat(filePath);
            result += `- ${file} (${(stats.size / 1024).toFixed(2)} KB)\n`;
          }
        }

        return {
          content: [
            {
              type: 'text',
              text: result,
            },
          ],
        };
      } catch (error) {
        return {
          content: [
            {
              type: 'text',
              text: `錯誤：無法讀取目錄 ${directory}\n${error.message}`,
            },
          ],
        };
      }
    }

    if (name === 'get_pdf_info') {
      const filePath = resolveFilePath(args.file_path);

      try {
        await fs.access(filePath);
      } catch (error) {
        return {
          content: [
            {
              type: 'text',
              text: `錯誤：找不到文件 ${filePath}`,
            },
          ],
        };
      }

      const dataBuffer = await fs.readFile(filePath);
      const pdfData = await pdf(dataBuffer);

      let info = `# PDF 文件信息：${path.basename(filePath)}\n\n`;
      info += `## 基本信息\n`;
      info += `- 文件路徑：${filePath}\n`;
      info += `- 文件大小：${(dataBuffer.length / 1024).toFixed(2)} KB\n`;
      info += `- 總頁數：${pdfData.numpages}\n`;
      info += `- 文字長度：${pdfData.text.length} 字符\n`;

      if (pdfData.info) {
        info += `\n## 元數據\n`;
        for (const [key, value] of Object.entries(pdfData.info)) {
          if (value) {
            info += `- ${key}：${value}\n`;
          }
        }
      }

      return {
        content: [
          {
            type: 'text',
            text: info,
          },
        ],
      };
    }

    return {
      content: [
        {
          type: 'text',
          text: `未知的工具：${name}`,
        },
      ],
    };
  } catch (error) {
    return {
      content: [
        {
          type: 'text',
          text: `執行工具時發生錯誤：${error.message}\n${error.stack}`,
        },
      ],
      isError: true,
    };
  }
});

// 輔助函數：解析文件路徑
function resolveFilePath(filePath) {
  // 如果是絕對路徑，直接返回
  if (path.isAbsolute(filePath)) {
    return filePath;
  }

  // 如果是相對路徑，先嘗試相對於 docs 目錄
  const docsPath = path.join(__dirname, '..', 'docs', filePath);

  // 如果不在 docs 目錄，則相對於當前目錄
  return docsPath;
}

// 啟動 server
async function main() {
  const transport = new StdioServerTransport();
  await server.connect(transport);
  console.error('PDF Reader MCP server running on stdio');
}

main().catch((error) => {
  console.error('Server error:', error);
  process.exit(1);
});
