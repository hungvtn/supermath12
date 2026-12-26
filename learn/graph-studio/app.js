/**
 * SuperMath 12 - Dynamic Function & Calculus Visualizer
 * Pure HTML5 Canvas 2D engine - 100% Free & Offline
 */

(function () {
    'use strict';

    const canvas = document.getElementById('graphCanvas');
    const ctx = canvas.getContext('2d');
    const wrapper = canvas.parentElement;

    // View state (world coords)
    let originX = 0; // pixel offset from center
    let originY = 0;
    let scale = 40;  // pixels per unit
    let isDragging = false;
    let lastMouseX = 0;
    let lastMouseY = 0;

    let currentMode = 'cubic'; // 'cubic', 'rational', 'intersection', 'riemann'

    // Parameters
    const params = {
        a: 1,
        b: 0,
        c: -3,
        d: 0,
        m: 0,
        n: 12, // riemann divisions
        riemannA: 0,
        riemannB: 2
    };

    function resizeCanvas() {
        const rect = wrapper.getBoundingClientRect();
        canvas.width = rect.width;
        canvas.height = rect.height;
        draw();
    }
    window.addEventListener('resize', resizeCanvas);

    // World to Screen
    function toScreenX(x) {
        return canvas.width / 2 + originX + x * scale;
    }
    function toScreenY(y) {
        return canvas.height / 2 + originY - y * scale;
    }
    // Screen to World
    function toWorldX(sx) {
        return (sx - (canvas.width / 2 + originX)) / scale;
    }
    function toWorldY(sy) {
        return ((canvas.height / 2 + originY) - sy) / scale;
    }

    // Function evaluators
    function evalFunc(x) {
        if (currentMode === 'cubic' || currentMode === 'intersection' || currentMode === 'riemann') {
            return params.a * Math.pow(x, 3) + params.b * Math.pow(x, 2) + params.c * x + params.d;
        } else if (currentMode === 'rational') {
            const denom = params.c * x + params.d;
            if (Math.abs(denom) < 0.0001) return null;
            return (params.a * x + params.b) / denom;
        }
        return 0;
    }

    function evalDeriv(x) {
        if (currentMode === 'cubic' || currentMode === 'intersection') {
            return 3 * params.a * Math.pow(x, 2) + 2 * params.b * x + params.c;
        }
        return 0;
    }

    function drawGrid() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        const w = canvas.width;
        const h = canvas.height;
        const minX = toWorldX(0);
        const maxX = toWorldX(w);
        const minY = toWorldY(h);
        const maxY = toWorldY(0);

        // Grid lines
        ctx.lineWidth = 1;
        ctx.strokeStyle = '#f1f5f9';

        const step = scale > 80 ? 0.5 : (scale < 25 ? 2 : 1);

        const startX = Math.floor(minX / step) * step;
        for (let x = startX; x <= maxX; x += step) {
            const sx = toScreenX(x);
            ctx.beginPath();
            ctx.moveTo(sx, 0);
            ctx.lineTo(sx, h);
            ctx.stroke();
        }

        const startY = Math.floor(minY / step) * step;
        for (let y = startY; y <= maxY; y += step) {
            const sy = toScreenY(y);
            ctx.beginPath();
            ctx.moveTo(0, sy);
            ctx.lineTo(w, sy);
            ctx.stroke();
        }

        // Axes Ox, Oy
        ctx.lineWidth = 1.5;
        ctx.strokeStyle = '#94a3b8';

        const ox = toScreenX(0);
        const oy = toScreenY(0);

        // Ox
        ctx.beginPath();
        ctx.moveTo(0, oy);
        ctx.lineTo(w, oy);
        ctx.stroke();

        // Oy
        ctx.beginPath();
        ctx.moveTo(ox, 0);
        ctx.lineTo(ox, h);
        ctx.stroke();

        // Axis labels & numbers
        ctx.font = '11px sans-serif';
        ctx.fillStyle = '#64748b';
        ctx.fillText('O', ox - 14, oy + 14);
        ctx.fillText('x', w - 16, oy - 6);
        ctx.fillText('y', ox + 6, 16);

        for (let x = startX; x <= maxX; x += step) {
            if (Math.abs(x) < 0.01) continue;
            const sx = toScreenX(x);
            ctx.fillText(Number(x.toFixed(1)), sx - 8, oy + 14);
        }
        for (let y = startY; y <= maxY; y += step) {
            if (Math.abs(y) < 0.01) continue;
            const sy = toScreenY(y);
            ctx.fillText(Number(y.toFixed(1)), ox + 6, sy + 4);
        }
    }

    function drawRiemannSum() {
        if (currentMode !== 'riemann') return;

        const a = Math.min(params.riemannA, params.riemannB);
        const b = Math.max(params.riemannA, params.riemannB);
        const n = params.n;
        const dx = (b - a) / n;

        let totalArea = 0;

        ctx.fillStyle = 'rgba(37, 99, 235, 0.25)';
        ctx.strokeStyle = '#2563eb';
        ctx.lineWidth = 1;

        for (let i = 0; i < n; i++) {
            const xi = a + i * dx;
            const yi = evalFunc(xi + dx / 2); // Midpoint Riemann sum
            if (yi === null) continue;

            totalArea += yi * dx;

            const sx = toScreenX(xi);
            const sw = dx * scale;
            const sy = toScreenY(Math.max(0, yi));
            const sh = Math.abs(yi) * scale;

            ctx.fillRect(sx, yi >= 0 ? toScreenY(yi) : toScreenY(0), sw, sh);
            ctx.strokeRect(sx, yi >= 0 ? toScreenY(yi) : toScreenY(0), sw, sh);
        }

        // Update stat box
        const statEl = document.getElementById('statContent');
        if (statEl) {
            statEl.innerHTML = `
                <div><strong>Khoảng tích phân:</strong> [${a}, ${b}] với <strong>${n} hình chữ nhật</strong></div>
                <div><strong>Tổng Riemann (xấp xỉ):</strong> ≈ <span style="color:#2563eb;font-weight:bold;">${totalArea.toFixed(4)}</span></div>
                <div style="font-size:0.82rem;color:#64748b;margin-top:4px;">Khi n tiến tới vô cùng, tổng Riemann chính là giá trị của tích phân xác định ∫ f(x)dx.</div>
            `;
        }
    }

    function drawFunctionCurve() {
        const w = canvas.width;
        ctx.lineWidth = 2.5;
        ctx.strokeStyle = '#2563eb';

        ctx.beginPath();
        let started = false;

        const stepPx = 2;
        for (let px = 0; px <= w; px += stepPx) {
            const wx = toWorldX(px);
            const wy = evalFunc(wx);

            if (wy === null || isNaN(wy) || Math.abs(wy) > 1000) {
                started = false;
                continue;
            }

            const py = toScreenY(wy);
            if (!started) {
                ctx.moveTo(px, py);
                started = true;
            } else {
                ctx.lineTo(px, py);
            }
        }
        ctx.stroke();

        // Draw rational asymptotes
        if (currentMode === 'rational' && params.c !== 0) {
            const vertX = -params.d / params.c;
            const horizY = params.a / params.c;

            ctx.save();
            ctx.setLineDash([6, 6]);
            ctx.lineWidth = 1.5;
            ctx.strokeStyle = '#dc2626';

            // Vertical asymptote
            const svx = toScreenX(vertX);
            ctx.beginPath();
            ctx.moveTo(svx, 0);
            ctx.lineTo(svx, canvas.height);
            ctx.stroke();

            // Horizontal asymptote
            const shy = toScreenY(horizY);
            ctx.beginPath();
            ctx.moveTo(0, shy);
            ctx.lineTo(canvas.width, shy);
            ctx.stroke();

            ctx.restore();

            // Labels
            ctx.fillStyle = '#dc2626';
            ctx.font = 'bold 11px sans-serif';
            ctx.fillText(`TCĐ: x = ${vertX.toFixed(2)}`, svx + 8, 30);
            ctx.fillText(`TCN: y = ${horizY.toFixed(2)}`, 20, shy - 8);

            const statEl = document.getElementById('statContent');
            if (statEl) {
                const ad_bc = params.a * params.d - params.b * params.c;
                statEl.innerHTML = `
                    <div><strong>Hàm số:</strong> y = (${params.a}x + ${params.b}) / (${params.c}x + ${params.d})</div>
                    <div><strong>Đạo hàm y':</strong> ${ad_bc} / (${params.c}x + ${params.d})²</div>
                    <div><strong>Tính đơn điệu:</strong> ${ad_bc > 0 ? 'Đồng biến trên từng khoảng xác định' : (ad_bc < 0 ? 'Nghịch biến trên từng khoảng xác định' : 'Hàm hằng')}</div>
                    <div><strong>Tâm đối xứng:</strong> I(${vertX.toFixed(2)}; ${horizY.toFixed(2)})</div>
                `;
            }
        }

        // Draw intersection with line y = m
        if (currentMode === 'intersection') {
            const m = params.m;
            const smy = toScreenY(m);

            ctx.save();
            ctx.lineWidth = 2;
            ctx.strokeStyle = '#ea580c';
            ctx.beginPath();
            ctx.moveTo(0, smy);
            ctx.lineTo(canvas.width, smy);
            ctx.stroke();
            ctx.restore();

            ctx.fillStyle = '#ea580c';
            ctx.font = 'bold 12px sans-serif';
            ctx.fillText(`y = m (${m.toFixed(2)})`, canvas.width - 100, smy - 8);

            // Numerically find intersection roots
            const roots = [];
            let prevVal = null;
            let prevX = null;
            for (let wx = -10; wx <= 10; wx += 0.05) {
                const val = evalFunc(wx) - m;
                if (prevVal !== null && val * prevVal <= 0) {
                    const root = (wx + prevX) / 2;
                    roots.push(root);
                }
                prevVal = val;
                prevX = wx;
            }

            // Draw root points
            roots.forEach(r => {
                const rx = toScreenX(r);
                const ry = toScreenY(m);
                ctx.beginPath();
                ctx.arc(rx, ry, 5, 0, Math.PI * 2);
                ctx.fillStyle = '#dc2626';
                ctx.fill();
                ctx.strokeStyle = '#ffffff';
                ctx.lineWidth = 1.5;
                ctx.stroke();
            });

            const statEl = document.getElementById('statContent');
            if (statEl) {
                statEl.innerHTML = `
                    <div><strong>Phương trình tương giao:</strong> f(x) = ${m.toFixed(2)}</div>
                    <div><strong>Số nghiệm thực (giao điểm):</strong> <span style="color:#ea580c;font-weight:bold;font-size:1.1rem;">${roots.length} nghiệm</span></div>
                    <div><strong>Tọa độ giao điểm x:</strong> ${roots.map(r => r.toFixed(2)).join(', ') || 'Vô nghiệm'}</div>
                `;
            }
        }

        // Cubic analysis
        if (currentMode === 'cubic') {
            const deltaPrime = Math.pow(params.b, 2) - 3 * params.a * params.c;
            let critPoints = [];
            if (params.a !== 0 && deltaPrime > 0) {
                const x1 = (-params.b - Math.sqrt(deltaPrime)) / (3 * params.a);
                const x2 = (-params.b + Math.sqrt(deltaPrime)) / (3 * params.a);
                critPoints = [x1, x2].sort((p, q) => p - q);
            }

            critPoints.forEach((x, idx) => {
                const y = evalFunc(x);
                const sx = toScreenX(x);
                const sy = toScreenY(y);

                ctx.beginPath();
                ctx.arc(sx, sy, 5, 0, Math.PI * 2);
                ctx.fillStyle = idx === 0 ? '#16a34a' : '#9333ea';
                ctx.fill();
                ctx.strokeStyle = '#fff';
                ctx.stroke();

                ctx.font = '10px sans-serif';
                ctx.fillStyle = '#0f172a';
                ctx.fillText(`(${x.toFixed(1)}; ${y.toFixed(1)})`, sx + 8, sy - 8);
            });

            const statEl = document.getElementById('statContent');
            if (statEl) {
                statEl.innerHTML = `
                    <div><strong>Hàm số:</strong> y = ${params.a}x³ + ${params.b}x² + ${params.c}x + ${params.d}</div>
                    <div><strong>Đạo hàm y':</strong> ${3 * params.a}x² + ${2 * params.b}x + ${params.c}</div>
                    <div><strong>Số điểm cực trị:</strong> <strong>${critPoints.length} điểm</strong> ${critPoints.length === 2 ? `(x₁ = ${critPoints[0].toFixed(2)}, x₂ = ${critPoints[1].toFixed(2)})` : '(Hàm đơn điệu)'}</div>
                    <div><strong>Điểm uốn:</strong> x = ${(-params.b / (3 * params.a || 1)).toFixed(2)}</div>
                `;
            }
        }
    }

    function draw() {
        drawGrid();
        if (currentMode === 'riemann') drawRiemannSum();
        drawFunctionCurve();
    }

    // Mouse Controls (Pan & Zoom)
    canvas.addEventListener('mousedown', (e) => {
        isDragging = true;
        lastMouseX = e.clientX;
        lastMouseY = e.clientY;
    });

    window.addEventListener('mouseup', () => { isDragging = false; });

    canvas.addEventListener('mousemove', (e) => {
        if (isDragging) {
            originX += e.clientX - lastMouseX;
            originY += e.clientY - lastMouseY;
            lastMouseX = e.clientX;
            lastMouseY = e.clientY;
            draw();
        }
    });

    canvas.addEventListener('wheel', (e) => {
        e.preventDefault();
        const factor = e.deltaY < 0 ? 1.15 : 0.85;
        const newScale = scale * factor;
        if (newScale >= 10 && newScale <= 300) {
            scale = newScale;
            draw();
        }
    }, { passive: false });

    // Toolbar buttons
    document.getElementById('zoomInBtn')?.addEventListener('click', () => { scale = Math.min(300, scale * 1.25); draw(); });
    document.getElementById('zoomOutBtn')?.addEventListener('click', () => { scale = Math.max(10, scale * 0.8); draw(); });
    document.getElementById('resetViewBtn')?.addEventListener('click', () => {
        originX = 0;
        originY = 0;
        scale = 40;
        draw();
    });

    // Mode buttons
    document.querySelectorAll('.mode-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('.mode-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            currentMode = btn.dataset.mode;
            updateControlsUI();
            draw();
        });
    });

    function updateControlsUI() {
        const sliderContainer = document.getElementById('slidersContainer');
        if (!sliderContainer) return;

        if (currentMode === 'cubic') {
            sliderContainer.innerHTML = `
                <div class="slider-item">
                    <div class="slider-label"><span>Hệ số a:</span><span class="slider-val" id="valA">${params.a}</span></div>
                    <input type="range" id="sliderA" min="-3" max="3" step="0.2" value="${params.a}">
                </div>
                <div class="slider-item">
                    <div class="slider-label"><span>Hệ số b:</span><span class="slider-val" id="valB">${params.b}</span></div>
                    <input type="range" id="sliderB" min="-6" max="6" step="0.5" value="${params.b}">
                </div>
                <div class="slider-item">
                    <div class="slider-label"><span>Hệ số c:</span><span class="slider-val" id="valC">${params.c}</span></div>
                    <input type="range" id="sliderC" min="-8" max="8" step="0.5" value="${params.c}">
                </div>
                <div class="slider-item">
                    <div class="slider-label"><span>Hệ số d:</span><span class="slider-val" id="valD">${params.d}</span></div>
                    <input type="range" id="sliderD" min="-5" max="5" step="0.5" value="${params.d}">
                </div>
            `;
        } else if (currentMode === 'rational') {
            sliderContainer.innerHTML = `
                <div class="slider-item">
                    <div class="slider-label"><span>Tử số a:</span><span class="slider-val" id="valA">${params.a}</span></div>
                    <input type="range" id="sliderA" min="-4" max="4" step="0.5" value="${params.a}">
                </div>
                <div class="slider-item">
                    <div class="slider-label"><span>Tử số b:</span><span class="slider-val" id="valB">${params.b}</span></div>
                    <input type="range" id="sliderB" min="-5" max="5" step="0.5" value="${params.b}">
                </div>
                <div class="slider-item">
                    <div class="slider-label"><span>Mẫu số c:</span><span class="slider-val" id="valC">${params.c || 1}</span></div>
                    <input type="range" id="sliderC" min="-3" max="3" step="0.5" value="${params.c || 1}">
                </div>
                <div class="slider-item">
                    <div class="slider-label"><span>Mẫu số d:</span><span class="slider-val" id="valD">${params.d}</span></div>
                    <input type="range" id="sliderD" min="-5" max="5" step="0.5" value="${params.d}">
                </div>
            `;
        } else if (currentMode === 'intersection') {
            sliderContainer.innerHTML = `
                <div class="slider-item">
                    <div class="slider-label"><span>Tham số m (Đường y = m):</span><span class="slider-val" id="valM">${params.m}</span></div>
                    <input type="range" id="sliderM" min="-8" max="8" step="0.1" value="${params.m}">
                </div>
                <div class="slider-item" style="margin-top:8px;">
                    <div class="slider-label"><span>Tham số đồ thị a:</span><span class="slider-val" id="valA">${params.a}</span></div>
                    <input type="range" id="sliderA" min="-2" max="2" step="0.5" value="${params.a}">
                </div>
                <div class="slider-item">
                    <div class="slider-label"><span>Tham số đồ thị c:</span><span class="slider-val" id="valC">${params.c}</span></div>
                    <input type="range" id="sliderC" min="-6" max="6" step="0.5" value="${params.c}">
                </div>
            `;
        } else if (currentMode === 'riemann') {
            sliderContainer.innerHTML = `
                <div class="slider-item">
                    <div class="slider-label"><span>Số dải hình chữ nhật n:</span><span class="slider-val" id="valN">${params.n}</span></div>
                    <input type="range" id="sliderN" min="4" max="50" step="2" value="${params.n}">
                </div>
                <div class="slider-item">
                    <div class="slider-label"><span>Cận dưới a:</span><span class="slider-val" id="valRA">${params.riemannA}</span></div>
                    <input type="range" id="sliderRA" min="-3" max="2" step="0.5" value="${params.riemannA}">
                </div>
                <div class="slider-item">
                    <div class="slider-label"><span>Cận trên b:</span><span class="slider-val" id="valRB">${params.riemannB}</span></div>
                    <input type="range" id="sliderRB" min="0" max="4" step="0.5" value="${params.riemannB}">
                </div>
            `;
        }

        bindSliders();
        const sgkCard = document.getElementById('sgkGraphCard');
        if (sgkCard) {
            const SGK_MAP = {
                cubic: { unit: 1, title: 'Bài 1 & 4. Tính đơn điệu, Cực trị & Khảo sát hàm bậc 3' },
                rational: { unit: 3, title: 'Bài 3. Đường tiệm cận của đồ thị hàm số' },
                intersection: { unit: 4, title: 'Bài 4. Tương giao đồ thị & Biện luận nghiệm' },
                riemann: { unit: 15, title: 'Bài 12 & 13. Tích phân & Diện tích hình phẳng' }
            };
            const m = SGK_MAP[currentMode] || SGK_MAP.cubic;
            sgkCard.innerHTML = `
                <div style="margin-bottom:8px;"><strong>${m.title}</strong></div>
                <div style="display:flex;gap:8px;flex-wrap:wrap;">
                    <a href="../theory.html?unit=${m.unit}" style="padding:6px 12px;border-radius:8px;background:var(--primary);color:var(--primary-contrast);text-decoration:none;font-size:0.82rem;font-weight:700;">📖 Xem Lý thuyết</a>
                    <a href="../lesson.html?unit=${m.unit}&level=1" style="padding:6px 12px;border-radius:8px;background:var(--accent-soft);color:var(--accent);text-decoration:none;font-size:0.82rem;font-weight:700;">✏️ Luyện tập ngay</a>
                </div>
            `;
        }
    }

    function bindSliders() {
        ['A', 'B', 'C', 'D', 'M', 'N', 'RA', 'RB'].forEach(key => {
            const input = document.getElementById('slider' + key);
            const valSpan = document.getElementById('val' + key);
            if (input && valSpan) {
                input.addEventListener('input', (e) => {
                    const num = Number(e.target.value);
                    valSpan.textContent = num;
                    if (key === 'A') params.a = num;
                    if (key === 'B') params.b = num;
                    if (key === 'C') params.c = num;
                    if (key === 'D') params.d = num;
                    if (key === 'M') params.m = num;
                    if (key === 'N') params.n = num;
                    if (key === 'RA') params.riemannA = num;
                    if (key === 'RB') params.riemannB = num;
                    draw();
                });
            }
        });
    }

    // Initial setup
    resizeCanvas();
    updateControlsUI();
    draw();
})();
