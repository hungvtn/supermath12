/**
 * SuperMath 12 - Interactive 3D Math Lab
 * Pure HTML5 Canvas 3D Engine - 100% Free & Offline
 */

(function () {
    'use strict';

    const canvas = document.getElementById('threeCanvas');
    const ctx = canvas.getContext('2d');
    const wrapper = canvas.parentElement;

    let rotX = -0.45; // pitch
    let rotY = 0.65;  // yaw
    let scale = 55;
    let isDragging = false;
    let lastX = 0, lastY = 0;

    let currentPreset = 'oxyz'; // 'oxyz', 'plane', 'sphere', 'cone', 'cylinder', 'pyramid'

    // Preset params
    const params = {
        planeA: 1,
        planeB: 1,
        planeC: 2,
        planeD: -4,
        sphereR: 2.5,
        coneR: 2,
        coneH: 3.5,
        cylR: 2,
        cylH: 3
    };

    function resize() {
        const rect = wrapper.getBoundingClientRect();
        canvas.width = rect.width;
        canvas.height = rect.height;
        draw();
    }
    window.addEventListener('resize', resize);

    // 3D Math Helpers
    function rotatePoint(p) {
        // Yaw (rotY around Z or Y axis)
        // Standard math coordinate: X forward/right, Y right/depth, Z up
        const cosY = Math.cos(rotY), sinY = Math.sin(rotY);
        const cosX = Math.cos(rotX), sinX = Math.sin(rotX);

        // Rotate around Z (yaw)
        let x1 = p.x * cosY - p.y * sinY;
        let y1 = p.x * sinY + p.y * cosY;
        let z1 = p.z;

        // Rotate around X (pitch)
        let y2 = y1 * cosX - z1 * sinX;
        let z2 = y1 * sinX + z1 * cosX;
        let x2 = x1;

        return { x: x2, y: y2, z: z2 };
    }

    function project(p3) {
        const p = rotatePoint(p3);
        const cx = canvas.width / 2;
        const cy = canvas.height / 2;
        // Isometric / Weak perspective
        const sx = cx + p.x * scale;
        const sy = cy - p.z * scale + p.y * scale * 0.35;
        return { x: sx, y: sy, depth: p.y };
    }

    function drawLine3D(p1, p2, color = '#64748b', width = 1, dashed = false) {
        const s1 = project(p1);
        const s2 = project(p2);

        ctx.save();
        ctx.strokeStyle = color;
        ctx.lineWidth = width;
        if (dashed) ctx.setLineDash([4, 4]);
        ctx.beginPath();
        ctx.moveTo(s1.x, s1.y);
        ctx.lineTo(s2.x, s2.y);
        ctx.stroke();
        ctx.restore();
    }

    function drawAxes() {
        const L = 4.5;
        // Ox (Red)
        drawLine3D({ x: 0, y: 0, z: 0 }, { x: L, y: 0, z: 0 }, '#ef4444', 2.5);
        // Oy (Green)
        drawLine3D({ x: 0, y: 0, z: 0 }, { x: 0, y: L, z: 0 }, '#22c55e', 2.5);
        // Oz (Blue)
        drawLine3D({ x: 0, y: 0, z: 0 }, { x: 0, y: 0, z: L }, '#38bdf8', 2.5);

        // Labels
        ctx.font = 'bold 13px sans-serif';
        const px = project({ x: L + 0.3, y: 0, z: 0 });
        ctx.fillStyle = '#ef4444'; ctx.fillText('x', px.x, px.y);

        const py = project({ x: 0, y: L + 0.3, z: 0 });
        ctx.fillStyle = '#22c55e'; ctx.fillText('y', py.x, py.y);

        const pz = project({ x: 0, y: 0, z: L + 0.3 });
        ctx.fillStyle = '#38bdf8'; ctx.fillText('z', pz.x, pz.y);

        const po = project({ x: 0, y: 0, z: 0 });
        ctx.fillStyle = '#94a3b8'; ctx.fillText('O(0;0;0)', po.x - 20, po.y + 16);

        // Grid on Oxy plane
        for (let i = -4; i <= 4; i++) {
            if (i === 0) continue;
            drawLine3D({ x: i, y: -4, z: 0 }, { x: i, y: 4, z: 0 }, 'rgba(71, 85, 105, 0.35)', 1);
            drawLine3D({ x: -4, y: i, z: 0 }, { x: 4, y: i, z: 0 }, 'rgba(71, 85, 105, 0.35)', 1);
        }
    }

    function drawPresetOxyz() {
        // Draw coordinate unit vectors i, j, k
        drawLine3D({ x: 0, y: 0, z: 0 }, { x: 1, y: 0, z: 0 }, '#f87171', 3.5);
        drawLine3D({ x: 0, y: 0, z: 0 }, { x: 0, y: 1, z: 0 }, '#4ade80', 3.5);
        drawLine3D({ x: 0, y: 0, z: 0 }, { x: 0, y: 0, z: 1 }, '#7dd3fc', 3.5);

        // Arbitrary sample point M(2, 3, 2)
        const M = { x: 2, y: 2.5, z: 2 };
        const Mxy = { x: 2, y: 2.5, z: 0 };
        const Mx = { x: 2, y: 0, z: 0 };
        const My = { x: 0, y: 2.5, z: 0 };
        const Mz = { x: 0, y: 0, z: 2 };

        drawLine3D(M, Mxy, '#f59e0b', 1.5, true);
        drawLine3D(Mxy, Mx, '#f59e0b', 1.5, true);
        drawLine3D(Mxy, My, '#f59e0b', 1.5, true);
        drawLine3D(M, Mz, '#f59e0b', 1.5, true);

        const pM = project(M);
        ctx.beginPath();
        ctx.arc(pM.x, pM.y, 6, 0, Math.PI * 2);
        ctx.fillStyle = '#f59e0b';
        ctx.fill();
        ctx.font = 'bold 12px sans-serif';
        ctx.fillText('M(2; 2.5; 2)', pM.x + 8, pM.y - 4);
    }

    function drawPresetPlane() {
        // Plane (alpha): Ax + By + Cz + D = 0
        const A = params.planeA, B = params.planeB, C = params.planeC, D = params.planeD;

        // Draw normal vector n = (A, B, C)
        const nVec = { x: A, y: B, z: C };
        drawLine3D({ x: 0, y: 0, z: 0 }, nVec, '#f43f5e', 3);
        const pn = project(nVec);
        ctx.fillStyle = '#f43f5e';
        ctx.font = 'bold 12px sans-serif';
        ctx.fillText(`n = (${A}; ${B}; ${C})`, pn.x + 8, pn.y - 4);

        // Polygon vertices on plane
        const corners = [
            { x: -3, y: -3 },
            { x: 3, y: -3 },
            { x: 3, y: 3 },
            { x: -3, y: 3 }
        ].map(c => {
            const z = C !== 0 ? (-D - A * c.x - B * c.y) / C : 0;
            return { x: c.x, y: c.y, z: z };
        });

        // Fill semi-transparent polygon
        ctx.save();
        ctx.beginPath();
        corners.forEach((p, i) => {
            const sp = project(p);
            if (i === 0) ctx.moveTo(sp.x, sp.y);
            else ctx.lineTo(sp.x, sp.y);
        });
        ctx.closePath();
        ctx.fillStyle = 'rgba(56, 189, 248, 0.25)';
        ctx.fill();
        ctx.strokeStyle = '#38bdf8';
        ctx.lineWidth = 2;
        ctx.stroke();
        ctx.restore();
    }

    function drawPresetSphere() {
        const R = params.sphereR;
        const steps = 24;

        // Draw parallels (latitude)
        for (let phi = -Math.PI / 2 + 0.3; phi < Math.PI / 2; phi += 0.5) {
            const rLat = R * Math.cos(phi);
            const zLat = R * Math.sin(phi);
            ctx.beginPath();
            for (let theta = 0; theta <= Math.PI * 2; theta += (Math.PI * 2) / steps) {
                const sp = project({ x: rLat * Math.cos(theta), y: rLat * Math.sin(theta), z: zLat });
                if (theta === 0) ctx.moveTo(sp.x, sp.y);
                else ctx.lineTo(sp.x, sp.y);
            }
            ctx.strokeStyle = 'rgba(56, 189, 248, 0.4)';
            ctx.stroke();
        }

        // Draw meridians (longitude)
        for (let theta = 0; theta < Math.PI; theta += Math.PI / 4) {
            ctx.beginPath();
            for (let phi = 0; phi <= Math.PI * 2; phi += (Math.PI * 2) / steps) {
                const sp = project({ x: R * Math.sin(phi) * Math.cos(theta), y: R * Math.sin(phi) * Math.sin(theta), z: R * Math.cos(phi) });
                if (phi === 0) ctx.moveTo(sp.x, sp.y);
                else ctx.lineTo(sp.x, sp.y);
            }
            ctx.strokeStyle = 'rgba(56, 189, 248, 0.4)';
            ctx.stroke();
        }
    }

    function drawPresetCone() {
        const R = params.coneR;
        const H = params.coneH;
        const S = { x: 0, y: 0, z: H };
        const O = { x: 0, y: 0, z: 0 };
        const steps = 28;

        // Base circle
        ctx.beginPath();
        for (let t = 0; t <= Math.PI * 2; t += (Math.PI * 2) / steps) {
            const sp = project({ x: R * Math.cos(t), y: R * Math.sin(t), z: 0 });
            if (t === 0) ctx.moveTo(sp.x, sp.y);
            else ctx.lineTo(sp.x, sp.y);
        }
        ctx.strokeStyle = '#38bdf8';
        ctx.lineWidth = 2;
        ctx.stroke();

        // Generators (đường sinh)
        for (let t = 0; t < Math.PI * 2; t += Math.PI / 3) {
            drawLine3D(S, { x: R * Math.cos(t), y: R * Math.sin(t), z: 0 }, 'rgba(56, 189, 248, 0.7)', 1.5);
        }

        // Height SO
        drawLine3D(S, O, '#ef4444', 2, true);

        const pS = project(S);
        ctx.fillStyle = '#38bdf8';
        ctx.font = 'bold 12px sans-serif';
        ctx.fillText('Đỉnh S', pS.x - 14, pS.y - 8);
    }

    function drawPresetCylinder() {
        const R = params.cylR;
        const H = params.cylH;
        const steps = 28;

        // Bottom base (z = 0)
        ctx.beginPath();
        for (let t = 0; t <= Math.PI * 2; t += (Math.PI * 2) / steps) {
            const sp = project({ x: R * Math.cos(t), y: R * Math.sin(t), z: 0 });
            if (t === 0) ctx.moveTo(sp.x, sp.y);
            else ctx.lineTo(sp.x, sp.y);
        }
        ctx.strokeStyle = '#38bdf8';
        ctx.lineWidth = 1.5;
        ctx.stroke();

        // Top base (z = H)
        ctx.beginPath();
        for (let t = 0; t <= Math.PI * 2; t += (Math.PI * 2) / steps) {
            const sp = project({ x: R * Math.cos(t), y: R * Math.sin(t), z: H });
            if (t === 0) ctx.moveTo(sp.x, sp.y);
            else ctx.lineTo(sp.x, sp.y);
        }
        ctx.strokeStyle = '#38bdf8';
        ctx.lineWidth = 2;
        ctx.stroke();

        // Side lines
        for (let t = 0; t < Math.PI * 2; t += Math.PI / 3) {
            const b = { x: R * Math.cos(t), y: R * Math.sin(t), z: 0 };
            const top = { x: R * Math.cos(t), y: R * Math.sin(t), z: H };
            drawLine3D(b, top, 'rgba(56, 189, 248, 0.7)', 1.5);
        }

        // Axis OO'
        drawLine3D({ x: 0, y: 0, z: 0 }, { x: 0, y: 0, z: H }, '#ef4444', 2, true);
    }

    function drawPresetPyramid() {
        const a = 2.5;
        const H = 3.5;
        const S = { x: 0, y: 0, z: H };
        const A = { x: -a, y: -a, z: 0 };
        const B = { x: a, y: -a, z: 0 };
        const C = { x: a, y: a, z: 0 };
        const D = { x: -a, y: a, z: 0 };
        const O = { x: 0, y: 0, z: 0 };

        // Base
        drawLine3D(A, B, '#38bdf8', 2);
        drawLine3D(B, C, '#38bdf8', 2);
        drawLine3D(C, D, '#38bdf8', 2, true);
        drawLine3D(D, A, '#38bdf8', 2, true);

        // Lateral edges
        drawLine3D(S, A, '#38bdf8', 2);
        drawLine3D(S, B, '#38bdf8', 2);
        drawLine3D(S, C, '#38bdf8', 2);
        drawLine3D(S, D, '#38bdf8', 2, true);

        // Height SO
        drawLine3D(S, O, '#ef4444', 2, true);

        const pS = project(S);
        ctx.fillStyle = '#38bdf8';
        ctx.font = 'bold 12px sans-serif';
        ctx.fillText('S', pS.x - 6, pS.y - 6);
    }

    function draw() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        drawAxes();

        if (currentPreset === 'oxyz') drawPresetOxyz();
        else if (currentPreset === 'plane') drawPresetPlane();
        else if (currentPreset === 'sphere') drawPresetSphere();
        else if (currentPreset === 'cone') drawPresetCone();
        else if (currentPreset === 'cylinder') drawPresetCylinder();
        else if (currentPreset === 'pyramid') drawPresetPyramid();
    }

    // Mouse & Touch Controls
    canvas.addEventListener('mousedown', (e) => {
        isDragging = true;
        lastX = e.clientX;
        lastY = e.clientY;
    });

    window.addEventListener('mouseup', () => { isDragging = false; });

    canvas.addEventListener('mousemove', (e) => {
        if (isDragging) {
            const dx = e.clientX - lastX;
            const dy = e.clientY - lastY;
            rotY += dx * 0.01;
            rotX += dy * 0.01;
            // Clamp pitch
            rotX = Math.max(-Math.PI / 2 + 0.05, Math.min(Math.PI / 2 - 0.05, rotX));
            lastX = e.clientX;
            lastY = e.clientY;
            draw();
        }
    });

    canvas.addEventListener('wheel', (e) => {
        e.preventDefault();
        const factor = e.deltaY < 0 ? 1.15 : 0.85;
        scale = Math.max(20, Math.min(180, scale * factor));
        draw();
    }, { passive: false });

    // Toolbar
    document.getElementById('zoomInBtn')?.addEventListener('click', () => { scale = Math.min(180, scale * 1.25); draw(); });
    document.getElementById('zoomOutBtn')?.addEventListener('click', () => { scale = Math.max(20, scale * 0.8); draw(); });
    document.getElementById('resetBtn')?.addEventListener('click', () => {
        rotX = -0.45;
        rotY = 0.65;
        scale = 55;
        draw();
    });

    // Preset switching
    document.querySelectorAll('.preset-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('.preset-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            currentPreset = btn.dataset.preset;
            updateInfoUI();
            draw();
        });
    });

    function updateInfoUI() {
        const infoEl = document.getElementById('infoContent');
        const slidersEl = document.getElementById('slidersContainer');
        if (!infoEl || !slidersEl) return;

        if (currentPreset === 'oxyz') {
            infoEl.innerHTML = `
                <div><strong>Hệ trục Oxyz:</strong> Gồm 3 trục vuông góc từng đôi một Ox, Oy, Oz tại gốc O.</div>
                <div><strong>Vectơ đơn vị:</strong> i = (1;0;0), j = (0;1;0), k = (0;0;1).</div>
                <div><strong>Điểm minh họa:</strong> M(2; 2.5; 2). Dùng chuột kéo để xoay 360 độ góc nhìn!</div>
            `;
            slidersEl.innerHTML = '<div style="color:#94a3b8;font-size:0.85rem;">Không có tham số cần chỉnh. Dùng chuột kéo xoay trực tiếp!</div>';
        } else if (currentPreset === 'plane') {
            infoEl.innerHTML = `
                <div><strong>Mặt phẳng (α):</strong> ${params.planeA}x + ${params.planeB}y + ${params.planeC}z + (${params.planeD}) = 0</div>
                <div><strong>Vectơ pháp tuyến:</strong> n = (${params.planeA}; ${params.planeB}; ${params.planeC})</div>
                <div>Vectơ n luôn vuông góc với mọi vectơ chỉ phương nằm trong mặt phẳng (α).</div>
            `;
            slidersEl.innerHTML = `
                <div class="slider-item">
                    <div class="slider-label"><span>Hệ số A:</span><span class="slider-val" id="valA">${params.planeA}</span></div>
                    <input type="range" id="sliderA" min="-3" max="3" step="1" value="${params.planeA}">
                </div>
                <div class="slider-item">
                    <div class="slider-label"><span>Hệ số B:</span><span class="slider-val" id="valB">${params.planeB}</span></div>
                    <input type="range" id="sliderB" min="-3" max="3" step="1" value="${params.planeB}">
                </div>
                <div class="slider-item">
                    <div class="slider-label"><span>Hệ số C:</span><span class="slider-val" id="valC">${params.planeC}</span></div>
                    <input type="range" id="sliderC" min="1" max="4" step="1" value="${params.planeC}">
                </div>
            `;
            bindPlaneSliders();
        } else if (currentPreset === 'sphere') {
            infoEl.innerHTML = `
                <div><strong>Mặt cầu (S):</strong> x² + y² + z² = R²</div>
                <div><strong>Tâm:</strong> Gốc O(0; 0; 0)</div>
                <div><strong>Bán kính:</strong> R = ${params.sphereR}</div>
                <div><strong>Diện tích mặt cầu:</strong> S = 4πR² = ${(4 * Math.PI * Math.pow(params.sphereR, 2)).toFixed(2)}</div>
                <div><strong>Thể tích khối cầu:</strong> V = (4/3)πR³ = ${((4 / 3) * Math.PI * Math.pow(params.sphereR, 3)).toFixed(2)}</div>
            `;
            slidersEl.innerHTML = `
                <div class="slider-item">
                    <div class="slider-label"><span>Bán kính R:</span><span class="slider-val" id="valR">${params.sphereR}</span></div>
                    <input type="range" id="sliderR" min="1" max="4" step="0.5" value="${params.sphereR}">
                </div>
            `;
            document.getElementById('sliderR')?.addEventListener('input', (e) => {
                params.sphereR = Number(e.target.value);
                document.getElementById('valR').textContent = params.sphereR;
                updateInfoUI();
                draw();
            });
        } else if (currentPreset === 'cone') {
            const l = Math.sqrt(params.coneR * params.coneR + params.coneH * params.coneH);
            infoEl.innerHTML = `
                <div><strong>Khối nón:</strong> Bán kính đáy R = ${params.coneR}, Chiều cao h = ${params.coneH}</div>
                <div><strong>Độ dài đường sinh:</strong> l = √(R² + h²) = ${l.toFixed(2)}</div>
                <div><strong>Diện tích xung quanh:</strong> Sxq = πRl = ${(Math.PI * params.coneR * l).toFixed(2)}</div>
                <div><strong>Thể tích:</strong> V = (1/3)πR²h = ${((1 / 3) * Math.PI * Math.pow(params.coneR, 2) * params.coneH).toFixed(2)}</div>
            `;
            slidersEl.innerHTML = '<div style="color:#94a3b8;font-size:0.85rem;">Dùng chuột xoay 360 độ để quan sát trục và đường sinh.</div>';
        } else if (currentPreset === 'cylinder') {
            infoEl.innerHTML = `
                <div><strong>Khối trụ:</strong> Bán kính đáy R = ${params.cylR}, Chiều cao h = ${params.cylH}</div>
                <div><strong>Diện tích xung quanh:</strong> Sxq = 2πRh = ${(2 * Math.PI * params.cylR * params.cylH).toFixed(2)}</div>
                <div><strong>Thể tích:</strong> V = πR²h = ${(Math.PI * Math.pow(params.cylR, 2) * params.cylH).toFixed(2)}</div>
            `;
            slidersEl.innerHTML = '<div style="color:#94a3b8;font-size:0.85rem;">Xoay chuột để thấy thiết diện song song với trục.</div>';
        } else if (currentPreset === 'pyramid') {
            infoEl.innerHTML = `
                <div><strong>Khối chóp tứ giác đều S.ABCD:</strong></div>
                <div>Đáy ABCD là hình vuông tâm O, cạnh 2a = 5.</div>
                <div>Đường cao SO vuông góc với mặt phẳng đáy (ABCD).</div>
                <div>Mọi cạnh bên SA = SB = SC = SD đều bằng nhau.</div>
            `;
            slidersEl.innerHTML = '<div style="color:#94a3b8;font-size:0.85rem;">Nét đứt biểu diễn các đường bị khuất trong không gian.</div>';
        }

        const sgkCard = document.getElementById('sgkLinkCard');
        if (sgkCard) {
            const SGK_MAP = {
                oxyz: { unit: 8, title: 'Bài 7. Hệ trục tọa độ trong không gian' },
                plane: { unit: 18, title: 'Bài 14. Phương trình mặt phẳng' },
                sphere: { unit: 21, title: 'Bài 17. Phương trình mặt cầu' },
                cone: { unit: 16, title: 'Bài 13. Ứng dụng hình học tích phân' },
                cylinder: { unit: 16, title: 'Bài 13. Ứng dụng hình học tích phân' },
                pyramid: { unit: 7, title: 'Bài 6. Vectơ trong không gian' }
            };
            const m = SGK_MAP[currentPreset] || SGK_MAP.oxyz;
            sgkCard.innerHTML = `
                <div style="margin-bottom:8px;"><strong>${m.title}</strong></div>
                <div style="display:flex;gap:8px;flex-wrap:wrap;">
                    <a href="../theory.html?unit=${m.unit}" style="padding:6px 12px;border-radius:8px;background:var(--primary);color:var(--primary-contrast);text-decoration:none;font-size:0.82rem;font-weight:700;">📖 Xem Lý thuyết</a>
                    <a href="../lesson.html?unit=${m.unit}&level=1" style="padding:6px 12px;border-radius:8px;background:var(--accent-soft);color:var(--accent);text-decoration:none;font-size:0.82rem;font-weight:700;">✏️ Làm bài tập</a>
                </div>
            `;
        }
    }

    function bindPlaneSliders() {
        ['A', 'B', 'C'].forEach(k => {
            const s = document.getElementById('slider' + k);
            const v = document.getElementById('val' + k);
            if (s && v) {
                s.addEventListener('input', (e) => {
                    const n = Number(e.target.value);
                    v.textContent = n;
                    if (k === 'A') params.planeA = n;
                    if (k === 'B') params.planeB = n;
                    if (k === 'C') params.planeC = n;
                    updateInfoUI();
                    draw();
                });
            }
        });
    }

    // Init
    resize();
    updateInfoUI();
    draw();
})();
