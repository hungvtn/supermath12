import { mountThemeSwitcher } from "../../scripts/theme-manager.js";
import { saveLessonResult } from "../../scripts/auth-manager.js";
import { recordDailyActivity } from "../../scripts/streak-manager.js";
import { saveResumeLesson, getResumeLesson, clearResumeLesson } from "../../scripts/session-state.js";
import { createGeometryCard } from "./geometry-drawer.js";
import { formatMathText, normalizeMathText, serializeMathForAI } from "../../scripts/math-formatter.js";

const ANSWER_SOUNDS = {
    true: new URL('../assets/sounds/true.mp3', import.meta.url).href,
    false: new URL('../assets/sounds/false.mp3', import.meta.url).href
};
const _audioCache = {};
export function playAnswerSound(isCorrect) {
    try {
        const key = isCorrect ? 'true' : 'false';
        if (!_audioCache[key]) {
            _audioCache[key] = new Audio(ANSWER_SOUNDS[key]);
            _audioCache[key].preload = 'auto';
        }
        const a = _audioCache[key];
        a.currentTime = 0;
        a.play().catch(() => {});
    } catch {}
}

export function updateProgressBar(point, maxPoint) {
    const progressBar = document.querySelector('.progress-bar');
    if (progressBar) {
        progressBar.style.width = (point / maxPoint) * 100 + '%';
    }
}

export function setContinueBtn() {
    const continueBtn = document.querySelector('.continue-btn');
    if (continueBtn) {
        continueBtn.addEventListener('click', () => {
            if (typeof window.displayQuestion === 'function') {
                window.displayQuestion();
            }
        });
    }
}

export function fraction(up, down) {
    return `
        <math xmlns="http://www.w3.org/1998/Math/MathML">
            <mfrac>
                <mi style="font-weight: 600;">${up}</mi>
                <mi style="font-weight: 600;">${down}</mi>
            </mfrac>
        </math>
    `;
}

export function sqrt(expression) {
    return `
        <math xmlns="http://www.w3.org/1998/Math/MathML">
            <msqrt>
                <mn>${expression}</mn>
            </msqrt>
        </math>
    `;
}

// Dynamically load AdaptiveDiagnostic if not yet present
if (typeof window !== 'undefined' && !window.AdaptiveDiagnostic) {
    const s = document.createElement('script');
    s.src = '../scripts/adaptive-diagnostic.js';
    document.head.appendChild(s);
}

// Show correct answer & explanation even when user answers wrong
export function showWrongAnswerFeedback(optionsContainer, correctAnswer, explainElement, explainHtml) {
    const targetNorm = normalizeMathText(correctAnswer);

    if (optionsContainer) {
        optionsContainer.querySelectorAll('.option').forEach(opt => {
            const raw = opt.dataset.rawAnswer || '';
            const contentHtml = opt.querySelector('.opt-content')?.innerHTML || opt.innerHTML;
            if (raw === correctAnswer || normalizeMathText(raw) === targetNorm || normalizeMathText(contentHtml) === targetNorm) {
                opt.classList.add('correct');
            }
        });
    }

    if (explainElement) {
        const body = (explainHtml && explainHtml.trim())
            ? formatMathText(explainHtml)
            : `<p>Hãy ghi nhớ đáp án đúng được tô màu xanh ở trên nhé!</p>`;

        const qEl = document.querySelector('.question');
        const qTitleEl = document.querySelector('.question-title') || document.querySelector('.q-text');
        const qRaw = serializeMathForAI(qEl?.dataset?.rawQuestion || qEl || qTitleEl, 700);

        let diagHtml = '';
        if (window.AdaptiveDiagnostic) {
            try {
                const diag = window.AdaptiveDiagnostic.diagnoseError(qRaw, '', correctAnswer);
                diagHtml = window.AdaptiveDiagnostic.renderDiagnosticBadgeHTML(diag);
                window.AdaptiveDiagnostic.recordMistake('lesson_quiz', qRaw.slice(0, 30));
            } catch (e) { console.warn(e); }
        }

        const aiUrl = `../ai-tutor/?q=${encodeURIComponent(qRaw)}`;
        explainElement.innerHTML = `
            <div class="explain-alert-title"><span class="highlight red">Chưa chính xác!</span> Xem đáp án đúng và lời giải chi tiết:</div>
            <div class="explain-body">${body}</div>
            ${diagHtml}
            <div style="margin-top:10px;"><a href="${aiUrl}" style="display:inline-flex;align-items:center;gap:6px;padding:7px 12px;border-radius:8px;background:var(--primary-soft,rgba(79,70,229,0.12));color:var(--primary,#4f46e5);font-weight:700;font-size:0.86rem;text-decoration:none;border:1px solid var(--primary,#4f46e5);">🤖 Hỏi Gia sư AI giải thích thêm →</a></div>
        `;
    }
}

// Record unit lesson completion & score to active user profile
export function finishUnitLesson(correctFirstTry, maxPoint) {
    const params = new URLSearchParams(window.location.search);
    const match = window.location.pathname.match(/unit\/(\d+)\/level\/(\d+)/i);
    const unitId = params.get('unit') || (match ? match[1] : '1');
    const levelId = params.get('level') || (match ? match[2] : '1');
    const total = Math.max(1, maxPoint);
    const score10 = Math.max(0, Math.min(10, (correctFirstTry / total) * 10));
    saveLessonResult(unitId, levelId, score10, correctFirstTry, total);
    recordDailyActivity('toan12', { xp: score10 >= 8 ? 40 : 30, source: 'lesson' });
    clearResumeLesson('toan12');

    alert(`🎉 Hoàn thành bài học!\nĐiểm số: ${score10.toFixed(1)} / 10 (${correctFirstTry}/${total} câu đúng ngay lần đầu).`);
    document.location.href = 'index.html';
}

// ============================================================
// Auto-Enhancer for all 92 Unit Lessons (Theme + 2-Phase Geometry)
// ============================================================
function initUnitEnhancer() {
    const questionEl = document.querySelector('.question');
    const explainEl = document.querySelector('.explain');
    if (!questionEl || !explainEl) return;

    const topSection = document.querySelector('.top-section');
    if (topSection && !topSection.querySelector('.theme-switcher-wrap')) {
        const rightSlot = document.createElement('div');
        rightSlot.className = 'top-right-slot';
        rightSlot.style.gap = '10px';
        const theoryLink = document.createElement('a');
        const params = new URLSearchParams(window.location.search);
        const uId = params.get('unit') || '1';
        theoryLink.href = `theory.html?unit=${uId}`;
        theoryLink.textContent = '📖 Lý thuyết';
        theoryLink.style.cssText = 'display:inline-flex;align-items:center;gap:5px;padding:7px 13px;border-radius:9999px;background:var(--accent-soft);border:1px solid var(--accent);color:var(--accent);font-size:0.84rem;font-weight:700;text-decoration:none;white-space:nowrap;';
        rightSlot.appendChild(theoryLink);
        topSection.appendChild(rightSlot);
        mountThemeSwitcher(rightSlot);
    }

    let currentQuestionHtml = '';

    const attachQuestionDiagram = () => {
        const content = document.querySelector('.content');
        if (!content) return;
        const old = content.querySelector('.geometry-card.initial-diagram');
        if (old) old.remove();

        currentQuestionHtml = questionEl.innerHTML;
        if (!currentQuestionHtml.trim()) return;

        let figSpec = null;
        try {
            figSpec = questionEl.dataset.figureSpec ? JSON.parse(questionEl.dataset.figureSpec) : null;
        } catch (e) {}

        const card = createGeometryCard(currentQuestionHtml, '', false, figSpec);
        if (card) {
            card.classList.add('initial-diagram');
            questionEl.insertAdjacentElement('afterend', card);
        }
    };

    const attachSolutionDiagram = () => {
        const old = explainEl.querySelector('.geometry-card.solution-diagram');
        if (old) old.remove();

        const exHtml = explainEl.innerHTML;
        if (!exHtml.trim()) {
            explainEl.classList.remove('has-content');
            return;
        }
        explainEl.classList.add('has-content');

        let figSpec = null;
        try {
            figSpec = questionEl.dataset.figureSpec ? JSON.parse(questionEl.dataset.figureSpec) : null;
        } catch (e) {}

        const card = createGeometryCard(currentQuestionHtml || questionEl.innerHTML, exHtml, true, figSpec);
        if (card) {
            explainEl.appendChild(card);
        }
    };

    let qTimer = null;
    const qObserver = new MutationObserver(() => {
        clearTimeout(qTimer);
        qTimer = setTimeout(attachQuestionDiagram, 10);
    });
    qObserver.observe(questionEl, { childList: true, subtree: true, characterData: true });

    let exTimer = null;
    const exObserver = new MutationObserver((mutations) => {
        const onlyGeo = mutations.every(m =>
            Array.from(m.addedNodes).every(n => n.nodeType === 1 && n.classList.contains('geometry-card'))
        );
        if (onlyGeo) return;
        clearTimeout(exTimer);
        exTimer = setTimeout(attachSolutionDiagram, 10);
    });
    exObserver.observe(explainEl, { childList: true, subtree: true, characterData: true });

    if (questionEl.innerHTML.trim()) attachQuestionDiagram();
    if (explainEl.innerHTML.trim()) attachSolutionDiagram();
}

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initUnitEnhancer);
} else {
    initUnitEnhancer();
}

export function initQuizLesson(questions) {
    const params = new URLSearchParams(window.location.search);
    const match = window.location.pathname.match(/unit\/(\d+)\/level\/(\d+)/i);
    const unitId = params.get('unit') || (match ? match[1] : '1');
    const levelId = params.get('level') || (match ? match[2] : '1');
    const resumeKey = `${unitId}-${levelId}`;

    // Inject "📖 Xem lý thuyết" button in .top-section
    const topSection = document.querySelector('.top-section');
    if (topSection && !document.getElementById('viewTheoryBtn')) {
        const theoryBtn = document.createElement('button');
        theoryBtn.type = 'button';
        theoryBtn.id = 'viewTheoryBtn';
        theoryBtn.className = 'view-theory-btn';
        theoryBtn.innerHTML = `<span>📖 Xem lý thuyết</span>`;
        topSection.appendChild(theoryBtn);
    }

    // Inject In-Place Theory Drawer Modal
    if (!document.getElementById('theoryDrawerModal')) {
        const modal = document.createElement('div');
        modal.id = 'theoryDrawerModal';
        modal.className = 'theory-drawer-modal hide';
        modal.innerHTML = `
            <div class="theory-drawer-backdrop"></div>
            <div class="theory-drawer-panel">
                <div class="drawer-header">
                    <div class="drawer-header-title">📖 Lý Thuyết &amp; Công Thức Tra Cứu (Bài ${unitId})</div>
                    <button type="button" class="drawer-close-btn" id="closeDrawerBtn">✕ Đóng</button>
                </div>
                <div class="drawer-body" id="theoryDrawerBody">
                    <div style="text-align:center;padding:40px;color:#64748b;">Đang nạp dữ liệu lý thuyết...</div>
                </div>
            </div>
        `;
        document.body.appendChild(modal);

        const closeBtn = modal.querySelector('#closeDrawerBtn');
        const backdrop = modal.querySelector('.theory-drawer-backdrop');
        const closeModal = () => modal.classList.add('hide');
        if (closeBtn) closeBtn.addEventListener('click', closeModal);
        if (backdrop) backdrop.addEventListener('click', closeModal);

        const viewBtn = document.getElementById('viewTheoryBtn');
        if (viewBtn) {
            viewBtn.addEventListener('click', async () => {
                modal.classList.remove('hide');
                const bodyEl = document.getElementById('theoryDrawerBody');
                if (bodyEl && !bodyEl.dataset.loaded) {
                    try {
                        const mod = await import('../scripts/theory-renderer.js');
                        if (mod.buildTheoryElements) {
                            const content = mod.buildTheoryElements(unitId);
                            bodyEl.innerHTML = '';
                            if (content) {
                                bodyEl.appendChild(content);
                                bodyEl.dataset.loaded = 'true';
                            }
                        }
                    } catch (err) {
                        console.error(err);
                        bodyEl.innerHTML = '<div style="padding:20px;text-align:center;color:#ef4444;">Không thể tải lý thuyết. Vui lòng thử lại.</div>';
                    }
                }
            });
        }
    }

    // Detect Categories/Forms in questions (e.g. Dạng 1, Dạng 2, ...)
    const catMap = { 'all': 'Tất cả dạng' };
    questions.forEach(q => {
        const m = (q.question || '').match(/\[(?:Đề 2026 • )?(Dạng \d+:[^\]]+)\]/i);
        if (m) {
            const fullTag = m[1].trim();
            catMap[fullTag] = fullTag;
        }
    });

    let currentQuestions = [...questions];
    let maxPoint = currentQuestions.length;
    let point = 0;
    let lesson = [...currentQuestions];
    let wrongSet = new Set();

    // Restore halfway lesson if saved
    const saved = getResumeLesson('toan12');
    if (saved && saved.key === resumeKey && Array.isArray(saved.remainingIndices) && saved.remainingIndices.length > 0) {
        point = saved.point || 0;
        lesson = saved.remainingIndices.map(i => currentQuestions[i]).filter(Boolean);
        (saved.wrongIndices || []).forEach(i => { if (currentQuestions[i]) wrongSet.add(currentQuestions[i]); });
        updateProgressBar(point, maxPoint);
    }

    const persistHalfway = () => {
        const remainingIndices = lesson.map(q => currentQuestions.indexOf(q)).filter(i => i >= 0);
        const wrongIndices = Array.from(wrongSet).map(q => currentQuestions.indexOf(q)).filter(i => i >= 0);
        saveResumeLesson('toan12', { key: resumeKey, unitId, levelId, point, maxPoint, remainingIndices, wrongIndices });
    };

    // If more than 1 category detected, render category filter bar
    if (Object.keys(catMap).length > 2) {
        let catBar = document.getElementById('quizCategoryBar');
        if (!catBar) {
            catBar = document.createElement('div');
            catBar.id = 'quizCategoryBar';
            catBar.className = 'quiz-category-bar';
            const contentEl = document.querySelector('.content');
            if (contentEl) contentEl.insertBefore(catBar, contentEl.firstChild);
        }
        catBar.innerHTML = Object.keys(catMap).map(k => `
            <button type="button" class="cat-pill ${k === 'all' ? 'active' : ''}" data-cat="${k}">
                ${k === 'all' ? `Tất cả (${questions.length})` : catMap[k]}
            </button>
        `).join('');

        catBar.querySelectorAll('.cat-pill').forEach(pill => {
            pill.addEventListener('click', () => {
                catBar.querySelectorAll('.cat-pill').forEach(p => p.classList.remove('active'));
                pill.classList.add('active');
                const chosen = pill.dataset.cat;
                if (chosen === 'all') {
                    currentQuestions = [...questions];
                } else {
                    currentQuestions = questions.filter(q => (q.question || '').includes(chosen));
                }
                maxPoint = currentQuestions.length;
                point = 0;
                lesson = [...currentQuestions];
                wrongSet = new Set();
                updateProgressBar(0, maxPoint);
                displayQuestion();
            });
        });
    }

    function displayQuestion() {
        if (lesson.length === 0) {
            finishUnitLesson(Math.max(0, maxPoint - wrongSet.size), maxPoint);
            return;
        }
        persistHalfway();

        const { question, answers, explain, figure } = lesson[0];
        const correctAnswer = answers[0];
        const shuffledAnswers = [...answers].sort(() => Math.random() - 0.5);

        const questionElement = document.querySelector('.question');
        const optionsContainer = document.querySelector('.options-container');
        const explainElement = document.querySelector('.explain');
        const checkButton = document.querySelector('.check-btn');
        const continueButton = document.querySelector('.continue-btn');

        const qIndex = maxPoint - lesson.length + 1;
        questionElement.dataset.figureSpec = figure ? JSON.stringify(figure) : '';
        questionElement.dataset.rawQuestion = question || '';
        questionElement.innerHTML = `
            <div class="question-header-bar">
                <span class="q-num-badge">Câu ${qIndex} / ${maxPoint}</span>
            </div>
            <div class="question-body">${formatMathText(question)}</div>
        `;
        optionsContainer.innerHTML = '';
        explainElement.innerHTML = '';
        continueButton.classList.add('hide');

        let selectedOption = null;
        const letters = ['A', 'B', 'C', 'D'];

        shuffledAnswers.forEach((answer, idx) => {
            const option = document.createElement('div');
            option.className = 'option';
            option.dataset.rawAnswer = answer;
            option.innerHTML = `
                <span class="opt-letter">${letters[idx] || '•'}</span>
                <span class="opt-content">${formatMathText(answer)}</span>
            `;

            option.addEventListener('click', () => {
                if (selectedOption) selectedOption.classList.remove('selected');
                option.classList.add('selected');
                selectedOption = option;
            });

            optionsContainer.appendChild(option);
        });

        checkButton.replaceWith(checkButton.cloneNode(true));
        const newCheckButton = document.querySelector('.check-btn');
        newCheckButton.style.pointerEvents = 'auto';

        newCheckButton.addEventListener('click', () => {
            if (!selectedOption) {
                alert("Vui lòng chọn một đáp án!");
                return;
            }

            const chosenRaw = selectedOption.dataset.rawAnswer || '';
            const targetNorm = normalizeMathText(correctAnswer);
            const isCorrect = chosenRaw === correctAnswer ||
                              normalizeMathText(chosenRaw) === targetNorm ||
                              normalizeMathText(selectedOption.querySelector('.opt-content')?.innerHTML) === targetNorm;
            selectedOption.classList.add(isCorrect ? 'correct' : 'wrong');

            if (isCorrect) {
                point++;
                lesson.shift();
                updateProgressBar(point, maxPoint);
                explainElement.innerHTML = `
                    <div class="explain-alert-title"><span class="highlight">Chính xác! ✓</span> Lời giải chi tiết:</div>
                    <div class="explain-body">${formatMathText(explain)}</div>
                `;
            } else {
                const currentQuestion = lesson.shift();
                wrongSet.add(currentQuestion);
                lesson.push(currentQuestion);
                showWrongAnswerFeedback(optionsContainer, correctAnswer, explainElement, explain);
            }
            persistHalfway();

            playAnswerSound(isCorrect);

            optionsContainer.querySelectorAll('.option').forEach(opt => {
                opt.style.pointerEvents = 'none';
            });
            newCheckButton.style.pointerEvents = 'none';
            continueButton.classList.remove('hide');
        });
    }

    const continueBtn = document.querySelector('.continue-btn');
    if (continueBtn) {
        continueBtn.addEventListener('click', displayQuestion);
    }
    displayQuestion();
}
