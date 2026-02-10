# CARES Test - PDF 閱讀與分析

這個專案包含醫療相關的 PDF 文件以及一個用於讀取和分析這些文件的 MCP server。

## 📁 專案結構

```
cares-test/
├── docs/                          # PDF 文件目錄
│   ├── 2.1_2021_ALL_SR_II-A(120)_202207.pdf
│   ├── 1_2021_B-ALL_21天以前.pdf
│   ├── 3_2021_B-ALL_四週黃藥.pdf
│   └── ... (其他醫療文件)
│
└── pdf-mcp-server/                # MCP Server 目錄
    ├── server.js                  # MCP server 主程式
    ├── package.json               # 依賴配置
    ├── node_modules/              # 依賴包
    ├── README.md                  # 完整文檔
    ├── QUICK_START.md             # 快速開始指南
    ├── TEST_GUIDE.md              # 測試指南
    └── setup-mcp.ps1              # 配置腳本
```

## 🚀 快速開始

### 1. MCP Server 已配置完成

PDF Reader MCP Server 已經配置在您的 Claude Desktop 中。

**配置位置**：
```
C:\Users\walter.huang\AppData\Roaming\Claude\claude_desktop_config.json
```

**Server 路徑**：
```
c:\Users\walter.huang\Documents\github\cares-test\pdf-mcp-server\server.js
```

### 2. 使用方法

在 Claude Desktop 中直接提問即可：

```
請列出 docs 目錄中的所有 PDF 文件
```

```
請讀取 2.1_2021_ALL_SR_II-A(120)_202207.pdf 的內容
```

```
請分析所有 B-ALL 相關的醫療文件
```

## 📚 PDF 文件清單

### 醫療文件（docs/）

1. **2.1_2021_ALL_SR_II-A(120)_202207.pdf** (1.32 MB)
2. **1_2021_B-ALL_21天以前.pdf** (117 KB)
3. **3_2021_B-ALL_四週黃藥.pdf** (146 KB)
4. **13PW住院團衛紀錄單2018_兒童.pdf** (56 KB)
5. **13PW住院團衛紀錄單2018_兒童(不注射化療者).pdf** (54 KB)
6. **13PW住院團衛紀錄單2018-嬰幼兒.pdf** (58 KB)

## 🛠️ MCP Server 功能

### 可用工具

| 工具 | 功能 |
|------|------|
| `read_pdf` | 完整讀取 PDF 文件內容和元數據 |
| `list_pdfs` | 列出目錄中的所有 PDF 文件 |
| `get_pdf_info` | 獲取 PDF 文件信息（頁數、大小等） |

### 技術規格

- **語言**: Node.js (ES Modules)
- **MCP SDK**: @modelcontextprotocol/sdk v1.0.4
- **PDF 解析**: pdf-parse v1.1.1
- **傳輸**: stdio (標準輸入輸出)

## 📖 詳細文檔

更多資訊請參考：

- **完整文檔**: [pdf-mcp-server/README.md](pdf-mcp-server/README.md)
- **快速開始**: [pdf-mcp-server/QUICK_START.md](pdf-mcp-server/QUICK_START.md)
- **測試指南**: [pdf-mcp-server/TEST_GUIDE.md](pdf-mcp-server/TEST_GUIDE.md)

## 🔄 維護

### 更新依賴

```bash
cd pdf-mcp-server
npm update
```

### 重新配置

```bash
cd pdf-mcp-server
powershell -ExecutionPolicy Bypass -File setup-mcp.ps1
```

## 📝 注意事項

- 重啟 Claude Desktop 後 MCP server 才會生效
- PDF 文件應放在 `docs/` 目錄中
- 支援中文文件名和內容
- 大型 PDF 文件可能需要較長處理時間

## 🆘 故障排除

如果遇到問題，請查看：
1. 確認 Node.js 已安裝：`node --version`
2. 檢查配置文件路徑是否正確
3. 查看 [TEST_GUIDE.md](pdf-mcp-server/TEST_GUIDE.md) 中的故障排除章節

---

**專案用途**: 醫療文件分析與研究
**建立日期**: 2026-02-05
**MCP Server 版本**: 1.0.0
