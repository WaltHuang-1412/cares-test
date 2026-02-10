# PDF Reader MCP Server - 測試指南

## ✅ 設置狀態

- ✓ MCP Server 已創建：[server.js](server.js)
- ✓ 依賴已安裝（93 個 npm 包）
- ✓ 配置已添加到 Claude Desktop
- ✓ 準備就緒！

## 🎯 下一步：重啟並測試

### 1. 重啟 Claude Desktop

**重要**：關閉 Claude Desktop 應用程式並重新啟動，以載入新的 MCP server 配置。

### 2. 測試命令

重啟後，在 Claude 中嘗試以下命令：

#### 測試 1：列出所有 PDF 文件
```
請列出 docs 目錄中的所有 PDF 文件
```

**預期結果**：顯示 6 個 PDF 文件的列表

---

#### 測試 2：查看 PDF 信息
```
請查看 2.1_2021_ALL_SR_II-A(120)_202207.pdf 的詳細信息
```

**預期結果**：顯示文件大小、頁數、元數據等

---

#### 測試 3：讀取 PDF 內容
```
請讀取 2.1_2021_ALL_SR_II-A(120)_202207.pdf 的完整內容
```

**預期結果**：顯示 PDF 的完整文字內容和元數據

---

#### 測試 4：讀取其他 PDF
```
請讀取 1_2021_B-ALL_21天以前.pdf
```

## 📋 可用的工具

| 工具名稱 | 功能 | 使用場景 |
|---------|------|---------|
| `list_pdfs` | 列出目錄中的所有 PDF | 查找可用的 PDF 文件 |
| `get_pdf_info` | 獲取 PDF 元數據 | 快速查看文件信息 |
| `read_pdf` | 完整讀取 PDF | 提取和分析 PDF 內容 |

## 🔍 您的 PDF 文件清單

在 `docs/` 目錄中：

1. **2.1_2021_ALL_SR_II-A(120)_202207.pdf** (1.32 MB)
2. **1_2021_B-ALL_21天以前.pdf** (117 KB)
3. **3_2021_B-ALL_四週黃藥.pdf** (146 KB)
4. **13PW住院團衛紀錄單2018_兒童.pdf** (56 KB)
5. **13PW住院團衛紀錄單2018_兒童(不注射化療者).pdf** (54 KB)
6. **13PW住院團衛紀錄單2018-嬰幼兒.pdf** (58 KB)

## 💡 使用技巧

### 直接提問方式
您不需要明確提到工具名稱，可以直接問：

- "這個 PDF 有多少頁？"
- "幫我讀取這個醫療文件的內容"
- "docs 目錄裡有哪些 PDF？"
- "總結一下這個 PDF 的主要內容"

Claude 會自動選擇合適的工具來回答您的問題。

### 批量處理
您也可以要求處理多個文件：

```
請讀取所有 B-ALL 相關的 PDF 文件並總結主要內容
```

### 進階分析
結合其他能力進行深度分析：

```
請讀取 2.1_2021_ALL_SR_II-A(120)_202207.pdf，
並提取出所有的藥物名稱和劑量信息，
以表格形式整理
```

## 🐛 故障排除

### 問題：重啟後看不到 MCP server

**檢查步驟**：
1. 確認配置文件正確：
   ```
   C:\Users\walter.huang\AppData\Roaming\Claude\claude_desktop_config.json
   ```

2. 檢查 server.js 是否存在：
   ```
   c:\Users\walter.huang\Documents\github\cares-test\server.js
   ```

3. 驗證 Node.js 是否可用：
   ```bash
   node --version
   ```

### 問題：無法讀取 PDF

**可能原因**：
- 文件路徑錯誤：確保使用正確的文件名
- 文件權限問題：檢查文件是否可讀
- PDF 格式問題：某些加密或受保護的 PDF 可能無法讀取

### 問題：中文顯示亂碼

**解決方案**：
當前版本已優化中文支持。如果仍有問題，請提供具體的 PDF 文件以便調試。

## 📚 相關文檔

- [完整文檔](README.md)
- [快速開始](QUICK_START.md)
- [配置範例](claude_desktop_config.example.json)

## 🎉 準備完成！

您的 PDF Reader MCP Server 已經完全配置好了！

**現在請：**
1. 關閉並重啟 Claude Desktop
2. 嘗試上面的測試命令
3. 開始分析您的醫療文件 PDF

祝使用愉快！🚀
