# PDF Reader MCP Server

這是一個用於準確讀取 PDF 文件的 MCP (Model Context Protocol) server。

## 功能

- **read_pdf**: 準確讀取 PDF 文件的完整內容，包含文字提取和元數據信息
- **list_pdfs**: 列出指定目錄中的所有 PDF 文件
- **get_pdf_info**: 獲取 PDF 文件的元數據信息（頁數、標題、作者等）

## 安裝

1. 安裝依賴包：
```bash
npm install
```

2. 測試 server 是否正常運行：
```bash
npm start
```

## 配置 Claude Code 使用此 MCP Server

### 方法 1：使用 claude_desktop_config.json（推薦）

在您的 Claude Desktop 配置文件中添加此 MCP server：

**Windows 配置文件位置**：
```
%APPDATA%\Claude\claude_desktop_config.json
```

**完整路徑**：
```
C:\Users\walter.huang\AppData\Roaming\Claude\claude_desktop_config.json
```

**配置內容**：
```json
{
  "mcpServers": {
    "pdf-reader": {
      "command": "node",
      "args": [
        "c:\\Users\\walter.huang\\Documents\\github\\cares-test\\server.js"
      ]
    }
  }
}
```

### 方法 2：使用 Claude Code CLI 配置

如果您使用 Claude Code CLI，配置文件位置：
```
C:\Users\walter.huang\.claude\config.json
```

添加相同的配置內容。

## 使用方法

配置完成後，重啟 Claude Desktop 或 Claude Code，然後您可以使用以下命令：

### 1. 列出所有 PDF 文件
```
請使用 list_pdfs 工具列出 docs 目錄中的所有 PDF 文件
```

### 2. 讀取 PDF 文件
```
請使用 read_pdf 工具讀取 docs/2.1_2021_ALL_SR_II-A(120)_202207.pdf
```

### 3. 獲取 PDF 信息
```
請使用 get_pdf_info 工具查看 docs/2.1_2021_ALL_SR_II-A(120)_202207.pdf 的信息
```

## 技術細節

- **語言**: Node.js (ES Modules)
- **MCP SDK**: @modelcontextprotocol/sdk
- **PDF 解析庫**: pdf-parse
- **傳輸方式**: stdio (標準輸入輸出)

## 支援的 PDF 格式

此 server 支援大多數標準 PDF 文件，包括：
- 文字型 PDF
- 含有元數據的 PDF
- 多頁 PDF 文件

## 注意事項

- 對於掃描版 PDF（圖片型），需要額外的 OCR 處理才能提取文字
- 非常大的 PDF 文件可能需要較長的處理時間
- 確保 PDF 文件路徑正確且文件存在

## 故障排除

### Server 無法啟動
1. 檢查 Node.js 是否已安裝：`node --version`
2. 確認依賴已安裝：`npm install`
3. 檢查配置文件路徑是否正確

### 找不到 PDF 文件
1. 確認文件路徑正確
2. 可以使用絕對路徑或相對於 docs 目錄的路徑
3. 使用 list_pdfs 工具查看可用的 PDF 文件

## 範例

### 讀取特定 PDF
```javascript
{
  "tool": "read_pdf",
  "arguments": {
    "file_path": "2.1_2021_ALL_SR_II-A(120)_202207.pdf"
  }
}
```

### 列出所有 PDF
```javascript
{
  "tool": "list_pdfs",
  "arguments": {
    "directory": "c:\\Users\\walter.huang\\Documents\\github\\cares-test\\docs"
  }
}
```
