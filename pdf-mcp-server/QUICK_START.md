# PDF Reader MCP Server - 快速開始指南

## ✅ 已完成的設置

1. ✓ 已安裝所有依賴包
2. ✓ MCP Server 已創建並測試通過
3. ✓ 配置文件已準備就緒

## 🚀 立即啟用（僅需 3 步）

### 步驟 1：複製配置文件

將以下配置複製到您的 Claude Desktop 配置文件中：

**配置文件位置**：
```
C:\Users\walter.huang\AppData\Roaming\Claude\claude_desktop_config.json
```

**配置內容**（直接複製）：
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

### 步驟 2：重啟 Claude Desktop

關閉並重新開啟 Claude Desktop 應用程式。

### 步驟 3：測試功能

在 Claude 中輸入以下命令測試：

```
請列出 docs 目錄中的所有 PDF 文件
```

或

```
請讀取 2.1_2021_ALL_SR_II-A(120)_202207.pdf 文件的內容
```

## 📋 可用的工具

### 1. list_pdfs
列出目錄中的所有 PDF 文件

**範例**：
```
請使用 list_pdfs 工具列出所有 PDF 文件
```

### 2. read_pdf
完整讀取 PDF 文件的內容和元數據

**範例**：
```
請讀取 docs/2.1_2021_ALL_SR_II-A(120)_202207.pdf
```

### 3. get_pdf_info
獲取 PDF 文件的詳細信息（不含內容）

**範例**：
```
請查看 2.1_2021_ALL_SR_II-A(120)_202207.pdf 的信息
```

## 🎯 您的 PDF 文件

已在 docs 目錄中發現以下 PDF 文件：

1. **2.1_2021_ALL_SR_II-A(120)_202207.pdf** (1.3 MB) ← 您當前打開的文件
2. 1_2021_B-ALL_21天以前.pdf (117 KB)
3. 3_2021_B-ALL_四週黃藥.pdf (146 KB)
4. 13PW住院團衛紀錄單2018_兒童.pdf (56 KB)
5. 13PW住院團衛紀錄單2018_兒童(不注射化療者).pdf (54 KB)
6. 13PW住院團衛紀錄單2018-嬰幼兒.pdf (58 KB)

## 🔧 手動配置方法

如果自動配置不起作用，請手動操作：

1. 打開文件管理器
2. 在地址欄輸入：`%APPDATA%\Claude`
3. 打開或創建 `claude_desktop_config.json` 文件
4. 貼上上面的配置內容
5. 保存文件
6. 重啟 Claude Desktop

## ❓ 故障排除

### 問題：找不到配置文件
**解決**：手動創建 `C:\Users\walter.huang\AppData\Roaming\Claude` 目錄

### 問題：MCP Server 無法啟動
**解決**：確認 Node.js 已安裝，運行 `node --version` 檢查

### 問題：找不到 PDF 文件
**解決**：使用完整文件名，例如 `2.1_2021_ALL_SR_II-A(120)_202207.pdf`

## 📞 需要幫助？

查看完整文檔：[README.md](README.md)
