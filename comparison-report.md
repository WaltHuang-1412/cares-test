# 📊 PDF vs HTML 詳細比對報告

## 1️⃣ 引導期 (Induction Phase)

### PDF: `1_2021_B-ALL_21天以前.pdf`
- **階段名稱**: 引導期
- **療程**: 21天 (3週)
- **藥物時程**:
  | 藥物 | 給藥方式 | 給藥日 |
  |------|---------|--------|
  | Prednisolone | 口服 | Day 1-21 (每天) |
  | Oncovin (安可平) | 靜脈注射 | Day 1, 8, 15 |
  | Epirubicin (小紅莓) | 靜脈注射 | Day 1, (Day 8 需醫師評估) |
  | L-Asp (屁屁針) | 肌肉注射 | Day 3, 5, 7, 10, 12, 14, 17, 19, 21 |
  | TIT (背針) | 鞘內注射 | Day 1, 15 (醫師依脊髓液檢查結果決定) |

### HTML: `induction-daily.html` / `induction-summary.html`
- **標題**: B-ALL 引導期
- **療程**: 21天
- **藥物時程** (JavaScript):
  ```javascript
  prednisolone: Array.from({length: 21}, (_, i) => i + 1),  // Day 1-21
  oncovin: [1, 8, 15],
  epirubicin: [1, 8],  // Day 8 needs evaluation
  lasp: [3, 5, 7, 10, 12, 14, 17, 19, 21],
  tit: [1, 15]
  ```

### ✅ 比對結果: **完全一致**

---

## 2️⃣ 鞏固期 (Consolidation Phase)

### PDF: `3_2021_B-ALL_四週黃藥.pdf`
- **階段名稱**: 鞏固期
- **療程**: 56天 (8週, 4個循環)
- **藥物時程**:
  | 藥物 | 給藥方式 | 給藥日 |
  |------|---------|--------|
  | 6MP (黃藥) | 口服 (睡前空腹) | Day 1-56 (每天) |
  | MTX | 靜脈輸注 | Day 1, 15, 29, 43 (每個循環第1天) |
  | Leucovorin | - | MTX後42小時: Day 2-3, 16-17, 30-31, 44-45 |
  | TIT (背針) | 鞘內注射 | Day 1, 15, 29, 43 |

- **重要備註**:
  - 6MP：晚上睡前空腹吃
  - 吃完藥2小時之後才可進食

### HTML: `consolidation-daily.html` / `consolidation-summary.html`
- **標題**: ⚠️ **B-ALL 四週黃藥** (不是"鞏固期")
- **療程**: 56天 (8週)
- **藥物時程** (JavaScript):
  ```javascript
  const cycle = ((day - 1) % 14) + 1;  // 14天為1個循環
  '6mp': true,                          // 每天
  'mtx': cycle === 1,                   // Day 1, 15, 29, 43
  'leucovorin': cycle === 2 || cycle === 3,  // Day 2-3, 16-17, 30-31, 44-45
  'tit': cycle === 1                    // Day 1, 15, 29, 43
  ```

### ⚠️ 比對結果: **藥物時程一致，但標題不一致**
- PDF 標題: **鞏固期**
- HTML 標題: **B-ALL 四週黃藥**

---

## 3️⃣ 再引導期 (Re-induction Phase)

### PDF: ❌ **缺少對應 PDF**

### HTML: `reinduction-daily.html` / `reinduction-summary.html`
- **標題**: B-ALL 再引導期
- **療程**: 21天

### ⚠️ 比對結果: **無法比對 - 缺少 PDF**

---

## 4️⃣ 維持期 (Maintenance Phase)

### PDF: ❌ **缺少對應 PDF**

### HTML: `maintenance-daily.html` / `maintenance-summary.html`
- **標題**: B-ALL 維持期
- **療程**: 21個月 (每月4週)

### ⚠️ 比對結果: **無法比對 - 缺少 PDF**

---

## 📋 總結

| 階段 | PDF 檔案 | HTML 標題 | 藥物時程 | 整體狀態 |
|------|---------|----------|---------|---------|
| 引導期 | `1_2021_B-ALL_21天以前.pdf` | B-ALL 引導期 | ✅ 一致 | ✅ 完全正確 |
| 鞏固期 | `3_2021_B-ALL_四週黃藥.pdf` | ⚠️ B-ALL 四週黃藥 | ✅ 一致 | ⚠️ 標題需統一 |
| 再引導期 | ❌ 缺少 | B-ALL 再引導期 | - | ⚠️ 缺 PDF |
| 維持期 | ❌ 缺少 | B-ALL 維持期 | - | ⚠️ 缺 PDF |

---

## 🔧 建議修正

### 1. 統一鞏固期標題
**當前**: `B-ALL 四週黃藥`  
**建議改為**: `B-ALL 鞏固期` (與 PDF 一致)

### 2. 補充缺少的 PDF
- 需要提供「再引導期」的 PDF 進行比對
- 需要提供「維持期」的 PDF 進行比對

---

生成時間: $(date)
