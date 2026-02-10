# B-ALL 治療記錄系統

## 📋 系統概述

這是一個完整的 **TPOG ALL-2021, B-ALL** 急性淋巴性白血病治療記錄系統，涵蓋所有 4 個治療階段。

## 📁 系統架構

```
web/
├── induction/              引導期 (21天)
│   ├── induction-daily.html
│   ├── induction-summary.html
│   ├── 1_2021_B-ALL_21天以前.pdf
│   └── README.md
│
├── consolidation/          鞏固期 (56天，4個循環)
│   ├── consolidation-daily.html
│   ├── consolidation-summary.html
│   ├── 3_2021_B-ALL_四週黃藥.pdf
│   └── README.md
│
└── maintenance-reinduction/   再引導期 + 維持期
    ├── reinduction-daily.html
    ├── reinduction-summary.html
    ├── maintenance-daily.html
    ├── maintenance-summary.html
    ├── 2.1_2021_ALL_SR_II-A(120)_202207.pdf
    └── README.md
```

## 🎯 治療階段說明

| 階段 | 英文 | 療程 | 目的 |
|------|------|------|------|
| **引導期** | Induction | 21天 (3週) | 誘導緩解，清除白血病細胞 |
| **鞏固期** | Consolidation | 56天 (8週) | 鞏固緩解，消滅殘留細胞 |
| **再引導期** | Re-induction | 21天 (3週) | 強化治療，防止復發 |
| **維持期** | Maintenance | 30個月 (120週) | 長期維持，預防復發 |

## 🚀 快速開始

### 1️⃣ 引導期 (Induction)
```bash
cd induction
start induction-daily.html    # 每日記錄
start induction-summary.html  # 療程總覽
```

### 2️⃣ 鞏固期 (Consolidation)
```bash
cd consolidation
start consolidation-daily.html    # 每日記錄
start consolidation-summary.html  # 療程總覽
```

### 3️⃣ 再引導期 + 維持期 (Re-induction + Maintenance)
```bash
cd maintenance-reinduction
start reinduction-daily.html    # 再引導期每日記錄
start reinduction-summary.html  # 再引導期療程總覽
start maintenance-daily.html    # 維持期每週記錄
start maintenance-summary.html  # 維持期療程總覽
```

## 💊 各階段藥物總覽

### 引導期 (21天)
- Prednisolone (口服) - 每天
- Oncovin (靜脈注射) - Day 1, 8, 15
- Epirubicin (靜脈注射) - Day 1, (Day 8評估)
- L-Asp (肌肉注射) - Day 3, 5, 7, 10, 12, 14, 17, 19, 21
- TIT (鞘內注射) - Day 1, 15

### 鞏固期 (56天)
- 6MP (口服，睡前) - 每天
- MTX (靜脈輸注) - Day 1, 15, 29, 43
- Leucovorin - MTX後42小時
- TIT (鞘內注射) - Day 1, 15, 29, 43

### 再引導期 (21天)
- (詳見 reinduction/README.md)

### 維持期 (30個月，120週)
- (詳見 maintenance/README.md)

## ✨ 系統特色

- ✅ **專業 UI 設計**: Heroicons SVG + 醫療配色
- ✅ **無障礙設計**: WCAG AAA 標準
- ✅ **完全響應式**: 手機/平板/桌面
- ✅ **自動儲存**: 每 30 秒自動儲存
- ✅ **資料同步**: daily 和 summary 自動同步
- ✅ **本地儲存**: localStorage，不上傳伺服器
- ✅ **離線使用**: 完全離線可用
- ✅ **列印友善**: 可直接列印為 PDF

## 💾 資料管理

### 資料儲存位置
- 瀏覽器 localStorage
- **不會上傳到任何伺服器**
- 兩個檔案自動共享資料

### 備份建議
1. 定期使用「匯出所有資料」功能
2. 匯出格式：JSON
3. 列印為 PDF 作為紙本備份

## 📞 使用者角色

### 👩‍⚕️ 護理人員
- 使用 **daily.html** 進行每日記錄
- 勾選藥物、記錄時間、輸入血液數據

### 👨‍⚕️ 主治醫師
- 使用 **summary.html** 查看整體進度
- 檢查用藥順從度、觀察血液指標趨勢

### 👨‍👩‍👧 家屬
- 使用 **summary.html** 了解治療進度
- 列印完整記錄、準備回診資料

## ⚠️ 重要注意事項

1. ✅ 本表單僅供**醫療記錄**使用
2. ✅ 請依照**醫師指示**進行治療
3. ✅ 不可擅自調整藥物劑量
4. ✅ 定期進行血液檢查
5. ✅ 如有異常請立即聯繫醫療團隊

## 🔧 技術細節

- **前端**: HTML5 + JavaScript
- **CSS**: Tailwind CSS (CDN)
- **字體**: Google Fonts (Figtree + Noto Sans)
- **圖標**: Heroicons (SVG)
- **儲存**: localStorage API

## 📄 文件說明

每個階段資料夾內都有詳細的 README.md，包含：
- 療程資訊
- 藥物時程表
- 使用方法
- 注意事項

---

**版本**: 1.0.0
**最後更新**: 2026-02-06
**來源**: TPOG ALL-2021, B-ALL 治療計劃


## 📁 13PW 護理衛教記錄系統

### 🆕 新增！護理部團體護理指導活動記錄表

位於 `web/nursing-education/` 資料夾

| 檔案 | 對象 | 活動項目 |
|------|------|---------|
| child-with-chemo.html | 兒童（注射化療） | 7 項 |
| child-without-chemo.html | 兒童（不注射化療） | 5 項 |
| infant.html | 嬰幼兒 | 8 項 |

**功能特色**：
- ✅ 參加人員簽名 + 自動人數統計
- ✅ 活動內容勾選
- ✅ 討論內容記錄
- ✅ 手動儲存功能
- ✅ 列印 / 匯出 PDF


