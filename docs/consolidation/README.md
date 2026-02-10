# B-ALL 鞏固期 (Consolidation Phase)

## 📋 療程資訊

- **階段**: 鞏固期 (Consolidation)
- **療程**: 56天 (8週，4個循環)
- **目的**: 鞏固緩解效果，消滅殘留的白血病細胞

## 💊 治療藥物

| 藥物 | 給藥方式 | 給藥日 |
|------|---------|--------|
| **6MP** (黃藥) | 口服（睡前空腹） | Day 1-56 (每天) |
| **MTX** | 靜脈輸注 | Day 1, 15, 29, 43 (每個循環第1天) |
| **Leucovorin** | 口服/靜脈 | MTX後42小時：Day 2-3, 16-17, 30-31, 44-45 |
| **TIT** (背針) | 鞘內注射 | Day 1, 15, 29, 43 |

## ⚠️ 重要注意事項

1. **6MP 服用方式**：
   - 晚上睡前空腹服用
   - 吃完藥 2 小時之後才可進食
   - 每天固定時間服用

2. **MTX 治療週期**：
   - 每 14 天為一個循環
   - 共 4 個循環
   - 需密切監測肝腎功能

3. **Leucovorin 使用**：
   - MTX 後 42 小時開始服用
   - 連續服用 2 天
   - 保護正常細胞

## 📄 檔案說明

- **consolidation-daily.html**: 每日記錄表（逐天記錄）
- **consolidation-summary.html**: 療程總覽（56天完整表格）
- **3_2021_B-ALL_四週黃藥.pdf**: 原始治療計劃 PDF

## 🔄 治療循環

```
循環 1: Day 1-14
├─ Day 1: 6MP + MTX + TIT
├─ Day 2-3: 6MP + Leucovorin
└─ Day 4-14: 6MP

循環 2: Day 15-28
├─ Day 15: 6MP + MTX + TIT
├─ Day 16-17: 6MP + Leucovorin
└─ Day 18-28: 6MP

循環 3: Day 29-42
├─ Day 29: 6MP + MTX + TIT
├─ Day 30-31: 6MP + Leucovorin
└─ Day 32-42: 6MP

循環 4: Day 43-56
├─ Day 43: 6MP + MTX + TIT
├─ Day 44-45: 6MP + Leucovorin
└─ Day 46-56: 6MP
```

## 🚀 使用方法

1. 開啟 `consolidation-daily.html` 進行每日記錄
2. 或開啟 `consolidation-summary.html` 查看完整進度
3. 資料自動儲存於瀏覽器 localStorage

## 💾 資料儲存

```
localStorage:
├── consolidation_patient_info - 患者基本資料
└── consolidation_day_1 ~ consolidation_day_56 - 每日記錄
```

---

**來源**: TPOG ALL-2021, B-ALL 治療計劃（四週黃藥）
**建立日期**: 2026-02-06
