import { mountThemeSwitcher } from "../scripts/theme-manager.js";
import { mountAuthBadge, getExamHistory, deleteExamRecord, getExamProgress } from "../scripts/auth-manager.js";
import { saveUiState, getUiState, getResumeExam, clearResumeExam } from "../scripts/session-state.js";
import { formatMathText } from "../scripts/math-formatter.js";
import { EXAM_CATALOG, loadLocalExam } from "./data/exams/index.js";

if (!window.formatMathText) window.formatMathText = formatMathText;

const APP_ID = 'toan12';
mountAuthBadge('#exercise-auth-slot', '..');
mountThemeSwitcher('#exercise-theme-slot');

const SCOPE_LABELS = {
    gk1: 'Giữa kỳ 1',
    ck1: 'Cuối kỳ 1',
    gk2: 'Giữa kỳ 2',
    ck2: 'Cuối kỳ 2',
    thpt: 'Ôn TN THPT'
};

const urlParams = new URLSearchParams(window.location.search);
const savedUi = getUiState(APP_ID, 'exercise');
let selectedScope = urlParams.get('scope') || savedUi.scope || 'all';
let searchQuery = savedUi.search || '';

const searchInput = document.getElementById('examSearchInput');
const durationSelect = document.getElementById('durationSelect');
const catalogList = document.getElementById('exam-catalog-list');
const countLabel = document.getElementById('exam-count-label');

function getBestScoresByExam() {
    const progress = getExamProgress();
    const map = {};
    Object.entries(progress).forEach(([id, p]) => {
        if (p && p.completed) map[id] = Number(p.bestScore || 0);
    });
    getExamHistory().forEach(rec => {
        if (!rec.examId) return;
        const prev = map[rec.examId];
        if (prev === undefined || Number(rec.point) > prev) {
            map[rec.examId] = Number(rec.point);
        }
    });
    return map;
}

function renderResumeExamBanner() {
    const slot = document.getElementById('resume-exam-slot');
    if (!slot) return;
    const saved = getResumeExam(APP_ID);
    if (!saved || !saved.examId) {
        slot.innerHTML = '';
        return;
    }
    const mins = Math.floor((saved.timeLeft || 0) / 60);
    slot.innerHTML = `
        <div class="resume-banner">
            <div class="resume-banner-info">
                <div class="resume-banner-title">⏳ Bạn có đề thi đang làm dở: ${saved.title || 'Đề số ' + saved.examId}</div>
                <div class="resume-banner-sub">Thời gian còn lại khoảng ${mins} phút. Nhấn để tiếp tục làm bài!</div>
            </div>
            <div class="resume-banner-actions">
                <a class="resume-btn" href="${saved.url}">Tiếp tục làm đề →</a>
                <button type="button" class="resume-dismiss-btn" id="dismiss-resume-exam">Bỏ qua</button>
            </div>
        </div>
    `;
    document.getElementById('dismiss-resume-exam')?.addEventListener('click', () => {
        clearResumeExam(APP_ID);
        slot.innerHTML = '';
    });
}

function renderProgressDashboard() {
    const bestScores = getBestScoresByExam();
    const totalExams = EXAM_CATALOG.length; // 105
    const doneScores = EXAM_CATALOG.map(e => bestScores[e.id]).filter(v => v !== undefined);
    const doneCount = doneScores.length;
    const avg = doneCount ? (doneScores.reduce((a, b) => a + b, 0) / doneCount).toFixed(2) : '0.0';
    const best = doneCount ? Math.max(...doneScores).toFixed(2) : '0.0';

    document.getElementById('kpi-done').textContent = `${doneCount} / ${totalExams}`;
    document.getElementById('kpi-avg').textContent = avg;
    document.getElementById('kpi-best').textContent = best;

    let rating = 'Chưa bắt đầu luyện đề';
    let subtitle = 'Hãy chọn một đề thi bên dưới để bắt đầu đánh giá năng lực.';
    if (doneCount > 0) {
        const avgNum = Number(avg);
        if (avgNum >= 8.5 && doneCount >= 10) {
            rating = 'Xuất sắc - Sẵn sàng thi Tốt nghiệp THPT!';
            subtitle = 'Phong độ ổn định ở mức điểm cao, tiếp tục luyện các câu Đúng/Sai phân hóa.';
        } else if (avgNum >= 7.0) {
            rating = 'Khá tốt - Đang tiến bộ vững chắc';
            subtitle = 'Luyện thêm phần Trả lời ngắn và Oxyz/Tích phân để đạt 8.5+.';
        } else if (avgNum >= 5.0) {
            rating = 'Trung bình khá - Cần củng cố thêm';
            subtitle = 'Xem kỹ giải thích chi tiết ở các câu làm sai nhé.';
        } else {
            rating = 'Đang khởi động';
            subtitle = 'Ôn lại lý thuyết từng chương trong mục Học bài rồi quay lại luyện đề.';
        }
    }
    document.getElementById('dash-rating').textContent = rating;
    document.getElementById('dash-subtitle').textContent = subtitle;

    const scopes = ['gk1', 'ck1', 'gk2', 'ck2', 'thpt'];
    document.getElementById('dash-category-bars').innerHTML = scopes.map(sc => {
        const list = EXAM_CATALOG.filter(e => e.scope === sc);
        const catDone = list.filter(e => bestScores[e.id] !== undefined).length;
        const pct = list.length ? Math.round((catDone / list.length) * 100) : 0;
        return `
            <div class="cat-bar-item">
                <div class="cat-bar-top">
                    <span>${SCOPE_LABELS[sc]}</span>
                    <span>${catDone}/${list.length}</span>
                </div>
                <div class="cat-bar-track">
                    <div class="cat-bar-fill" style="width:${pct}%"></div>
                </div>
            </div>
        `;
    }).join('');
}

function startExam(examId, defaultDuration, useDoc = false) {
    const chosen = durationSelect.value;
    const duration = chosen === 'default' ? defaultDuration : Number(chosen);
    window.location.href = `contest/index.html?examId=${encodeURIComponent(examId)}&time=${encodeURIComponent(duration)}${useDoc ? '&mode=doc' : ''}`;
}

function renderCatalog() {
    const q = searchQuery.trim().toLowerCase();
    const bestScores = getBestScoresByExam();

    const filtered = EXAM_CATALOG.filter(item => {
        if (selectedScope !== 'all' && item.scope !== selectedScope) return false;
        if (!q) return true;
        return item.code.toLowerCase().includes(q) ||
               item.title.toLowerCase().includes(q) ||
               item.source.toLowerCase().includes(q) ||
               (SCOPE_LABELS[item.scope] || '').toLowerCase().includes(q);
    });

    if (countLabel) countLabel.textContent = String(filtered.length);

    if (filtered.length === 0) {
        catalogList.innerHTML = `<div class="empty-list">Không tìm thấy đề thi phù hợp với "${searchQuery}".</div>`;
        return;
    }

    catalogList.innerHTML = filtered.map(item => {
        const best = bestScores[item.id];
        const scoreBadge = best !== undefined
            ? `<span class="exam-best-badge">✓ Cao nhất: ${best}/10đ</span>`
            : `<span class="exam-new-badge">Chưa làm</span>`;
        const ak = item.answerKey || {};
        const qCount = (ak.mcq?.length || 0) + (ak.tf?.length || 0) + (ak.short?.length || 0) + (item.essayQuestions?.length || 0);
        const srcLabel = item.source ? `📌 ${item.source}${qCount ? ` • ${qCount} câu` : ''}` : (qCount ? `📌 ${qCount} câu` : '');
        return `
            <article class="exam-card-item">
                <div class="exam-card-top">
                    <div class="exam-badges">
                        <span class="exam-code-badge">${item.code}</span>
                        <span class="exam-scope-badge scope-${item.scope}">${SCOPE_LABELS[item.scope] || item.scope}</span>
                        <span class="exam-time-badge">⏱ ${item.duration} phút</span>
                        ${item.docPreviewUrl ? '<span class="exam-time-badge">📄 Đề gốc PDF</span>' : ''}
                    </div>
                    ${scoreBadge}
                </div>
                <h4 class="exam-card-title">${item.title}</h4>
                <div class="exam-card-footer">
                    <span class="exam-source-text">${srcLabel}</span>
                    <div class="exam-footer-actions">
                        ${item.driveUrl ? `<a class="drive-word-btn" href="${item.driveUrl}" target="_blank" rel="noopener noreferrer" title="${item.driveFileName || 'Mở file Word đề gốc trên Google Drive'}">📄 File Word</a>` : ''}
                        <button type="button" class="export-exam-btn" data-exam-id="${item.id}" title="Mở / In đề PDF gốc">
                            🖨️ Mở / In PDF
                        </button>
                        <button type="button" class="start-exam-btn" data-exam-id="${item.id}" data-duration="${item.duration}" data-use-doc="${item.docPreviewUrl ? '1' : '0'}">
                            ${best !== undefined ? 'Làm lại →' : 'Làm đề này →'}
                        </button>
                    </div>
                </div>
            </article>
        `;
    }).join('');

    catalogList.querySelectorAll('.export-exam-btn').forEach(btn => {
        btn.addEventListener('click', async (e) => {
            e.stopPropagation();
            const examId = btn.dataset.examId;
            const found = EXAM_CATALOG.find(x => String(x.id) === String(examId));
            if (found && (found.docViewUrl || found.docPreviewUrl)) {
                window.open(found.docViewUrl || found.docPreviewUrl, '_blank', 'noopener,noreferrer');
                return;
            }
            const originalText = btn.textContent;
            try {
                btn.textContent = '⏳ Đang tải...';
                const examData = await loadLocalExam(examId);
                if (examData && window.ExamExporter) {
                    window.ExamExporter.openPrintWindow(examData);
                } else {
                    alert('Chưa tải được dữ liệu in đề.');
                }
            } catch (err) {
                console.error(err);
                alert('Không thể mở bản in đề thi này.');
            } finally {
                btn.textContent = originalText;
            }
        });
    });

    catalogList.querySelectorAll('.start-exam-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            startExam(btn.dataset.examId, Number(btn.dataset.duration), btn.dataset.useDoc === '1');
        });
    });
}

function renderHistoryExams() {
    const exams = getExamHistory();
    const reversed = [...exams].reverse();
    let html = '';
    reversed.forEach((exam) => {
        const scoreText = exam.point !== undefined ? `Điểm: ${exam.point}/10` : 'Đã hoàn thành';
        const scopeText = exam.scope ? ` • ${SCOPE_LABELS[exam.scope] || exam.scope}` : '';
        html += `
            <div class="exam-container">
                <div class="exam-meta">
                    <div class="exam-name">${exam.name}</div>
                    <div class="exam-score-badge">${scoreText}${scopeText}</div>
                </div>
                <div class="exam-actions">
                    <button type="button" class="access-exam">Xem lại</button>
                    <button type="button" class="delete-exam">Xóa</button>
                </div>
            </div>
        `;
    });

    document.querySelector('.storage-exams').innerHTML = html || `<div class="empty-list">Chưa có bài thi nào được lưu.</div>`;

    document.querySelectorAll('.delete-exam').forEach((btn, idx) => {
        btn.addEventListener('click', () => {
            deleteExamRecord(exams.length - idx - 1);
            renderHistoryExams();
            renderProgressDashboard();
            renderCatalog();
        });
    });

    document.querySelectorAll('.access-exam').forEach((btn, idx) => {
        btn.addEventListener('click', () => {
            const histIdx = exams.length - idx - 1;
            const rec = exams[histIdx];
            const directMeta = rec?.examId !== undefined ? EXAM_CATALOG.find(e => Number(e.id) === Number(rec.examId)) : null;
            if (directMeta?.docPreviewUrl) {
                window.location.href = `contest/index.html?examId=${encodeURIComponent(directMeta.id)}&time=${encodeURIComponent(directMeta.duration || 90)}&mode=doc&review=${encodeURIComponent(histIdx)}`;
                return;
            }
            window.location.href = `history-exams/index.html?index=${encodeURIComponent(histIdx)}`;
        });
    });
}

document.querySelectorAll('.scope-pill').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.scope === selectedScope);
    btn.addEventListener('click', () => {
        document.querySelectorAll('.scope-pill').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        selectedScope = btn.dataset.scope;
        saveUiState(APP_ID, 'exercise', { scope: selectedScope });
        renderCatalog();
    });
});

if (searchInput) {
    searchInput.value = searchQuery;
    searchInput.addEventListener('input', (e) => {
        searchQuery = e.target.value;
        saveUiState(APP_ID, 'exercise', { search: searchQuery });
        renderCatalog();
    });
}

renderResumeExamBanner();
renderProgressDashboard();
renderCatalog();
renderHistoryExams();
