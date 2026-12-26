import { EXAM_CATALOG, loadLocalExam } from '../../data/exams/index.js';
import { mountThemeSwitcher } from '../../../scripts/theme-manager.js';
import { saveExamRecord, updateExamRecord, saveExamProgress, getExamHistory } from '../../../scripts/auth-manager.js';
import { recordDailyActivity } from '../../../scripts/streak-manager.js';
import { saveResumeExam, getResumeExam, clearResumeExam } from '../../../scripts/session-state.js';
import { createGeometryCard } from '../../../learn/utils/geometry-drawer.js';
import { formatMathText } from '../../../scripts/math-formatter.js';

const EXAM_SOUNDS = {
    true: new URL('../../../learn/assets/sounds/true.mp3', import.meta.url).href,
    false: new URL('../../../learn/assets/sounds/false.mp3', import.meta.url).href
};
function playExamSound(isPass) {
    try {
        const a = new Audio(EXAM_SOUNDS[isPass ? 'true' : 'false']);
        a.play().catch(() => {});
    } catch {}
}

const SCOPE_LABELS = {
    gk1: 'Giữa kỳ 1',
    ck1: 'Cuối kỳ 1',
    gk2: 'Giữa kỳ 2',
    ck2: 'Cuối kỳ 2',
    thpt: 'Ôn thi Tốt nghiệp THPT'
};
const TF_SCORE_MAP = [0, 0.1, 0.25, 0.5, 1.0];

const urlParams = new URLSearchParams(window.location.search);
const examId = Number(urlParams.get('examId')) || 1;
const urlMode = urlParams.get('mode') || '';
const catalogEntry = EXAM_CATALOG.find(e => Number(e.id) === examId) || null;

const userMC = {};
const userTF = {}; // { "0-0": true/false, ... }
const correctMC = [];
let examData = null;
let time = 0, time2 = 0, totalPoint = 0;
const intervalIds = [];

window.userSelect = userSelect;
window.userSelectTF = userSelectTF;
window.submitExam = submitExam;
window.showAskForSubmit = () => { document.querySelector('.ask-for-submit').classList.remove('hide'); };
window.hideAskForSubmit = () => { document.querySelector('.ask-for-submit').classList.add('hide'); };
window.showCancelExam = () => { document.querySelector('.cancel-exam').classList.remove('hide'); };
window.hideCancelExam = () => { document.querySelector('.cancel-exam').classList.add('hide'); };

mountThemeSwitcher('#contest-theme-slot');

const turnBack = document.querySelector('.turn-back');
turnBack.addEventListener('click', window.showCancelExam);

async function initContest() {
    const catalogEntry = EXAM_CATALOG.find(e => Number(e.id) === examId) || null;
    if (catalogEntry?.docPreviewUrl && urlMode !== 'native') {
        initDocSplitMode(catalogEntry);
        return;
    }

    try {
        examData = await loadLocalExam(examId);
    } catch (err) {
        console.error('loadLocalExam error:', err);
        document.querySelector('.exam').innerHTML = `
            <div class="question-card" style="text-align:center;padding:36px;">
                <h2>Không thể tải dữ liệu đề thi #${examId}</h2>
                <p style="margin:12px 0 20px;color:var(--text-secondary);">Đã xảy ra lỗi khi nạp đề thi. Vui lòng thử lại hoặc chọn đề khác.</p>
                <a href="../" class="submit-btn" style="text-decoration:none;">← Quay lại danh sách đề</a>
            </div>
        `;
        return;
    }
    if (!examData) {
        document.querySelector('.exam').innerHTML = `
            <div class="question-card" style="text-align:center;padding:36px;">
                <h2>Không tìm thấy đề thi #${examId}</h2>
                <p style="margin:12px 0 20px;color:var(--text-secondary);">Vui lòng quay lại danh sách để chọn đề hợp lệ.</p>
                <a href="../" class="submit-btn" style="text-decoration:none;">← Quay lại danh sách đề</a>
            </div>
        `;
        return;
    }

    document.title = `${examData.code}: ${examData.title} — SuperMath12`;
    document.getElementById('exam-meta-banner').innerHTML = `
        <span>📘 <strong>${examData.code}:</strong> ${examData.title}</span>
        <span>🏷️ ${SCOPE_LABELS[examData.scope] || examData.scope} • 📌 ${examData.source}</span>
    `;

    renderPart1();
    renderPart2();
    renderPart3();
    setupTime();

    const contestExportBtn = document.getElementById('contestExportBtn');
    if (contestExportBtn) {
        contestExportBtn.addEventListener('click', () => {
            if (examData && window.ExamExporter) {
                window.ExamExporter.openPrintWindow(examData);
            } else {
                alert('Dữ liệu đề thi đang được tải, vui lòng thử lại sau vài giây.');
            }
        });
    }
}

function renderPart1() {
    const container = document.querySelector('.multiple-choice');
    container.innerHTML = '';
    examData.part1.forEach((qObj, index) => {
        const correctAns = qObj.answerChoices[0];
        const shuffled = [...qObj.answerChoices];
        for (let i = shuffled.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
        }
        const letters = ['A', 'B', 'C', 'D'];
        correctMC.push(letters[shuffled.indexOf(correctAns)]);
        userMC[`q${index + 1}`] = null;

        const card = document.createElement('div');
        card.className = 'question-card mc-question-card';
        card.innerHTML = `
            <div class="question-head">
                <span class="question-id">Câu ${index + 1}</span>
                <span class="question-pts">0,25đ</span>
            </div>
            <div class="question-name">${formatMathText(qObj.question)}</div>
            <div class="geo-slot"></div>
            <div class="btn-group">
                ${letters.map((opt, idx) => `
                    <div class="choice q${index + 1} ${opt}" onclick="userSelect('q${index + 1}', '${opt}');">
                        <div class="select-circle q${index + 1}-choices ${opt}">${opt}</div>
                        <div class="answer">${formatMathText(shuffled[idx])}</div>
                        <div class="result-icon"></div>
                    </div>
                `).join('')}
            </div>
            <div class="explain hide-explain">${qObj.explain ? ('<strong>Giải thích:</strong><br>' + formatMathText(qObj.explain)) : ''}</div>
        `;
        const geo = createGeometryCard(qObj.question, '', false, qObj.figure || null);
        if (geo) card.querySelector('.geo-slot').appendChild(geo);
        container.appendChild(card);
    });
}

function renderPart2() {
    const container = document.querySelector('.true-false-part');
    container.innerHTML = '';
    const subLabels = ['a', 'b', 'c', 'd'];

    examData.part2.forEach((qObj, qIdx) => {
        const card = document.createElement('div');
        card.className = 'question-card tf-question-card';
        card.innerHTML = `
            <div class="question-head">
                <span class="question-id">Câu ${qIdx + 1} (Đúng / Sai)</span>
                <span class="question-pts" id="tf-pts-${qIdx}">Tối đa 1,0đ</span>
            </div>
            <div class="question-name">${formatMathText(qObj.question)}</div>
            <div class="geo-slot"></div>
            <div class="tf-list">
                ${qObj.statements.map((st, sIdx) => `
                    <div class="tf-row" id="tf-row-${qIdx}-${sIdx}">
                        <div class="tf-text"><strong>${subLabels[sIdx]})</strong> ${formatMathText(st.text)}</div>
                        <div class="tf-btns">
                            <button type="button" class="tf-btn tf-${qIdx}-${sIdx}-true" onclick="userSelectTF(${qIdx}, ${sIdx}, true)">Đúng</button>
                            <button type="button" class="tf-btn tf-${qIdx}-${sIdx}-false" onclick="userSelectTF(${qIdx}, ${sIdx}, false)">Sai</button>
                        </div>
                    </div>
                `).join('')}
            </div>
            <div class="explain hide-explain">${qObj.explain ? ('<strong>Giải thích:</strong><br>' + formatMathText(qObj.explain)) : ''}</div>
        `;
        const geo = createGeometryCard(qObj.question, '', false, qObj.figure || null);
        if (geo) card.querySelector('.geo-slot').appendChild(geo);
        container.appendChild(card);
    });
}

function renderPart3() {
    const container = document.querySelector('.constructed-response');
    container.innerHTML = '';
    examData.part3.forEach((qObj, index) => {
        const card = document.createElement('div');
        card.className = 'question-card cr-question-card';
        card.innerHTML = `
            <div class="question-head">
                <span class="question-id">Câu ${index + 1} (Trả lời ngắn)</span>
                <span class="question-pts">0,5đ</span>
            </div>
            <div class="question-name">${formatMathText(qObj.question)}</div>
            <div class="geo-slot"></div>
            <div class="answer-area">
                <input type="text" class="your-answer" placeholder="Nhập đáp án số...">
                <div class="result-icon"></div>
            </div>
            <div class="result"></div>
            <div class="explain hide-explain">${qObj.explain ? ('<strong>Giải thích:</strong><br>' + formatMathText(qObj.explain)) : ''}</div>
        `;
        const geo = createGeometryCard(qObj.question, '', false, qObj.figure || null);
        if (geo) card.querySelector('.geo-slot').appendChild(geo);
        container.appendChild(card);
    });
}

function userSelect(question, answer) {
    userMC[question] = answer;
    document.querySelectorAll(`.${question}-choices`).forEach(b => b.classList.remove('selected'));
    document.querySelector(`.${question}-choices.${answer}`)?.classList.add('selected');
    persistHalfwayExam();
}

function userSelectTF(qIdx, sIdx, val) {
    userTF[`${qIdx}-${sIdx}`] = val;
    document.querySelector(`.tf-${qIdx}-${sIdx}-true`)?.classList.toggle('selected', val === true);
    document.querySelector(`.tf-${qIdx}-${sIdx}-false`)?.classList.toggle('selected', val === false);
    persistHalfwayExam();
}

function submitExam() {
    if (!examData) return;
    intervalIds.forEach(id => clearInterval(id));
    document.querySelectorAll('.choice, .tf-btn, .your-answer, .submit-btn').forEach(el => {
        el.style.pointerEvents = 'none';
    });
    const submitBtn = document.querySelector('.submit-btn');
    if (submitBtn) submitBtn.disabled = true;

    turnBack.style.pointerEvents = 'auto';
    turnBack.removeEventListener('click', window.showCancelExam);
    turnBack.addEventListener('click', () => { document.location.href = '../'; });

    // Grade Part 1 (12 x 0.25 = 3.0)
    let point1 = 0;
    examData.part1.forEach((_, idx) => {
        const i = idx + 1;
        const ans = correctMC[idx];
        const correctChoice = document.querySelector(`.choice.q${i}.${ans}`);
        if (userMC[`q${i}`] === ans) {
            point1 += 0.25;
            if (correctChoice) {
                correctChoice.querySelector('.result-icon').textContent = '✓';
                correctChoice.querySelector('.result-icon').classList.add('true-selected');
                correctChoice.querySelector('.select-circle').classList.add('true-selected');
            }
        } else {
            if (correctChoice) {
                correctChoice.querySelector('.result-icon').textContent = userMC[`q${i}`] ? '✓' : '?';
                correctChoice.querySelector('.result-icon').classList.add(userMC[`q${i}`] ? 'true-selected' : 'not-selected');
                correctChoice.querySelector('.select-circle').classList.add('true-selected');
            }
            if (userMC[`q${i}`]) {
                const myChoice = document.querySelector(`.choice.q${i}.${userMC[`q${i}`]}`);
                if (myChoice) {
                    myChoice.querySelector('.result-icon').textContent = '✕';
                    myChoice.querySelector('.result-icon').classList.add('false-selected');
                    myChoice.querySelector('.select-circle').classList.add('false-selected');
                }
            }
        }
    });

    // Grade Part 2 (4 x 1.0 progressive = 4.0)
    let point2 = 0;
    examData.part2.forEach((qObj, qIdx) => {
        let correctCount = 0;
        qObj.statements.forEach((st, sIdx) => {
            const chosen = userTF[`${qIdx}-${sIdx}`];
            const row = document.getElementById(`tf-row-${qIdx}-${sIdx}`);
            const trueBtn = document.querySelector(`.tf-${qIdx}-${sIdx}-true`);
            const falseBtn = document.querySelector(`.tf-${qIdx}-${sIdx}-false`);
            if (st.isTrue) trueBtn?.classList.add('correct-ans');
            else falseBtn?.classList.add('correct-ans');

            if (chosen === st.isTrue) {
                correctCount++;
                row?.classList.add('tf-correct');
            } else {
                row?.classList.add('tf-wrong');
            }
        });
        const earned = TF_SCORE_MAP[correctCount] || 0;
        point2 += earned;
        const badge = document.getElementById(`tf-pts-${qIdx}`);
        if (badge) badge.textContent = `Đúng ${correctCount}/4 ý (+${earned}đ)`;
    });

    // Grade Part 3 (6 x 0.5 = 3.0)
    let point3 = 0;
    const part3El = document.querySelector('.constructed-response');
    const inputs = part3El.querySelectorAll('.your-answer');
    const icons = part3El.querySelectorAll('.result-icon');
    const results = part3El.querySelectorAll('.result');
    examData.part3.forEach((qObj, idx) => {
        const val = (inputs[idx]?.value || '').trim().replace(',', '.');
        const expected = String(qObj.answer).trim();
        if (!val) {
            icons[idx].classList.add('not-selected');
            icons[idx].textContent = '?';
        } else if (val === expected) {
            icons[idx].classList.add('true-selected');
            icons[idx].textContent = '✓';
            point3 += 0.5;
        } else {
            icons[idx].classList.add('false-selected');
            icons[idx].textContent = '✕';
        }
        results[idx].innerHTML = `Đáp án đúng: <strong>${expected}</strong>`;
    });

    // Show explain & 2nd-phase solution geometry diagrams
    document.querySelectorAll('.explain').forEach(el => el.classList.remove('hide-explain'));
    const allCards = [
        ...Array.from(document.querySelectorAll('.mc-question-card')).map((c, i) => ({ c, d: examData.part1[i] })),
        ...Array.from(document.querySelectorAll('.tf-question-card')).map((c, i) => ({ c, d: examData.part2[i] })),
        ...Array.from(document.querySelectorAll('.cr-question-card')).map((c, i) => ({ c, d: examData.part3[i] }))
    ];
    allCards.forEach(({ c, d }) => {
        const exEl = c.querySelector('.explain');
        if (d && exEl) {
            const sol = createGeometryCard(d.question, d.explain || '', true, d.figure || null);
            if (sol) exEl.appendChild(sol);

            // Adaptive AI Diagnostic Engine
            const hasError = c.querySelector('.false-selected') || c.querySelector('.not-selected');
            if (hasError && window.AdaptiveDiagnostic) {
                try {
                    const diag = window.AdaptiveDiagnostic.diagnoseError(d.question, '', d.answer || '');
                    const badge = document.createElement('div');
                    badge.innerHTML = window.AdaptiveDiagnostic.renderDiagnosticBadgeHTML(diag);
                    exEl.appendChild(badge);
                    window.AdaptiveDiagnostic.recordMistake(d.scope || 'toan12', (d.question || '').slice(0, 30));
                } catch (e) { console.warn(e); }
            }
        }
    });

    totalPoint = Math.round((point1 + point2 + point3) * 100) / 100;
    playExamSound(totalPoint >= 5);
    document.querySelector('.point').textContent = `Điểm: ${totalPoint} / 10`;

    const examEl = document.querySelector('.exam');
    if (examEl) {
        document.getElementById('native-result-banner')?.remove();
        const resBanner = document.createElement('div');
        resBanner.className = 'native-result-banner';
        resBanner.id = 'native-result-banner';
        resBanner.innerHTML = `
            <div>
                <div class="doc-result-score">Kết quả chấm bài: ${totalPoint} / 10 điểm</div>
                <div style="font-size:0.85rem;color:var(--text-secondary);margin-top:3px;">Lời giải chi tiết đã được mở khóa ngay dưới từng câu hỏi bên dưới.</div>
            </div>
            ${catalogEntry?.solutionDocxUrl ? `<a class="doc-unlock-btn" id="native-sol-docx-btn" style="margin-top:0;text-decoration:none;display:inline-flex;align-items:center;gap:6px;" href="${catalogEntry.solutionDocxUrl}" target="_blank" rel="noopener noreferrer">📄 Mở / Tải File Word Đáp án &amp; Giải thích (.docx)</a>` : ''}
        `;
        const metaBanner = document.getElementById('exam-meta-banner');
        if (metaBanner?.parentElement === examEl) metaBanner.insertAdjacentElement('afterend', resBanner);
        else examEl.prepend(resBanner);
    }

    const now = new Date();
    const pad = (n) => (n < 10 ? '0' + n : String(n));
    saveExamRecord({
        examId: examData.id,
        examCode: examData.code,
        name: `${examData.code} • ${pad(now.getHours())}:${pad(now.getMinutes())} - ${pad(now.getDate())}/${pad(now.getMonth() + 1)}/${now.getFullYear()}`,
        point: totalPoint,
        scope: examData.scope,
        time: (time * 60 - time2),
        part1: document.querySelector('.multiple-choice').innerHTML,
        part2: document.querySelector('.true-false-part').innerHTML,
        part3: document.querySelector('.constructed-response').innerHTML
    });
    saveExamProgress(examData.id, totalPoint);
    clearResumeExam('toan12');
    recordDailyActivity('toan12', { xp: totalPoint >= 8 ? 70 : 50, source: 'exam' });
}

function persistHalfwayExam() {
    if (!examData) return;
    const crVals = Array.from(document.querySelectorAll('.constructed-response .your-answer')).map(el => el.value);
    saveResumeExam('toan12', {
        examId: examData.id,
        title: `${examData.code}: ${examData.title}`,
        url: `contest/index.html${window.location.search}`,
        mc: userMC,
        tf: userTF,
        cr: crVals,
        timeLeft: time2
    });
}

function setupTime() {
    time = Number(urlParams.get('time')) || examData.duration || 90;
    const saved = getResumeExam('toan12');
    time2 = (saved && Number(saved.examId) === Number(examData.id) && saved.timeLeft > 0) ? saved.timeLeft : time * 60;
    if (saved && Number(saved.examId) === Number(examData.id)) {
        if (saved.mc) Object.entries(saved.mc).forEach(([q, a]) => { if (a) userSelect(q, a); });
        if (saved.tf) Object.entries(saved.tf).forEach(([k, v]) => {
            const [qi, si] = k.split('-').map(Number);
            userSelectTF(qi, si, v);
        });
        if (Array.isArray(saved.cr)) {
            const inputs = document.querySelectorAll('.constructed-response .your-answer');
            saved.cr.forEach((v, i) => { if (inputs[i] && v) inputs[i].value = v; });
        }
    }
    document.querySelectorAll('.constructed-response .your-answer').forEach(inp => inp.addEventListener('input', persistHalfwayExam));

    const pad = (n) => (n < 10 ? '0' + n : String(n));
    const renderClock = () => {
        const h = Math.floor(time2 / 3600);
        const m = Math.floor(time2 / 60) % 60;
        const s = time2 % 60;
        const el = document.querySelector('.time');
        if (el) {
            el.textContent = `${pad(h)}:${pad(m)}:${pad(s)}`;
            if (h === 0 && m === 0) el.classList.add('running-out');
        }
    };
    renderClock();

    let tick = 0;
    intervalIds.push(setInterval(() => {
        time2--;
        tick++;
        if (tick % 5 === 0) persistHalfwayExam();
        if (time2 <= 0) {
            time2 = 0;
            clearInterval(intervalIds[0]);
            submitExam();
        }
        renderClock();
    }, 1000));
}

function sanitizeShort4(raw) {
    const s = String(raw || '').replace(/\s+/g, '').replace(/\./g, ',');
    let out = '';
    let hasComma = false;
    for (let i = 0; i < s.length; i++) {
        const ch = s[i];
        if (ch === '-' && out.length === 0) out += ch;
        else if (ch >= '0' && ch <= '9') out += ch;
        else if (ch === ',' && !hasComma && out.length > 0 && out !== '-') {
            out += ch;
            hasComma = true;
        }
        if (out.length >= 4) break;
    }
    return out;
}

function shortValuesMatch(userRaw, keyRaw) {
    const u = String(userRaw || '').trim().replace(/\s+/g, '').replace(/\./g, ',');
    const k = String(keyRaw || '').trim().replace(/\s+/g, '').replace(/\./g, ',');
    if (!u || !k) return false;
    if (u === k) return true;
    const nu = Number(u.replace(',', '.'));
    const nk = Number(k.replace(',', '.'));
    return Number.isFinite(nu) && Number.isFinite(nk) && Math.abs(nu - nk) < 1e-9;
}

function escHtml(s) {
    return String(s ?? '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;');
}

function initDocSplitMode(meta) {
    const screen = document.querySelector('.screen');
    const examContainer = document.querySelector('.exam');
    const exportBtn = document.getElementById('contestExportBtn');
    if (exportBtn) exportBtn.style.display = 'none';
    screen?.classList.add('doc-split-mode');

    const sections = meta.sheetConfig?.sections || [
        { type: 'mcq', id: 'p1', title: 'Phần I · Trắc nghiệm', count: 12, pointsPerQ: 0.25 },
        { type: 'tf', id: 'p2', title: 'Phần II · Đúng / Sai', count: 4, pointsPerQ: 1.0 },
        { type: 'short', id: 'p3', title: 'Phần III · Trả lời ngắn', count: 6, pointsPerQ: 0.5 }
    ];
    document.title = `${meta.code}: ${meta.title} — SuperMath12`;

    const reviewParam = urlParams.get('review');
    const isReviewMode = reviewParam !== null && reviewParam !== '';
    let reviewRecord = null;
    if (isReviewMode) {
        const hist = getExamHistory();
        if (/^\d+$/.test(reviewParam) && hist[Number(reviewParam)]) {
            reviewRecord = hist[Number(reviewParam)];
        } else if (reviewParam === 'latest') {
            for (let hi = hist.length - 1; hi >= 0; hi--) {
                if (Number(hist[hi]?.examId) === Number(meta.id)) {
                    reviewRecord = hist[hi];
                    break;
                }
            }
        }
    }

    const saved = isReviewMode ? null : getResumeExam('toan12');
    const baseState = (isReviewMode && reviewRecord?.docState)
        ? reviewRecord.docState
        : (saved && Number(saved.examId) === Number(meta.id) && saved.docState)
            ? saved.docState
            : { mcq: {}, tf: {}, short: {}, essay: {}, selfScores: {} };
    const docState = {
        mcq: { ...(baseState.mcq || {}) },
        tf: { ...(baseState.tf || {}) },
        short: { ...(baseState.short || {}) },
        essay: { ...(baseState.essay || {}) },
        selfScores: { ...(baseState.selfScores || {}) }
    };
    let submitted = false;
    const startWithSol = Boolean(isReviewMode && meta.solutionPreviewUrl);
    const retryHref = `index.html?examId=${encodeURIComponent(meta.id)}&time=${encodeURIComponent(Number(urlParams.get('time')) || meta.duration || 90)}&mode=doc`;

    examContainer.innerHTML = `
        <div class="doc-mobile-tabs">
            <button type="button" class="doc-mobile-tab-btn active" data-pane="doc">📄 Xem Đề bài</button>
            <button type="button" class="doc-mobile-tab-btn" data-pane="sheet">📝 Phiếu làm bài</button>
        </div>
        <div class="doc-workspace">
            <section class="doc-viewer-pane">
                <div class="doc-toolbar">
                    <div class="doc-toolbar-group">
                        <button type="button" class="doc-tab-btn ${!startWithSol ? 'active' : ''}" id="doc-tab-q">📄 Đề bài gốc</button>
                        ${meta.solutionPreviewUrl ? `<button type="button" class="doc-tab-btn ${startWithSol ? 'active' : ''}" id="doc-tab-sol" ${isReviewMode ? '' : 'disabled'}>${isReviewMode ? '📖 Đáp án &amp; Giải thích' : '🔒 Đáp án &amp; Giải thích (Nộp để mở)'}</button>` : ''}
                    </div>
                    <div class="doc-toolbar-group">
                        <a class="doc-ext-link" id="doc-open-ext" href="${escHtml(startWithSol ? (meta.solutionViewUrl || meta.solutionPreviewUrl) : (meta.docViewUrl || meta.docPreviewUrl))}" target="_blank" rel="noopener noreferrer">↗ Mở toàn màn hình</a>
                        ${meta.solutionDocxUrl ? `<a class="doc-ext-link ${isReviewMode ? '' : 'hide'}" id="doc-open-sol-docx" href="${escHtml(meta.solutionDocxUrl)}" target="_blank" rel="noopener noreferrer">📄 File Word đáp án (.docx)</a>` : ''}
                        ${meta.driveUrl ? `<a class="doc-ext-link ${meta.hasSolution && !isReviewMode ? 'hide' : ''}" id="doc-open-word" href="${escHtml(meta.driveUrl)}" target="_blank" rel="noopener noreferrer">📝 Đề gốc Word</a>` : ''}
                    </div>
                </div>
                <iframe class="doc-preview-frame" id="doc-preview-frame" src="${escHtml(startWithSol ? meta.solutionPreviewUrl : meta.docPreviewUrl)}" allow="autoplay" title="${escHtml(meta.title)}"></iframe>
            </section>
            <aside class="doc-sheet-pane doc-mobile-hide">
                <div class="exam-meta-banner" style="padding:10px 12px;font-size:0.84rem;">
                    <span>📘 <strong>${escHtml(meta.code)}:</strong> ${escHtml(meta.title)}</span>
                    <span>⏱ ${Number(urlParams.get('time')) || meta.duration || 90} phút</span>
                </div>
                <div class="sheet-sticky-top ${isReviewMode ? 'hide' : ''}">
                    <div class="sheet-progress-label">
                        <span id="doc-prog-text">Đã chọn: 0 / 0</span>
                        <span id="doc-prog-pct">0%</span>
                    </div>
                    <div class="sheet-bar-track"><div class="sheet-bar-fill" id="doc-prog-fill" style="width:0%"></div></div>
                </div>
                <div id="doc-result-slot"></div>
                <div id="doc-sheet-sections" style="display:flex;flex-direction:column;gap:10px;"></div>
            </aside>
        </div>
    `;

    const viewerPane = examContainer.querySelector('.doc-viewer-pane');
    const sheetPane = examContainer.querySelector('.doc-sheet-pane');
    examContainer.querySelectorAll('.doc-mobile-tab-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            examContainer.querySelectorAll('.doc-mobile-tab-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            const showDoc = btn.dataset.pane === 'doc';
            viewerPane.classList.toggle('doc-mobile-hide', !showDoc);
            sheetPane.classList.toggle('doc-mobile-hide', showDoc);
        });
    });

    const frame = document.getElementById('doc-preview-frame');
    const tabQ = document.getElementById('doc-tab-q');
    const tabSol = document.getElementById('doc-tab-sol');
    const extLink = document.getElementById('doc-open-ext');
    const switchDocTab = (mode) => {
        if (mode === 'sol' && (!submitted || !meta.solutionPreviewUrl)) return;
        tabQ?.classList.toggle('active', mode === 'q');
        tabSol?.classList.toggle('active', mode === 'sol');
        frame.src = mode === 'sol' ? meta.solutionPreviewUrl : meta.docPreviewUrl;
        if (extLink) extLink.href = mode === 'sol' ? (meta.solutionViewUrl || meta.solutionPreviewUrl) : (meta.docViewUrl || meta.docPreviewUrl);
    };
    tabQ?.addEventListener('click', () => switchDocTab('q'));
    tabSol?.addEventListener('click', () => switchDocTab('sol'));

    const secHost = document.getElementById('doc-sheet-sections');
    const getShortCount = (s) => (Array.isArray(s.items) && s.items.length) ? s.items.length : Number(s.count || 0);

    const updateProg = () => {
        let total = 0, done = 0, sCursor = 0;
        sections.forEach(s => {
            if (s.type === 'mcq') {
                total += s.count;
                for (let i = 0; i < s.count; i++) if (docState.mcq[i]) done++;
            } else if (s.type === 'tf') {
                total += s.count;
                for (let i = 0; i < s.count; i++) if (Array.isArray(docState.tf[i]) && docState.tf[i].some(Boolean)) done++;
            } else if (s.type === 'short') {
                const cnt = getShortCount(s);
                total += cnt;
                for (let i = 0; i < cnt; i++) {
                    if (String(docState.short[sCursor + i] || '').trim()) done++;
                }
                sCursor += cnt;
            } else if (s.type === 'essay') {
                const items = s.items || [];
                total += items.length;
                items.forEach((_, idx) => { if (String(docState.essay[idx] || '').trim()) done++; });
            }
        });
        const pct = total ? Math.round((done / total) * 100) : 0;
        const pTxt = document.getElementById('doc-prog-text');
        const pPct = document.getElementById('doc-prog-pct');
        const pFill = document.getElementById('doc-prog-fill');
        if (pTxt) pTxt.textContent = `Đã làm: ${done} / ${total}`;
        if (pPct) pPct.textContent = `${pct}%`;
        if (pFill) pFill.style.width = `${pct}%`;
    };

    const persistDoc = () => {
        if (isReviewMode) return;
        saveResumeExam('toan12', {
            examId: meta.id,
            title: `${meta.code}: ${meta.title}`,
            url: `contest/index.html${window.location.search}`,
            docState,
            timeLeft: time2
        });
    };

    let renderShortCursor = 0;
    sections.forEach(sec => {
        const h = document.createElement('div');
        h.className = 'sheet-sec-title';
        h.textContent = sec.title;
        secHost.appendChild(h);

        if (sec.type === 'mcq') {
            for (let i = 0; i < sec.count; i++) {
                const row = document.createElement('div');
                row.className = 'sheet-mcq-row';
                row.dataset.mcqIdx = String(i);
                row.innerHTML = `<span class="sheet-q-lbl">Câu ${i + 1}</span>` +
                    ['A', 'B', 'C', 'D'].map(ch =>
                        `<button type="button" class="sheet-bubble ${docState.mcq[i] === ch ? 'selected' : ''}" data-ch="${ch}">${ch}</button>`
                    ).join('');
                row.querySelectorAll('.sheet-bubble').forEach(btn => {
                    btn.addEventListener('click', () => {
                        if (submitted) return;
                        docState.mcq[i] = btn.dataset.ch;
                        row.querySelectorAll('.sheet-bubble').forEach(b => b.classList.toggle('selected', b === btn));
                        updateProg();
                        persistDoc();
                    });
                });
                secHost.appendChild(row);
            }
        } else if (sec.type === 'tf') {
            for (let q = 0; q < sec.count; q++) {
                if (!Array.isArray(docState.tf[q])) docState.tf[q] = [null, null, null, null];
                const card = document.createElement('div');
                card.className = 'sheet-tf-card';
                card.dataset.tfIdx = String(q);
                card.innerHTML = `<div class="sheet-q-lbl">Câu ${q + 1}</div>` +
                    ['a', 'b', 'c', 'd'].map((ch, si) => `
                        <div class="sheet-tf-row" data-si="${si}">
                            <span>Ý ${ch})</span>
                            <span class="sheet-tf-btns">
                                <button type="button" class="sheet-tf-btn ${docState.tf[q][si] === 'Đ' ? 'selected' : ''}" data-val="Đ">Đúng</button>
                                <button type="button" class="sheet-tf-btn ${docState.tf[q][si] === 'S' ? 'selected' : ''}" data-val="S">Sai</button>
                            </span>
                        </div>
                    `).join('');
                card.querySelectorAll('.sheet-tf-row').forEach(r => {
                    const si = Number(r.dataset.si);
                    r.querySelectorAll('.sheet-tf-btn').forEach(btn => {
                        btn.addEventListener('click', () => {
                            if (submitted) return;
                            docState.tf[q][si] = btn.dataset.val;
                            r.querySelectorAll('.sheet-tf-btn').forEach(b => b.classList.toggle('selected', b === btn));
                            updateProg();
                            persistDoc();
                        });
                    });
                });
                secHost.appendChild(card);
            }
        } else if (sec.type === 'short') {
            if (Array.isArray(sec.items) && sec.items.length) {
                sec.items.forEach((it, k) => {
                    const idx = renderShortCursor++;
                    const card = document.createElement('div');
                    card.className = 'sheet-short-card';
                    card.dataset.shortIdx = String(idx);
                    const valStr = sanitizeShort4(docState.short[idx] || '');
                    card.innerHTML = `<div class="sheet-short-head"><span class="sheet-q-lbl">${escHtml(it.label || `Câu ${k + 1}`)}</span>${it.points ? `<span class="sheet-q-pts">${it.points}đ</span>` : ''}</div>` +
                        (it.prompt ? `<div class="sheet-short-prompt">${escHtml(it.prompt)}</div>` : '') +
                        `<input type="text" class="sheet-short-input" inputmode="decimal" autocomplete="off" placeholder="Tối đa 4 kí tự số..." value="${escHtml(valStr)}">` +
                        `<div class="short-key-note" style="display:none;"></div>`;
                    const inp = card.querySelector('.sheet-short-input');
                    inp.addEventListener('input', () => {
                        if (submitted) return;
                        const clean = sanitizeShort4(inp.value);
                        if (inp.value !== clean) inp.value = clean;
                        docState.short[idx] = clean;
                        updateProg();
                        persistDoc();
                    });
                    secHost.appendChild(card);
                });
            } else {
                for (let i = 0; i < (sec.count || 0); i++) {
                    const idx = renderShortCursor++;
                    const card = document.createElement('div');
                    card.className = 'sheet-short-card';
                    card.dataset.shortIdx = String(idx);
                    const promptTxt = Array.isArray(sec.prompts) ? (sec.prompts[i] || '') : '';
                    const valStr = sanitizeShort4(docState.short[idx] || '');
                    card.innerHTML = `<div class="sheet-short-head"><span class="sheet-q-lbl">Câu ${i + 1}</span>${sec.pointsPerQ ? `<span class="sheet-q-pts">${sec.pointsPerQ}đ</span>` : ''}</div>` +
                        (promptTxt ? `<div class="sheet-short-prompt">${escHtml(promptTxt)}</div>` : '') +
                        `<input type="text" class="sheet-short-input" inputmode="decimal" autocomplete="off" placeholder="Tối đa 4 kí tự số..." value="${escHtml(valStr)}">` +
                        `<div class="short-key-note" style="display:none;"></div>`;
                    const inp = card.querySelector('.sheet-short-input');
                    inp.addEventListener('input', () => {
                        if (submitted) return;
                        const clean = sanitizeShort4(inp.value);
                        if (inp.value !== clean) inp.value = clean;
                        docState.short[idx] = clean;
                        updateProg();
                        persistDoc();
                    });
                    secHost.appendChild(card);
                }
            }
        } else if (sec.type === 'essay') {
            (sec.items || []).forEach((it, idx) => {
                const card = document.createElement('div');
                card.className = 'sheet-essay-card';
                card.innerHTML = `<div style="display:flex;justify-content:space-between;font-weight:800;font-size:0.86rem;"><span>${escHtml(it.label)}</span><span style="color:var(--primary);">${it.points}đ</span></div>
                    <textarea rows="2" class="sheet-essay-input" placeholder="Ghi tóm tắt kết quả / hướng làm...">${escHtml(docState.essay[idx] || '')}</textarea>
                    <div class="sheet-self-row hide" data-ess-idx="${idx}" data-max="${it.points}"><span>Tự chấm (tối đa ${it.points}đ):</span><input type="number" class="sheet-self-input" min="0" max="${it.points}" step="0.25" value="${docState.selfScores[idx] ?? ''}"></div>`;
                const ta = card.querySelector('.sheet-essay-input');
                ta.addEventListener('input', () => {
                    if (submitted) return;
                    docState.essay[idx] = ta.value;
                    updateProg();
                    persistDoc();
                });
                secHost.appendChild(card);
            });
        }
    });
    updateProg();

    time = Number(urlParams.get('time')) || meta.duration || 90;
    time2 = (saved && Number(saved.examId) === Number(meta.id) && saved.timeLeft > 0) ? saved.timeLeft : time * 60;
    const pad = (n) => (n < 10 ? '0' + n : String(n));
    const renderClock = () => {
        const el = document.querySelector('.time');
        if (!el || submitted) return;
        const h = Math.floor(time2 / 3600), m = Math.floor(time2 / 60) % 60, s = time2 % 60;
        el.textContent = `${pad(h)}:${pad(m)}:${pad(s)}`;
        if (h === 0 && m === 0) el.classList.add('running-out');
    };

    const finalizeAndRender = ({ reviewMode }) => {
        if (submitted) return;
        submitted = true;
        intervalIds.forEach(clearInterval);

        const submitBtn = document.querySelector('.submit-btn');
        if (reviewMode && submitBtn) {
            submitBtn.innerHTML = '<span>🔄 Làm lại đề này</span>';
            submitBtn.removeAttribute('onclick');
            submitBtn.disabled = false;
            submitBtn.addEventListener('click', () => { window.location.href = retryHref; });
        } else {
            submitBtn?.setAttribute('disabled', 'true');
        }

        secHost.querySelectorAll('button, input.sheet-short-input, textarea').forEach(el => {
            if (el.tagName === 'BUTTON') el.disabled = true;
            else el.readOnly = true;
        });

        turnBack.removeEventListener('click', window.showCancelExam);
        turnBack.addEventListener('click', () => { document.location.href = '../'; });

        const ak = meta.answerKey || null;
        let autoEarned = 0, autoMax = 0;
        let mcqCorrect = 0, mcqTotal = 0, tfCorrectIdeas = 0, tfTotalIdeas = 0, shortCorrect = 0, shortTotal = 0;
        const hasEssay = sections.some(s => s.type === 'essay' && (s.items || []).length > 0);
        let gradeShortCursor = 0;

        sections.forEach(s => {
            if (s.type === 'mcq' && Array.isArray(ak?.mcq) && ak.mcq.length === s.count) {
                const pts = s.pointsPerQ || 0.25;
                autoMax += s.count * pts;
                mcqTotal += s.count;
                for (let i = 0; i < s.count; i++) {
                    const corr = String(ak.mcq[i] || '').trim().toUpperCase();
                    const usr = docState.mcq[i] || null;
                    if (usr === corr) { autoEarned += pts; mcqCorrect++; }
                    const row = secHost.querySelector(`.sheet-mcq-row[data-mcq-idx="${i}"]`);
                    row?.querySelectorAll('.sheet-bubble').forEach(b => {
                        if (b.dataset.ch === corr) b.classList.add('correct');
                        else if (b.dataset.ch === usr) b.classList.add('wrong');
                    });
                }
            } else if (s.type === 'tf' && Array.isArray(ak?.tf) && ak.tf.length === s.count) {
                autoMax += s.count * 1.0;
                for (let q = 0; q < s.count; q++) {
                    const sub = ak.tf[q] || [];
                    let cnt = 0;
                    const card = secHost.querySelector(`.sheet-tf-card[data-tf-idx="${q}"]`);
                    sub.forEach((corrVal, si) => {
                        tfTotalIdeas++;
                        const usrVal = docState.tf?.[q]?.[si] || null;
                        if (usrVal === corrVal) { cnt++; tfCorrectIdeas++; }
                        const r = card?.querySelector(`.sheet-tf-row[data-si="${si}"]`);
                        r?.querySelectorAll('.sheet-tf-btn').forEach(b => {
                            if (b.dataset.val === corrVal) b.classList.add('correct');
                            else if (b.dataset.val === usrVal) b.classList.add('wrong');
                        });
                    });
                    autoEarned += TF_SCORE_MAP[cnt] || 0;
                }
            } else if (s.type === 'short') {
                const cnt = getShortCount(s);
                const akArr = Array.isArray(ak?.short) ? ak.short : [];
                if (akArr.length >= gradeShortCursor + cnt) {
                    shortTotal += cnt;
                    for (let i = 0; i < cnt; i++) {
                        const idx = gradeShortCursor++;
                        const pts = Array.isArray(s.items) && s.items[i]?.points ? Number(s.items[i].points) : (s.pointsPerQ || 0.5);
                        autoMax += pts;
                        const corRaw = akArr[idx];
                        const usrRaw = docState.short[idx] || '';
                        const card = secHost.querySelector(`.sheet-short-card[data-short-idx="${idx}"]`);
                        const inp = card?.querySelector('.sheet-short-input');
                        const note = card?.querySelector('.short-key-note');
                        const ok = shortValuesMatch(usrRaw, corRaw);
                        if (ok) { autoEarned += pts; shortCorrect++; }
                        inp?.classList.add(ok ? 'correct' : 'wrong');
                        if (note) {
                            note.style.display = 'block';
                            note.classList.toggle('wrong', !ok);
                            note.textContent = `${ok ? '✓ Đúng' : '✗ Đáp án chuẩn'}: ${corRaw}`;
                        }
                    }
                } else {
                    gradeShortCursor += cnt;
                }
            }
        });

        if (!hasEssay && autoMax > 0 && Math.abs(autoMax - 10) > 0.01) {
            autoEarned = Math.round((autoEarned / autoMax) * 10 * 100) / 100;
            autoMax = 10;
        } else {
            autoEarned = Math.round(autoEarned * 100) / 100;
        }
        const fullAuto = !hasEssay && autoMax >= 9.5;
        const displayScore = (reviewMode && reviewRecord?.point !== undefined && reviewRecord?.point !== null)
            ? Number(reviewRecord.point)
            : autoEarned;
        totalPoint = displayScore;
        if (!reviewMode) {
            playExamSound(autoMax > 0 ? autoEarned >= autoMax * 0.5 : true);
        }

        if (tabSol && meta.solutionPreviewUrl) {
            tabSol.disabled = false;
            tabSol.textContent = '📖 Đáp án & Giải thích';
            if (reviewMode) switchDocTab('sol');
        }
        document.getElementById('doc-open-word')?.classList.remove('hide');
        document.getElementById('doc-open-sol-docx')?.classList.remove('hide');

        const pointEl = document.querySelector('.point');
        if (pointEl) pointEl.textContent = fullAuto || reviewMode ? `Điểm: ${displayScore} / 10` : (autoMax > 0 ? `TN: ${autoEarned}/${Math.round(autoMax * 100) / 100}đ` : 'Đã nộp bài');

        const badges = [];
        if (mcqTotal) badges.push(`<span class="review-badge-chip">Trắc nghiệm: ${mcqCorrect}/${mcqTotal}</span>`);
        if (tfTotalIdeas) badges.push(`<span class="review-badge-chip">Đúng/Sai: ${tfCorrectIdeas}/${tfTotalIdeas} ý</span>`);
        if (shortTotal) badges.push(`<span class="review-badge-chip">Trả lời ngắn: ${shortCorrect}/${shortTotal}</span>`);

        const durSec = reviewMode
            ? Math.max(0, Number(reviewRecord?.time || 0))
            : Math.max(0, time * 60 - time2);
        const now = new Date();
        const pad2 = (n) => (n < 10 ? '0' + n : String(n));
        const submitTimeLabel = reviewMode
            ? (reviewRecord?.name || '')
            : `${meta.code} • ${pad2(now.getHours())}:${pad2(now.getMinutes())} - ${pad2(now.getDate())}/${pad2(now.getMonth() + 1)}/${now.getFullYear()}`;

        const resSlot = document.getElementById('doc-result-slot');
        resSlot.innerHTML = `
            <div class="doc-result-box">
                <div class="doc-result-score" id="doc-res-score">${fullAuto || reviewMode ? `Điểm số: ${displayScore} / 10` : (autoMax > 0 ? `Trắc nghiệm: ${autoEarned} / ${Math.round(autoMax * 100) / 100} đ` : '✓ Đã nộp phiếu làm bài')}</div>
                <div class="review-meta-line">
                    ${submitTimeLabel ? `<div><strong>Lần nộp:</strong> ${escHtml(submitTimeLabel)}</div>` : ''}
                    <div><strong>Thời gian làm bài:</strong> ${Math.floor(durSec / 60)} phút ${durSec % 60} giây</div>
                </div>
                ${badges.length ? `<div class="review-badges-row">${badges.join('')}</div>` : ''}
                <div style="margin-top:6px;font-size:0.84rem;color:var(--text-secondary);">
                    ${meta.solutionPreviewUrl ? 'Đã mở khóa Đáp án &amp; Giải thích chi tiết bên trái và file Word (.docx).' : 'Đã mở khóa file Đáp án &amp; Giải thích.'}
                </div>
                <div style="display:flex;flex-wrap:wrap;gap:8px;margin-top:8px;">
                    ${meta.solutionPreviewUrl ? `<button type="button" class="doc-unlock-btn" style="margin-top:0;" id="doc-quick-sol-btn">📖 Xem Đáp án &amp; Giải thích</button>` : ''}
                    ${meta.solutionDocxUrl ? `<a class="doc-unlock-btn doc-unlock-secondary" id="doc-result-docx-btn" style="margin-top:0;text-decoration:none;display:inline-flex;align-items:center;gap:6px;" href="${escHtml(meta.solutionDocxUrl)}" target="_blank" rel="noopener noreferrer">📄 File Word đáp án (.docx)</a>` : ''}
                    <a class="doc-unlock-btn doc-unlock-secondary" style="margin-top:0;text-decoration:none;display:inline-flex;align-items:center;gap:6px;" href="${escHtml(retryHref)}">🔄 Làm lại đề này</a>
                </div>
            </div>
        `;

        document.getElementById('doc-quick-sol-btn')?.addEventListener('click', () => {
            switchDocTab('sol');
            examContainer.querySelector('.doc-mobile-tab-btn[data-pane="doc"]')?.click();
        });

        if (!reviewMode) {
            saveExamRecord({
                examId: meta.id,
                examCode: meta.code,
                title: meta.source ? `${meta.title} - ${meta.source}` : meta.title,
                origin: meta.source || '',
                name: submitTimeLabel,
                point: totalPoint,
                scope: meta.scope,
                time: durSec,
                mode: 'doc',
                docState: JSON.parse(JSON.stringify(docState)),
                grading: {
                    autoEarned,
                    autoMax: Math.round(autoMax * 100) / 100,
                    fullAuto,
                    hasEssay,
                    mcqCorrect,
                    mcqTotal,
                    tfCorrectIdeas,
                    tfTotalIdeas,
                    shortCorrect,
                    shortTotal
                },
                part1: meta.source ? `<p><strong>Đề gốc PDF:</strong> ${meta.source}</p>` : '',
                part2: '',
                part3: ''
            });
            saveExamProgress(meta.id, totalPoint);
            clearResumeExam('toan12');
            recordDailyActivity('toan12', { xp: totalPoint >= 8 ? 70 : 50, source: 'exam' });
        }
    };

    if (isReviewMode) {
        finalizeAndRender({ reviewMode: true });
        return;
    }

    renderClock();
    let tick = 0;
    const docInterval = setInterval(() => {
        time2--;
        tick++;
        if (tick % 5 === 0) persistDoc();
        if (time2 <= 0) {
            time2 = 0;
            clearInterval(docInterval);
            finalizeAndRender({ reviewMode: false });
        }
        renderClock();
    }, 1000);
    intervalIds.push(docInterval);

    window.submitExam = () => finalizeAndRender({ reviewMode: false });
}

initContest();
