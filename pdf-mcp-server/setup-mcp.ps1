# PowerShell 腳本：自動配置 PDF Reader MCP Server

Write-Host "=== PDF Reader MCP Server 配置腳本 ===" -ForegroundColor Cyan

# 設定配置文件路徑
$claudeConfigDir = "$env:APPDATA\Claude"
$claudeConfigPath = "$claudeConfigDir\claude_desktop_config.json"
$serverPath = $PSScriptRoot

Write-Host "`n檢查 Claude Desktop 配置目錄..." -ForegroundColor Yellow

# 檢查目錄是否存在
if (-Not (Test-Path $claudeConfigDir)) {
    Write-Host "創建 Claude 配置目錄：$claudeConfigDir" -ForegroundColor Green
    New-Item -ItemType Directory -Path $claudeConfigDir -Force | Out-Null
}

# 讀取或創建配置
$config = @{
    mcpServers = @{}
}

if (Test-Path $claudeConfigPath) {
    Write-Host "讀取現有配置文件..." -ForegroundColor Yellow
    $existingConfig = Get-Content $claudeConfigPath -Raw | ConvertFrom-Json
    $config = $existingConfig

    if (-Not $config.mcpServers) {
        $config | Add-Member -MemberType NoteProperty -Name "mcpServers" -Value @{} -Force
    }
} else {
    Write-Host "未找到現有配置，將創建新配置..." -ForegroundColor Yellow
}

# 添加 PDF Reader MCP Server 配置
$serverJsPath = Join-Path $serverPath "server.js"
$serverJsPath = $serverJsPath -replace '\\', '\\'

Write-Host "`n添加 PDF Reader MCP Server 配置..." -ForegroundColor Green
Write-Host "Server 路徑：$serverJsPath" -ForegroundColor Gray

$config.mcpServers | Add-Member -MemberType NoteProperty -Name "pdf-reader" -Value @{
    command = "node"
    args = @($serverJsPath)
} -Force

# 保存配置
$config | ConvertTo-Json -Depth 10 | Set-Content $claudeConfigPath -Encoding UTF8

Write-Host "`n✓ 配置完成！" -ForegroundColor Green
Write-Host "`n配置文件位置：$claudeConfigPath" -ForegroundColor Cyan

Write-Host "`n=== 下一步 ===" -ForegroundColor Cyan
Write-Host "1. 重啟 Claude Desktop 應用程式"
Write-Host "2. MCP Server 將自動啟動"
Write-Host "3. 您可以開始使用以下工具："
Write-Host "   - read_pdf: 讀取 PDF 文件內容"
Write-Host "   - list_pdfs: 列出所有 PDF 文件"
Write-Host "   - get_pdf_info: 獲取 PDF 元數據"

Write-Host "`n=== Test Commands ===" -ForegroundColor Cyan
Write-Host "In Claude, type:" -ForegroundColor Yellow
Write-Host "  'Please use list_pdfs tool to list all PDF files in docs directory'" -ForegroundColor White

Write-Host "`nConfiguration:" -ForegroundColor Cyan
$config | ConvertTo-Json -Depth 10

Write-Host "`nPress Enter to continue..."

