#!/usr/bin/env node

/**
 * PDF to HTML Form Generator
 * 自動從 PDF 化療計劃生成互動式網頁表單
 */

import fs from 'fs/promises';
import path from 'path';
import pdf from 'pdf-parse';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// 解析 PDF 並提取關鍵資訊
async function parsePDF(pdfPath) {
    const dataBuffer = await fs.readFile(pdfPath);
    const pdfData = await pdf(dataBuffer);

    console.log('📄 正在解析 PDF:', path.basename(pdfPath));
    console.log('📊 總頁數:', pdfData.numpages);
    console.log('📝 文字長度:', pdfData.text.length);

    return {
        fileName: path.basename(pdfPath, '.pdf'),
        text: pdfData.text,
        info: pdfData.info,
        numPages: pdfData.numpages
    };
}

// 分析化療計劃內容
function analyzeChemotherapyPlan(text) {
    const analysis = {
        title: '',
        phase: '',
        duration: 0,
        drugs: [],
        schedule: [],
        notes: []
    };

    // 提取標題
    const titleMatch = text.match(/TPOG\s+ALL[^\n]+/i) || text.match(/B-ALL[^\n]+/i);
    if (titleMatch) {
        analysis.title = titleMatch[0].trim();
    }

    // 提取階段（引導期、鞏固期等）
    const phaseMatch = text.match(/(引導期|鞏固期|維持期|強化期)/);
    if (phaseMatch) {
        analysis.phase = phaseMatch[1];
    }

    // 提取藥物名稱
    const drugPatterns = [
        /Prednisolone|安可平/gi,
        /Oncovin|長春新鹼/gi,
        /Epirubicin|小紅莓/gi,
        /L-Asp|屁屁針/gi,
        /TIT|背針/gi,
        /Dexamethasone|地塞米松/gi,
        /Methotrexate|MTX/gi,
        /Vincristine|VCR/gi,
        /Doxorubicin|ADR|阿黴素/gi,
        /Cytarabine|Ara-C/gi,
        /Cyclophosphamide|CTX|癌德星/gi,
        /6-MP|Mercaptopurine/gi
    ];

    const foundDrugs = new Set();
    drugPatterns.forEach(pattern => {
        const matches = text.match(pattern);
        if (matches) {
            matches.forEach(drug => foundDrugs.add(drug));
        }
    });
    analysis.drugs = Array.from(foundDrugs);

    // 提取治療天數
    const daysMatch = text.match(/(\d+)\s*天/);
    if (daysMatch) {
        analysis.duration = parseInt(daysMatch[1]);
    }

    // 提取注意事項
    const notePatterns = [
        /第\s*\d+\s*天[^。]+。/g,
        /醫師[^。]+。/g,
        /依照[^。]+。/g
    ];

    notePatterns.forEach(pattern => {
        const matches = text.match(pattern);
        if (matches) {
            analysis.notes.push(...matches);
        }
    });

    return analysis;
}

// 生成 HTML 表單
function generateHTMLForm(pdfInfo, analysis) {
    const drugs = analysis.drugs.length > 0 ? analysis.drugs : ['Prednisolone', 'Oncovin', 'Epirubicin', 'L-Asp', 'TIT'];
    const duration = analysis.duration || 21;
    const title = analysis.title || pdfInfo.fileName;
    const phase = analysis.phase || '治療期';

    // 生成藥物列
    const drugColumns = drugs.map((drug, idx) => `
                        <th>${drug}<br><small>藥物${idx + 1}</small></th>`).join('');

    // 生成治療天數記錄行
    let tableRows = '';
    const weeksCount = Math.ceil(duration / 7);

    for (let week = 1; week <= weeksCount; week++) {
        const startDay = (week - 1) * 7 + 1;
        const endDay = Math.min(week * 7, duration);
        const daysInWeek = endDay - startDay + 1;

        for (let dayOffset = 0; dayOffset < daysInWeek; dayOffset++) {
            const day = startDay + dayOffset;
            const weekLabel = dayOffset === 0 ? `<td class="week-label" rowspan="${daysInWeek}">第 ${week} 週</td>` : '';

            const drugCheckboxes = drugs.map(() =>
                '<td><input type="checkbox"></td>'
            ).join('');

            tableRows += `
                    <tr>
                        ${weekLabel}
                        <td class="day-cell">Day ${day}</td>
                        ${drugCheckboxes}
                        <td><input type="time" class="time-input"></td>
                        <td><input type="number" step="0.01" placeholder="K/μL"></td>
                        <td><input type="number" step="0.01" placeholder="K/μL"></td>
                        <td><input type="number" step="0.1" placeholder="g/dL"></td>
                        <td><input type="number" step="1" placeholder="K/μL"></td>
                        <td><input type="text" placeholder="備註"></td>
                    </tr>`;
        }
    }

    // 生成注意事項列表
    const notesList = analysis.notes.length > 0
        ? analysis.notes.map(note => `<li>${note}</li>`).join('')
        : `<li>請依照醫師指示進行治療</li>
           <li>定期進行血液檢查</li>
           <li>注意觀察患者狀況</li>`;

    const html = `<!DOCTYPE html>
<html lang="zh-TW">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${title} - ${phase}記錄表</title>
    <style>
        * { margin: 0; padding: 0; box-sizing: border-box; }

        body {
            font-family: "Microsoft JhengHei", "Segoe UI", Arial, sans-serif;
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            min-height: 100vh;
            padding: 20px;
        }

        .container {
            max-width: 1400px;
            margin: 0 auto;
            background: white;
            border-radius: 15px;
            box-shadow: 0 10px 40px rgba(0, 0, 0, 0.2);
            overflow: hidden;
        }

        .header {
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            color: white;
            padding: 30px;
            text-align: center;
        }

        .header h1 { font-size: 28px; margin-bottom: 10px; }
        .header p { font-size: 16px; opacity: 0.9; }

        .patient-info {
            background: #f8f9fa;
            padding: 25px 30px;
            border-bottom: 2px solid #e9ecef;
        }

        .info-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
            gap: 15px;
        }

        .info-field { display: flex; flex-direction: column; }
        .info-field label {
            font-weight: 600;
            color: #495057;
            margin-bottom: 5px;
            font-size: 14px;
        }

        .info-field input {
            padding: 10px 12px;
            border: 2px solid #dee2e6;
            border-radius: 6px;
            font-size: 14px;
            transition: border-color 0.3s;
        }

        .info-field input:focus {
            outline: none;
            border-color: #667eea;
        }

        .legend {
            background: #fff3cd;
            padding: 20px 30px;
            border-bottom: 2px solid #ffc107;
        }

        .legend h3 {
            color: #856404;
            margin-bottom: 15px;
            font-size: 18px;
        }

        .legend-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
            gap: 15px;
        }

        .legend-item {
            display: flex;
            align-items: center;
            background: white;
            padding: 10px 15px;
            border-radius: 6px;
            border-left: 4px solid #667eea;
            font-size: 14px;
        }

        .form-content { padding: 30px; }

        .notes {
            background: #e7f3ff;
            padding: 20px;
            border-radius: 8px;
            margin-bottom: 30px;
            border-left: 4px solid #0066cc;
        }

        .notes h3 {
            color: #0066cc;
            margin-bottom: 10px;
            font-size: 16px;
        }

        .notes ul { margin-left: 20px; color: #495057; }
        .notes li { margin: 8px 0; line-height: 1.6; }

        table {
            width: 100%;
            border-collapse: collapse;
            margin-top: 20px;
            box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
        }

        thead {
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            color: white;
        }

        th {
            padding: 15px 10px;
            text-align: center;
            font-weight: 600;
            font-size: 14px;
            border: 1px solid rgba(255, 255, 255, 0.2);
        }

        td {
            padding: 12px 10px;
            text-align: center;
            border: 1px solid #dee2e6;
            font-size: 13px;
        }

        tbody tr:nth-child(odd) { background-color: #f8f9fa; }
        tbody tr:hover { background-color: #e9ecef; }

        .week-label {
            background: #667eea !important;
            color: white;
            font-weight: bold;
            font-size: 16px;
        }

        .day-cell {
            font-weight: bold;
            color: #495057;
            background: #e9ecef;
        }

        input[type="checkbox"] {
            width: 20px;
            height: 20px;
            cursor: pointer;
            accent-color: #667eea;
        }

        input[type="number"], input[type="text"], input[type="time"] {
            width: 100%;
            padding: 8px;
            border: 2px solid #dee2e6;
            border-radius: 4px;
            font-size: 13px;
            transition: border-color 0.3s;
        }

        input[type="number"]:focus,
        input[type="text"]:focus,
        input[type="time"]:focus {
            outline: none;
            border-color: #667eea;
            background: #f0f4ff;
        }

        .time-input { width: 80px; }

        .action-buttons {
            display: flex;
            gap: 15px;
            justify-content: center;
            margin-top: 30px;
            padding: 20px;
            background: #f8f9fa;
            border-radius: 8px;
        }

        .btn {
            padding: 12px 30px;
            border: none;
            border-radius: 6px;
            font-size: 16px;
            font-weight: 600;
            cursor: pointer;
            transition: all 0.3s;
            box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
        }

        .btn-primary {
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            color: white;
        }

        .btn-primary:hover {
            transform: translateY(-2px);
            box-shadow: 0 6px 12px rgba(102, 126, 234, 0.4);
        }

        .btn-secondary {
            background: #6c757d;
            color: white;
        }

        .btn-secondary:hover {
            background: #5a6268;
            transform: translateY(-2px);
        }

        .footer {
            background: #f8f9fa;
            padding: 20px;
            text-align: center;
            color: #6c757d;
            font-size: 14px;
            border-top: 2px solid #dee2e6;
        }

        @media print {
            body { background: white; padding: 0; }
            .container { box-shadow: none; }
            .action-buttons { display: none; }
        }

        @media (max-width: 768px) {
            .header h1 { font-size: 20px; }
            table { font-size: 11px; }
            th, td { padding: 8px 5px; }
        }
    </style>
</head>
<body>
    <div class="container">
        <div class="header">
            <h1>🏥 ${title}</h1>
            <p>${phase}治療記錄表 (${duration} 天)</p>
        </div>

        <div class="patient-info">
            <div class="info-grid">
                <div class="info-field">
                    <label for="patientName">患者姓名</label>
                    <input type="text" id="patientName" placeholder="請輸入患者姓名">
                </div>
                <div class="info-field">
                    <label for="patientId">病歷號碼</label>
                    <input type="text" id="patientId" placeholder="請輸入病歷號碼">
                </div>
                <div class="info-field">
                    <label for="startDate">治療開始日期</label>
                    <input type="date" id="startDate">
                </div>
                <div class="info-field">
                    <label for="physician">主治醫師</label>
                    <input type="text" id="physician" placeholder="請輸入主治醫師">
                </div>
            </div>
        </div>

        <div class="legend">
            <h3>💊 使用藥物</h3>
            <div class="legend-grid">
                ${drugs.map(drug => `<div class="legend-item">${drug}</div>`).join('')}
            </div>
        </div>

        <div class="form-content">
            <div class="notes">
                <h3>⚠️ 重要注意事項</h3>
                <ul>
                    ${notesList}
                </ul>
            </div>

            <table>
                <thead>
                    <tr>
                        <th rowspan="2">週</th>
                        <th rowspan="2">給藥日</th>
                        <th colspan="${drugs.length}">藥物施打記錄</th>
                        <th rowspan="2">施打時間</th>
                        <th colspan="4">血液檢查數據</th>
                        <th rowspan="2">備註</th>
                    </tr>
                    <tr>
                        ${drugColumns}
                        <th>白血球</th>
                        <th>中性球</th>
                        <th>血色素</th>
                        <th>血小板</th>
                    </tr>
                </thead>
                <tbody>
                    ${tableRows}
                </tbody>
            </table>

            <div class="action-buttons">
                <button class="btn btn-primary" onclick="saveData()">💾 儲存資料</button>
                <button class="btn btn-primary" onclick="window.print()">📄 匯出 PDF</button>
                <button class="btn btn-secondary" onclick="resetForm()">🔄 重設表單</button>
            </div>
        </div>

        <div class="footer">
            <p>${title} | 自動生成於 ${new Date().toLocaleDateString('zh-TW')}</p>
            <p>© 2026 | 本表單僅供醫療記錄使用</p>
        </div>
    </div>

    <script>
        document.getElementById('startDate').valueAsDate = new Date();

        function saveData() {
            const formData = {
                patientName: document.getElementById('patientName').value,
                patientId: document.getElementById('patientId').value,
                startDate: document.getElementById('startDate').value,
                physician: document.getElementById('physician').value,
            };
            localStorage.setItem('chemotherapyForm_${pdfInfo.fileName}', JSON.stringify(formData));
            alert('✅ 資料已儲存！');
        }

        function loadData() {
            const savedData = localStorage.getItem('chemotherapyForm_${pdfInfo.fileName}');
            if (savedData) {
                const formData = JSON.parse(savedData);
                document.getElementById('patientName').value = formData.patientName || '';
                document.getElementById('patientId').value = formData.patientId || '';
                document.getElementById('startDate').value = formData.startDate || '';
                document.getElementById('physician').value = formData.physician || '';
            }
        }

        function resetForm() {
            if (confirm('⚠️ 確定要重設表單嗎？')) {
                document.querySelectorAll('input').forEach(input => {
                    if (input.type === 'checkbox') input.checked = false;
                    else input.value = '';
                });
                document.getElementById('startDate').valueAsDate = new Date();
            }
        }

        window.onload = loadData;

        setInterval(() => {
            const patientName = document.getElementById('patientName').value;
            if (patientName) saveData();
        }, 30000);
    </script>
</body>
</html>`;

    return html;
}

// 主函數
async function main() {
    const args = process.argv.slice(2);

    if (args.length === 0) {
        console.log('📖 使用方法:');
        console.log('  node generate-form.js <PDF文件路徑>');
        console.log('');
        console.log('📝 範例:');
        console.log('  node generate-form.js ../docs/1_2021_B-ALL_21天以前.pdf');
        process.exit(1);
    }

    const pdfPath = path.resolve(args[0]);

    try {
        // 檢查文件是否存在
        await fs.access(pdfPath);

        console.log('🚀 開始處理...\n');

        // 解析 PDF
        const pdfInfo = await parsePDF(pdfPath);
        console.log('\n✅ PDF 解析完成');

        // 分析化療計劃
        const analysis = analyzeChemotherapyPlan(pdfInfo.text);
        console.log('\n📊 分析結果:');
        console.log('  標題:', analysis.title || '未識別');
        console.log('  階段:', analysis.phase || '未識別');
        console.log('  天數:', analysis.duration || '未識別');
        console.log('  藥物:', analysis.drugs.join(', ') || '未識別');
        console.log('  注意事項:', analysis.notes.length, '條');

        // 生成 HTML
        const html = generateHTMLForm(pdfInfo, analysis);

        // 儲存 HTML 文件
        const outputPath = path.join(
            path.dirname(pdfPath),
            `${pdfInfo.fileName}-form.html`
        );
        await fs.writeFile(outputPath, html, 'utf8');

        console.log('\n✅ HTML 表單已生成:');
        console.log('  ', outputPath);
        console.log('\n🎉 完成！');

    } catch (error) {
        console.error('❌ 錯誤:', error.message);
        process.exit(1);
    }
}

main();
