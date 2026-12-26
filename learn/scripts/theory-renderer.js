import { mountThemeSwitcher } from "../../scripts/theme-manager.js";
import { createTheoryDiagramCard } from "../utils/geometry-drawer.js";
import { THEORY_UNITS } from "../data/theory/index.js";
import { formatMathText } from "../../scripts/math-formatter.js";
import { playAnswerSound } from "../utils/util.js";

const CALLOUT_ICONS = {
    definition: '📖',
    theorem: '📐',
    warning: '💡',
    tip: '📌'
};

const CALLOUT_DEFAULT_LABELS = {
    definition: 'ĐỊNH NGHĨA',
    theorem: 'ĐỊNH LÍ & TÍNH CHẤT',
    warning: 'CHÚ Ý TRỌNG TÂM',
    tip: 'NHẬN XÉT & PHƯƠNG PHÁP'
};

function renderBlock(block) {
    if (!block) return null;

    if (block.type === 'prose') {
        const div = document.createElement('div');
        div.className = 'theory-prose';
        div.innerHTML = formatMathText(block.html);
        return div;
    }

    if (block.type === 'callout') {
        const div = document.createElement('div');
        const variant = block.variant || 'definition';
        div.className = `theory-callout ${variant}`;
        const icon = CALLOUT_ICONS[variant] || '📘';
        const label = block.label || CALLOUT_DEFAULT_LABELS[variant] || 'GHI NHỚ';
        div.innerHTML = `
            <div class="callout-header">
                <span class="callout-icon">${icon}</span>
                <span class="callout-label">${label}</span>
            </div>
            <div class="callout-body">${formatMathText(block.html)}</div>
        `;
        return div;
    }

    if (block.type === 'formulas') {
        const grid = document.createElement('div');
        grid.className = 'formula-grid';
        grid.innerHTML = (block.items || []).map(item => `
            <div class="formula-card">
                <div class="formula-badge">Công thức</div>
                <div class="formula-name">${item.name}</div>
                <div class="formula-expr">${formatMathText(item.expr)}</div>
                ${item.note ? `<div class="formula-note">${formatMathText(item.note)}</div>` : ''}
            </div>
        `).join('');
        return grid;
    }

    if (block.type === 'table') {
        const wrap = document.createElement('div');
        wrap.className = 'table-scroll';
        const cls = block.isBbt ? 'theory-table bbt-table' : 'theory-table';
        const headHtml = block.headers && block.headers.length
            ? `<thead><tr>${block.headers.map(h => `<th>${h}</th>`).join('')}</tr></thead>`
            : '';
        const bodyHtml = (block.rows || []).map(row => {
            const cells = row.map((cell, idx) => {
                if (block.isBbt && idx === 0) return `<td class="bbt-row-head">${cell}</td>`;
                if (block.isBbt) return `<td>${cell}</td>`;
                return `<td>${formatMathText(cell)}</td>`;
            }).join('');
            return `<tr>${cells}</tr>`;
        }).join('');
        wrap.innerHTML = `<table class="${cls}">${headHtml}<tbody>${bodyHtml}</tbody></table>`;
        return wrap;
    }

    if (block.type === 'diagram') {
        return createTheoryDiagramCard(block.kind, block.title || '');
    }

    if (block.type === 'practice') {
        const div = document.createElement('div');
        div.className = 'theory-mini-practice';
        div.innerHTML = `
            <div class="practice-title">🎯 Luyện tập phản xạ nhanh dạng này:</div>
            <div class="practice-q">${formatMathText(block.question)}</div>
            <div class="practice-options">
                ${(block.options || []).map((opt, i) => `
                    <button type="button" class="mini-opt-btn" data-correct="${i === block.correctIndex}">
                        <strong>${['A', 'B', 'C', 'D'][i]}.</strong> <span>${formatMathText(opt)}</span>
                    </button>
                `).join('')}
            </div>
            <div class="practice-feedback hide"></div>
        `;
        const fb = div.querySelector('.practice-feedback');
        div.querySelectorAll('.mini-opt-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                div.querySelectorAll('.mini-opt-btn').forEach(b => b.disabled = true);
                const isCorrect = btn.dataset.correct === 'true';
                btn.classList.add(isCorrect ? 'opt-correct' : 'opt-wrong');
                playAnswerSound(isCorrect);
                fb.classList.remove('hide');
                fb.innerHTML = isCorrect
                    ? `<span style="color:#16a34a;font-weight:bold;">✓ Chính xác!</span> ${formatMathText(block.explain || '')}`
                    : `<span style="color:#dc2626;font-weight:bold;">✕ Chưa chính xác!</span> ${formatMathText(block.explain || '')}`;
            });
        });
        return div;
    }

    return null;
}

export function buildTheoryElements(unitId) {
    const data = THEORY_UNITS[Number(unitId)];
    if (!data) return null;

    const roman = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X'];
    const main = document.createElement('main');
    main.className = 'theory-content textbook-page';

    const hero = document.createElement('section');
    hero.className = 'theory-hero textbook-hero';
    hero.innerHTML = `
        <div class="sgk-edition-badge">SÁCH GIÁO KHOA TOÁN 12 • CHƯƠNG TRÌNH GDPT 2018</div>
        <div class="theory-chapter-label">${data.chapter}</div>
        <h1>${data.code}: ${data.title}</h1>
        <p class="theory-hero-lead">${data.summary}</p>
        ${data.objectives?.length ? `
            <div class="objectives-box">
                <div class="objectives-title">🎯 Yêu cầu cần đạt trọng tâm</div>
                <ul class="objectives-list">
                    ${data.objectives.map(obj => `<li>${obj}</li>`).join('')}
                </ul>
            </div>
        ` : ''}
    `;
    main.appendChild(hero);

    const hasAccordion = data.sections.some(s => s.accordion);
    if (hasAccordion) {
        const ctrls = document.createElement('div');
        ctrls.className = 'accordion-global-ctrls';
        ctrls.innerHTML = `
            <span class="ctrl-label">💡 Mẹo: Nhấp vào từng thẻ để toả ra kiến thức chi tiết và bài tập phản xạ của dạng đó.</span>
            <div class="ctrl-buttons">
                <button type="button" class="btn-accordion-toggle" id="expandAllAccordions">📂 Mở tất cả các dạng</button>
                <button type="button" class="btn-accordion-toggle" id="collapseAllAccordions">📁 Thu gọn tất cả</button>
            </div>
        `;
        ctrls.querySelector('#expandAllAccordions').addEventListener('click', () => {
            main.querySelectorAll('.theory-accordion-card').forEach(d => d.open = true);
        });
        ctrls.querySelector('#collapseAllAccordions').addEventListener('click', () => {
            main.querySelectorAll('.theory-accordion-card').forEach(d => d.open = false);
        });
        main.appendChild(ctrls);
    }

    data.sections.forEach((sec, idx) => {
        if (sec.accordion) {
            const details = document.createElement('details');
            details.className = 'theory-accordion-card';
            if (sec.defaultOpen) details.open = true;
            details.id = `sec-${idx}`;
            details.innerHTML = `
                <summary class="accordion-summary">
                    <div class="summary-left">
                        <span class="accordion-num">${roman[idx] || (idx + 1)}</span>
                        ${sec.badge ? `<span class="accordion-badge ${sec.badgeClass || ''}">${sec.badge}</span>` : ''}
                        <h3 class="accordion-title">${sec.heading}</h3>
                    </div>
                    <span class="accordion-arrow">▼</span>
                </summary>
                <div class="accordion-content">
                    <div class="theory-blocks"></div>
                </div>
            `;
            const blocksWrap = details.querySelector('.theory-blocks');
            (sec.blocks || []).forEach(block => {
                const node = renderBlock(block);
                if (node) blocksWrap.appendChild(node);
            });
            main.appendChild(details);
        } else {
            const secEl = document.createElement('section');
            secEl.className = 'theory-section textbook-section';
            secEl.id = `sec-${idx}`;
            secEl.innerHTML = `
                <div class="section-heading">
                    <span class="section-num">${roman[idx] || (idx + 1)}</span>
                    <h2>${sec.heading}</h2>
                </div>
                <div class="theory-blocks"></div>
            `;
            const blocksWrap = secEl.querySelector('.theory-blocks');
            (sec.blocks || []).forEach(block => {
                const node = renderBlock(block);
                if (node) blocksWrap.appendChild(node);
            });
            main.appendChild(secEl);
        }
    });

    if (data.examples?.length) {
        const exSec = document.createElement('section');
        exSec.className = 'theory-section textbook-section';
        exSec.id = 'sec-examples';
        exSec.innerHTML = `
            <div class="section-heading">
                <span class="section-num">★</span>
                <h2>Ví dụ minh họa &amp; Bài tập mẫu SGK Kết nối tri thức</h2>
            </div>
            <div class="theory-blocks"></div>
        `;
        const wrap = exSec.querySelector('.theory-blocks');
        data.examples.forEach((ex, i) => {
            const card = document.createElement('article');
            card.className = 'example-card textbook-example';
            card.innerHTML = `
                <div class="example-header">
                    <div class="example-title-row">
                        <span class="example-badge">📝 Ví dụ ${i + 1}</span>
                        ${ex.source ? `<span class="example-source">📚 ${ex.source}</span>` : ''}
                    </div>
                    <button type="button" class="example-solution-toggle">Ẩn lời giải</button>
                </div>
                <div class="example-question">${formatMathText(ex.question)}</div>
                <div class="example-solution">
                    <div class="solution-heading"><strong>Lời giải chi tiết:</strong></div>
                    <div class="solution-content">${formatMathText(ex.solution)}</div>
                </div>
            `;
            const btn = card.querySelector('.example-solution-toggle');
            const sol = card.querySelector('.example-solution');
            btn.addEventListener('click', () => {
                const isCollapsed = sol.classList.toggle('collapsed');
                btn.textContent = isCollapsed ? 'Xem lời giải chi tiết' : 'Ẩn lời giải';
            });
            wrap.appendChild(card);
        });
        main.appendChild(exSec);
    }

    if (data.pitfalls?.length) {
        const pitSec = document.createElement('section');
        pitSec.className = 'theory-section textbook-section';
        pitSec.id = 'sec-pitfalls';
        pitSec.innerHTML = `
            <div class="section-heading">
                <span class="section-num">⚠️</span>
                <h2>Các lỗi sai thường gặp khi làm bài thi</h2>
            </div>
            <div class="theory-blocks">
                <div class="theory-callout warning">
                    <div class="callout-header">
                        <span class="callout-icon">💡</span>
                        <span class="callout-label">LƯU Ý ĐẶC BIỆT KHI GIẢI TOÁN</span>
                    </div>
                    <div class="callout-content">
                        <ul class="pitfalls-list">
                            ${data.pitfalls.map(p => `<li>${formatMathText(p)}</li>`).join('')}
                        </ul>
                    </div>
                </div>
            </div>
        `;
        main.appendChild(pitSec);
    }

    return main;
}

export function renderTheoryPage(unitId) {
    const data = THEORY_UNITS[Number(unitId)];
    if (!data) {
        document.body.innerHTML = `<div style="padding:40px;text-align:center;">Không tìm thấy nội dung lý thuyết cho bài ${unitId}.</div>`;
        return;
    }

    document.title = `${data.code}: ${data.title} — Lý thuyết Toán 12 | SuperMath12`;

    const topSection = document.createElement('header');
    topSection.className = 'top-section';
    topSection.innerHTML = `
        <a class="exit-btn" href="index.html" title="Quay lại danh sách bài học">✕</a>
        <div class="theory-top-meta">
            <span class="theory-top-badge">${data.code}</span>
            <span class="theory-top-title">${data.title}</span>
        </div>
        <div class="theory-top-actions">
            <button type="button" class="print-lesson-btn" title="In trang sách hoặc lưu PDF" onclick="window.print()">
                <span>🖨️</span>
                <span class="btn-label-full">In trang sách</span>
            </button>
            <a class="top-practice-btn" href="lesson.html?unit=${unitId}&level=1">
                <span>✏️</span>
                <span class="btn-label-full">Làm bài tập</span>
            </a>
            <div class="top-right-slot"></div>
        </div>
    `;

    const main = buildTheoryElements(unitId);

    if (data.references?.length) {
        const refSec = document.createElement('section');
        refSec.className = 'theory-section textbook-section';
        refSec.id = 'sec-refs';
        refSec.innerHTML = `
            <div class="section-heading">
                <span class="section-num">🔗</span>
                <h2>Nguồn tài liệu tham khảo Toán 12</h2>
            </div>
            <ul class="ref-list">
                ${data.references.map(r => `
                    <li class="ref-item">
                        <div class="ref-item-info">
                            <span class="ref-item-title">${r.title}</span>
                            ${r.note ? `<span class="ref-item-note">${r.note}</span>` : ''}
                        </div>
                        <a class="ref-open-btn" href="${r.url}" target="_blank" rel="noopener noreferrer">Mở tài liệu ↗</a>
                    </li>
                `).join('')}
            </ul>
        `;
        main.appendChild(refSec);
    }

    const prevId = Number(unitId) > 1 ? Number(unitId) - 1 : null;
    const nextId = Number(unitId) < 25 ? Number(unitId) + 1 : null;
    const bottomSection = document.createElement('footer');
    bottomSection.className = 'bottom-section';
    bottomSection.innerHTML = `
        <div class="theory-bottom-nav">
            <div class="theory-nav-group">
                ${prevId ? `<a class="bottom-nav-btn" href="theory.html?unit=${prevId}">← Bài trước</a>` : `<a class="bottom-nav-btn" href="index.html">← Trang chủ</a>`}
            </div>
            <div class="theory-nav-group">
                <a class="bottom-nav-btn primary" href="lesson.html?unit=${unitId}&level=1">Luyện tập 1</a>
                <a class="bottom-nav-btn primary" href="lesson.html?unit=${unitId}&level=2">Luyện tập 2</a>
                ${nextId ? `<a class="bottom-nav-btn" href="theory.html?unit=${nextId}">Bài tiếp →</a>` : ''}
            </div>
        </div>
    `;

    document.body.innerHTML = '';
    document.body.appendChild(topSection);
    document.body.appendChild(main);
    document.body.appendChild(bottomSection);

    mountThemeSwitcher(topSection.querySelector('.top-right-slot'));
}
