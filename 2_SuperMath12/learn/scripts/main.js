import { mountThemeSwitcher } from "../../scripts/theme-manager.js";
import { mountAuthBadge, getLessonProgress } from "../../scripts/auth-manager.js";
import { mountStreakWidget } from "../../scripts/streak-manager.js";
import { saveUiState, getUiState, getResumeLesson, clearResumeLesson } from "../../scripts/session-state.js";

const APP_ID = 'toan12';

const CHAPTERS = [
    { id: 1, vol: 1, title: "Chương I. Ứng dụng đạo hàm để khảo sát và vẽ đồ thị hàm số", unitIds: [1, 2, 3, 4, 5, 6] },
    { id: 2, vol: 1, title: "Chương II. Vectơ và hệ trục tọa độ trong không gian", unitIds: [7, 8, 9, 10] },
    { id: 3, vol: 1, title: "Chương III. Các số đặc trưng đo mức độ phân tán của mẫu số liệu ghép nhóm", unitIds: [11, 12, 13] },
    { id: 4, vol: 2, title: "Chương IV. Nguyên hàm và Tích phân", unitIds: [14, 15, 16, 17] },
    { id: 5, vol: 2, title: "Chương V. Phương pháp tọa độ trong không gian (Oxyz)", unitIds: [18, 19, 20, 21, 22] },
    { id: 6, vol: 2, title: "Chương VI. Xác suất có điều kiện", unitIds: [23, 24, 25] }
];

const DEFAULT_UNITS = [
    { id: 1,  code: "Bài 1", name: "Tính đơn điệu và cực trị của hàm số", levels: [{ name: "Lý thuyết & Nhận biết" }, { name: "Vận dụng" }] },
    { id: 2,  code: "Bài 2", name: "Giá trị lớn nhất và giá trị nhỏ nhất của hàm số", levels: [{ name: "Lý thuyết & Nhận biết" }, { name: "Vận dụng" }] },
    { id: 3,  code: "Bài 3", name: "Đường tiệm cận của đồ thị hàm số", levels: [{ name: "Tiệm cận đứng, ngang, xiên" }, { name: "Vận dụng" }] },
    { id: 4,  code: "Bài 4", name: "Khảo sát sự biến thiên và vẽ đồ thị của hàm số", levels: [{ name: "Nhận dạng đồ thị" }, { name: "Vận dụng" }] },
    { id: 5,  code: "Bài 5", name: "Ứng dụng đạo hàm để giải quyết một số vấn đề thực tiễn", levels: [{ name: "Bài toán tối ưu" }, { name: "Vận dụng" }] },
    { id: 6,  code: "Ôn tập", name: "Bài tập cuối chương I", levels: [{ name: "Luyện tập tổng hợp" }, { name: "Nâng cao" }] },

    { id: 7,  code: "Bài 6", name: "Vectơ trong không gian", levels: [{ name: "Quy tắc vectơ" }, { name: "Vận dụng" }] },
    { id: 8,  code: "Bài 7", name: "Hệ trục tọa độ trong không gian", levels: [{ name: "Tọa độ điểm & vectơ" }, { name: "Vận dụng" }] },
    { id: 9,  code: "Bài 8", name: "Biểu thức tọa độ của các phép toán vectơ", levels: [{ name: "Tích vô hướng & Độ dài" }, { name: "Vận dụng" }] },
    { id: 10, code: "Ôn tập", name: "Bài tập cuối chương II", levels: [{ name: "Luyện tập tổng hợp" }, { name: "Nâng cao" }] },

    { id: 11, code: "Bài 9", name: "Khoảng biến thiên và khoảng tứ phân vị", levels: [{ name: "Khoảng biến thiên & Tứ phân vị" }, { name: "Vận dụng" }] },
    { id: 12, code: "Bài 10", name: "Phương sai và độ lệch chuẩn của mẫu số liệu ghép nhóm", levels: [{ name: "Phương sai & Độ lệch chuẩn" }, { name: "Vận dụng" }] },
    { id: 13, code: "Ôn tập", name: "Bài tập cuối chương III", levels: [{ name: "Luyện tập tổng hợp" }, { name: "Nâng cao" }] },

    { id: 14, code: "Bài 11", name: "Nguyên hàm", levels: [{ name: "Luyện tập Cơ bản (10 câu)" }, { name: "Trọng tâm Đề thi 2026 (18 câu)" }] },
    { id: 15, code: "Bài 12", name: "Tích phân", levels: [{ name: "Tính chất & Công thức Newton-Leibniz" }, { name: "Vận dụng" }] },
    { id: 16, code: "Bài 13", name: "Ứng dụng hình học của tích phân", levels: [{ name: "Diện tích hình phẳng" }, { name: "Thể tích khối tròn xoay" }] },
    { id: 17, code: "Ôn tập", name: "Bài tập cuối chương IV", levels: [{ name: "Luyện tập tổng hợp" }, { name: "Nâng cao" }] },

    { id: 18, code: "Bài 14", name: "Phương trình mặt phẳng", levels: [{ name: "Vectơ pháp tuyến & Viết PT" }, { name: "Khoảng cách từ điểm đến mặt phẳng" }] },
    { id: 19, code: "Bài 15", name: "Phương trình đường thẳng trong không gian", levels: [{ name: "PT tham số & chính tắc" }, { name: "Vị trí tương đối" }] },
    { id: 20, code: "Bài 16", name: "Công thức tính góc trong không gian", levels: [{ name: "Góc giữa 2 đường thẳng, đường & mặt" }, { name: "Góc giữa 2 mặt phẳng" }] },
    { id: 21, code: "Bài 17", name: "Phương trình mặt cầu", levels: [{ name: "Tâm & Bán kính mặt cầu" }, { name: "Vận dụng" }] },
    { id: 22, code: "Ôn tập", name: "Bài tập cuối chương V", levels: [{ name: "Luyện tập tổng hợp" }, { name: "Nâng cao" }] },

    { id: 23, code: "Bài 18", name: "Xác suất có điều kiện", levels: [{ name: "Công thức P(A|B)" }, { name: "Vận dụng" }] },
    { id: 24, code: "Bài 19", name: "Công thức xác suất toàn phần và công thức Bayes", levels: [{ name: "Xác suất toàn phần" }, { name: "Công thức Bayes" }] },
    { id: 25, code: "Ôn tập", name: "Bài tập cuối chương VI", levels: [{ name: "Luyện tập tổng hợp" }, { name: "Nâng cao" }] }
];

const units = DEFAULT_UNITS.map(u => ({
    ...u,
    levels: u.levels.map(lv => ({ ...lv, state: "unlock" }))
}));
localStorage.setItem('units_12', JSON.stringify(units));

const savedUi = getUiState(APP_ID, 'learn');
let currentVol = savedUi.vol || 'all';
let searchQuery = savedUi.search || '';

function renderResumeBanner() {
    const slot = document.getElementById('resume-lesson-slot');
    if (!slot) return;
    const saved = getResumeLesson(APP_ID);
    if (!saved || !saved.unitId || !saved.remainingIndices?.length) {
        slot.innerHTML = '';
        return;
    }
    const unitObj = units.find(u => u.id === Number(saved.unitId));
    const levelObj = unitObj?.levels?.[Number(saved.levelId) - 1];
    slot.innerHTML = `
        <div class="resume-banner">
            <div class="resume-banner-info">
                <div class="resume-banner-title">⏳ Bạn có bài học đang làm dở: ${unitObj?.code || 'Bài ' + saved.unitId} — ${levelObj?.name || 'Luyện tập'}</div>
                <div class="resume-banner-sub">Đã hoàn thành ${saved.point || 0}/${saved.maxPoint || '?'} câu. Nhấn để tiếp tục ngay!</div>
            </div>
            <div class="resume-banner-actions">
                <a class="resume-btn" href="lesson.html?unit=${saved.unitId}&level=${saved.levelId}">Tiếp tục học →</a>
                <button type="button" class="resume-dismiss-btn" id="dismiss-resume-btn">Bỏ qua</button>
            </div>
        </div>
    `;
    document.getElementById('dismiss-resume-btn')?.addEventListener('click', () => {
        clearResumeLesson(APP_ID);
        slot.innerHTML = '';
    });
}

function updateOverallProgress() {
    const progress = getLessonProgress();
    let totalLevels = 0, doneCount = 0, scoreSum = 0;
    units.forEach(u => {
        u.levels.forEach((_, idx) => {
            totalLevels++;
            const rec = progress[`${u.id}-${idx + 1}`];
            if (rec && rec.completed) {
                doneCount++;
                scoreSum += rec.bestScore || 0;
            }
        });
    });
    const avg = doneCount ? (scoreSum / doneCount).toFixed(1) : '0.0';
    const pct = totalLevels ? Math.round((doneCount / totalLevels) * 100) : 0;
    const txt = document.getElementById('progress-summary-text');
    const fill = document.getElementById('overall-progress-fill');
    if (txt) txt.textContent = `Đã làm: ${doneCount} / ${totalLevels} • Điểm TB: ${avg}`;
    if (fill) fill.style.width = `${pct}%`;
}

function renderUnits() {
    const container = document.getElementById('units-container');
    if (!container) return;
    const progress = getLessonProgress();
    const q = searchQuery.trim().toLowerCase();
    let html = '';

    CHAPTERS.forEach(chap => {
        if ((currentVol === '1' || currentVol === '2') && String(chap.vol) !== currentVol) return;

        const chapUnits = units.filter(u => chap.unitIds.includes(u.id)).filter(u => {
            if (currentVol === 'done') {
                if (!u.levels.some((_, idx) => progress[`${u.id}-${idx + 1}`]?.completed)) return false;
            } else if (currentVol === 'todo') {
                if (!u.levels.some((_, idx) => !progress[`${u.id}-${idx + 1}`]?.completed)) return false;
            }
            if (!q) return true;
            return u.name.toLowerCase().includes(q) || u.code.toLowerCase().includes(q) ||
                u.levels.some(l => l.name.toLowerCase().includes(q)) || chap.title.toLowerCase().includes(q);
        });

        if (chapUnits.length === 0) return;

        html += `
            <section class="chapter-block">
                <div class="chapter-header">
                    <h2 class="chapter-title">${chap.title}</h2>
                    <span class="chapter-vol">Tập ${chap.vol}</span>
                </div>
                <div class="chapter-units-grid">
        `;

        chapUnits.forEach(unit => {
            const theoryPillHtml = `
                <a class="level-link-pill theory-pill" href="theory.html?unit=${unit.id}">
                    <span>📖 Toàn bộ lý thuyết</span>
                    <span class="level-status-badge theory-badge">Xem bài →</span>
                </a>
            `;
            const levelsHtml = unit.levels.map((lv, idx) => {
                const rec = progress[`${unit.id}-${idx + 1}`];
                const badge = rec && rec.completed
                    ? `<span class="level-status-badge done">✓ ${rec.bestScore}đ</span>`
                    : `<span class="level-status-badge">Chưa làm →</span>`;
                return `
                    <a class="level-link-pill" href="lesson.html?unit=${unit.id}&level=${idx + 1}">
                        <span>${lv.name}</span>
                        ${badge}
                    </a>
                `;
            }).join('');

            html += `
                <article class="unit-card">
                    <div class="unit-card-top">
                        <span class="unit-num">${unit.code}</span>
                        <h3 class="unit-title">${unit.name}</h3>
                    </div>
                    <div class="unit-levels-list">${theoryPillHtml}${levelsHtml}</div>
                </article>
            `;
        });

        html += `</div></section>`;
    });

    container.innerHTML = html || `<div class="empty-search">Không tìm thấy bài học phù hợp với "${searchQuery}".</div>`;
}

function renderFormulas() {
    const M = 'xmlns="http://www.w3.org/1998/Math/MathML" class="math-ml"';
    const groups = [
        {
            title: "Nguyên hàm & Tích phân",
            items: [
                {
                    name: "Nguyên hàm lũy thừa (n ≠ −1)",
                    expr: `<math ${M}><mo>∫</mo><msup><mi>x</mi><mi>n</mi></msup><mi>d</mi><mi>x</mi><mo>=</mo><mfrac><msup><mi>x</mi><mrow><mi>n</mi><mo>+</mo><mn>1</mn></mrow></msup><mrow><mi>n</mi><mo>+</mo><mn>1</mn></mrow></mfrac><mo>+</mo><mi>C</mi></math>`
                },
                {
                    name: "Hàm mũ & Phân thức cơ bản",
                    expr: `<math ${M}><mo>∫</mo><msup><mi>e</mi><mi>x</mi></msup><mi>d</mi><mi>x</mi><mo>=</mo><msup><mi>e</mi><mi>x</mi></msup><mo>+</mo><mi>C</mi></math><br><math ${M}><mo>∫</mo><mfrac><mn>1</mn><mi>x</mi></mfrac><mi>d</mi><mi>x</mi><mo>=</mo><mi>ln</mi><mrow><mo>|</mo><mi>x</mi><mo>|</mo></mrow><mo>+</mo><mi>C</mi></math>`
                },
                {
                    name: "Diện tích hình phẳng & Thể tích tròn xoay",
                    expr: `<math ${M}><mi>S</mi><mo>=</mo><msubsup><mo>∫</mo><mi>a</mi><mi>b</mi></msubsup><mrow><mo>|</mo><mi>f</mi><mrow><mo>(</mo><mi>x</mi><mo>)</mo></mrow><mo>−</mo><mi>g</mi><mrow><mo>(</mo><mi>x</mi><mo>)</mo></mrow><mo>|</mo></mrow><mi>d</mi><mi>x</mi></math><br><math ${M}><mi>V</mi><mo>=</mo><mi>π</mi><msubsup><mo>∫</mo><mi>a</mi><mi>b</mi></msubsup><msup><mrow><mo>[</mo><mi>f</mi><mrow><mo>(</mo><mi>x</mi><mo>)</mo></mrow><mo>]</mo></mrow><mn>2</mn></msup><mi>d</mi><mi>x</mi></math>`
                }
            ]
        },
        {
            title: "Hình học không gian Oxyz",
            items: [
                {
                    name: "Khoảng cách từ điểm M(x₀; y₀; z₀) đến (P)",
                    expr: `<math ${M}><mi>d</mi><mrow><mo>(</mo><mi>M</mi><mo>,</mo><mo>(</mo><mi>P</mi><mo>)</mo><mo>)</mo></mrow><mo>=</mo><mfrac><mrow><mo>|</mo><mi>A</mi><msub><mi>x</mi><mn>0</mn></msub><mo>+</mo><mi>B</mi><msub><mi>y</mi><mn>0</mn></msub><mo>+</mo><mi>C</mi><msub><mi>z</mi><mn>0</mn></msub><mo>+</mo><mi>D</mi><mo>|</mo></mrow><msqrt><msup><mi>A</mi><mn>2</mn></msup><mo>+</mo><msup><mi>B</mi><mn>2</mn></msup><mo>+</mo><msup><mi>C</mi><mn>2</mn></msup></msqrt></mfrac></math>`
                },
                {
                    name: "Mặt cầu tâm I(a; b; c), bán kính R",
                    expr: `<math ${M}><msup><mrow><mo>(</mo><mi>x</mi><mo>−</mo><mi>a</mi><mo>)</mo></mrow><mn>2</mn></msup><mo>+</mo><msup><mrow><mo>(</mo><mi>y</mi><mo>−</mo><mi>b</mi><mo>)</mo></mrow><mn>2</mn></msup><mo>+</mo><msup><mrow><mo>(</mo><mi>z</mi><mo>−</mo><mi>c</mi><mo>)</mo></mrow><mn>2</mn></msup><mo>=</mo><msup><mi>R</mi><mn>2</mn></msup></math>`
                }
            ]
        },
        {
            title: "Thống kê & Xác suất Bayes",
            items: [
                {
                    name: "Xác suất có điều kiện & Công thức Bayes",
                    expr: `<math ${M}><mi>P</mi><mrow><mo>(</mo><mi>A</mi><mo>|</mo><mi>B</mi><mo>)</mo></mrow><mo>=</mo><mfrac><mrow><mi>P</mi><mrow><mo>(</mo><mi>A</mi><mo>∩</mo><mi>B</mi><mo>)</mo></mrow></mrow><mrow><mi>P</mi><mrow><mo>(</mo><mi>B</mi><mo>)</mo></mrow></mrow></mfrac><mo>=</mo><mfrac><mrow><mi>P</mi><mrow><mo>(</mo><mi>A</mi><mo>)</mo></mrow><mo>·</mo><mi>P</mi><mrow><mo>(</mo><mi>B</mi><mo>|</mo><mi>A</mi><mo>)</mo></mrow></mrow><mrow><mi>P</mi><mrow><mo>(</mo><mi>B</mi><mo>)</mo></mrow></mrow></mfrac></math>`
                }
            ]
        }
    ];

    const el = document.getElementById('identity-container');
    if (!el) return;
    el.innerHTML = `<h2>Công thức Toán 12 cốt lõi</h2>` + groups.map(g => `
        <div class="formula-group-title">${g.title}</div>
        ${g.items.map(it => `
            <div class="formula-pretty-card">
                <div class="formula-pretty-name">${it.name}</div>
                <div class="formula-pretty-math">${it.expr}</div>
            </div>
        `).join('')}
    `).join('');
}

function bindEvents() {
    const searchInput = document.getElementById('unit-search');
    if (searchInput) {
        searchInput.value = searchQuery;
        searchInput.addEventListener('input', (e) => {
            searchQuery = e.target.value;
            saveUiState(APP_ID, 'learn', { search: searchQuery });
            renderUnits();
        });
    }
    document.querySelectorAll('.filter-pill').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.vol === currentVol);
        btn.addEventListener('click', () => {
            document.querySelectorAll('.filter-pill').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            currentVol = btn.dataset.vol;
            saveUiState(APP_ID, 'learn', { vol: currentVol });
            renderUnits();
        });
    });
}

mountAuthBadge('#learn-auth-slot', '..');
mountThemeSwitcher('#learn-theme-slot');
mountStreakWidget('#learn-streak-slot', APP_ID);
renderResumeBanner();
updateOverallProgress();
renderUnits();
renderFormulas();
bindEvents();

if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('../sw.js').catch(() => {});
}
