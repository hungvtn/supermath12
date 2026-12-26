// SuperMath12 Geometry & Graph Auto-Drawer Engine (2-Phase SVG for Grade 12 Math)
import { formatMathText } from '../../scripts/math-formatter.js';

const NS = 'http://www.w3.org/2000/svg';
const W = 380;
const H = 240;

function el(tag, attrs = {}, text = '') {
    const node = document.createElementNS(NS, tag);
    for (const [k, v] of Object.entries(attrs)) node.setAttribute(k, v);
    if (text) node.textContent = text;
    return node;
}

function createSvg() {
    const svg = el('svg', { viewBox: `0 0 ${W} ${H}`, role: 'img', 'aria-label': 'Hình minh họa Toán 12' });
    const defs = el('defs');
    const pattern = el('pattern', { id: 'geoGrid12', width: 20, height: 20, patternUnits: 'userSpaceOnUse' });
    pattern.appendChild(el('path', {
        d: 'M 20 0 L 0 0 0 20', fill: 'none', stroke: 'var(--geo-grid)', 'stroke-width': '1'
    }));
    defs.appendChild(pattern);
    svg.appendChild(defs);
    svg.appendChild(el('rect', { width: W, height: H, fill: 'url(#geoGrid12)', rx: 8 }));
    return svg;
}

function drawLine(svg, p1, p2, opts = {}) {
    const { color = 'var(--geo-stroke)', width = 2, dashed = false } = opts;
    const attrs = {
        x1: p1.x.toFixed(1), y1: p1.y.toFixed(1),
        x2: p2.x.toFixed(1), y2: p2.y.toFixed(1),
        stroke: color, 'stroke-width': width, 'stroke-linecap': 'round'
    };
    if (dashed) attrs['stroke-dasharray'] = '6 4';
    svg.appendChild(el('line', attrs));
}

function drawArrow(svg, p1, p2, color = 'var(--geo-stroke)', width = 2) {
    drawLine(svg, p1, p2, { color, width });
    const angle = Math.atan2(p2.y - p1.y, p2.x - p1.x);
    const sz = 7;
    const a1 = angle + Math.PI * 0.82;
    const a2 = angle - Math.PI * 0.82;
    svg.appendChild(el('polygon', {
        points: `${p2.x},${p2.y} ${(p2.x + sz * Math.cos(a1)).toFixed(1)},${(p2.y + sz * Math.sin(a1)).toFixed(1)} ${(p2.x + sz * Math.cos(a2)).toFixed(1)},${(p2.y + sz * Math.sin(a2)).toFixed(1)}`,
        fill: color
    }));
}

function drawPoint(svg, p, name = '', offset = { x: 0, y: -11 }, color = 'var(--geo-stroke)') {
    svg.appendChild(el('circle', { cx: p.x.toFixed(1), cy: p.y.toFixed(1), r: 3.6, fill: color }));
    if (name) drawLabel(svg, { x: p.x + offset.x, y: p.y + offset.y }, name, { bold: true, size: 12.5, color });
}

function drawLabel(svg, p, text, opts = {}) {
    const { size = 11.5, bold = false, color = 'var(--geo-text)', anchor = 'middle' } = opts;
    const raw = String(text || '');
    const vecMatch = raw.match(/^([A-Za-z]{1,2})\u20D7(.*)$/);
    if (vecMatch) {
        const [, sym, rest] = vecMatch;
        const cleanText = `${sym}${rest}`;
        svg.appendChild(el('text', {
            x: p.x.toFixed(1), y: p.y.toFixed(1),
            fill: color, 'font-size': size,
            'font-weight': bold ? '700' : '600',
            'text-anchor': anchor, 'dominant-baseline': 'middle',
            'font-family': 'var(--font-sans)'
        }, cleanText));
        const approxW = cleanText.length * size * 0.44;
        const leftX = anchor === 'middle' ? p.x - approxW / 2 + 2 : p.x;
        const symW = sym.length * size * 0.56 + 2;
        const ay = p.y - size * 0.66;
        svg.appendChild(el('path', {
            d: `M ${leftX.toFixed(1)} ${ay.toFixed(1)} L ${(leftX + symW).toFixed(1)} ${ay.toFixed(1)} M ${(leftX + symW - 2.6).toFixed(1)} ${(ay - 2).toFixed(1)} L ${(leftX + symW).toFixed(1)} ${ay.toFixed(1)} L ${(leftX + symW - 2.6).toFixed(1)} ${(ay + 2).toFixed(1)}`,
            fill: 'none', stroke: color, 'stroke-width': 1.3, 'stroke-linecap': 'round', 'stroke-linejoin': 'round'
        }));
        return;
    }
    svg.appendChild(el('text', {
        x: p.x.toFixed(1), y: p.y.toFixed(1),
        fill: color, 'font-size': size,
        'font-weight': bold ? '700' : '600',
        'text-anchor': anchor, 'dominant-baseline': 'middle',
        'font-family': 'var(--font-sans)'
    }, raw));
}

function drawAxes2D(svg) {
    const ox = W / 2, oy = H / 2 + 10;
    drawArrow(svg, { x: 30, y: oy }, { x: W - 25, y: oy }, 'var(--geo-stroke)', 1.5);
    drawArrow(svg, { x: ox, y: H - 18 }, { x: ox, y: 18 }, 'var(--geo-stroke)', 1.5);
    drawLabel(svg, { x: W - 20, y: oy + 12 }, 'x', { bold: true });
    drawLabel(svg, { x: ox + 12, y: 20 }, 'y', { bold: true });
    drawLabel(svg, { x: ox - 10, y: oy + 12 }, 'O', { size: 11 });
    return { ox, oy };
}

function cleanText(html) {
    const tmp = document.createElement('div');
    tmp.innerHTML = html || '';
    return tmp.textContent.replace(/\s+/g, ' ').trim();
}

function detectAndRender(q, ex, isSolution) {
    if (/xác suất có điều kiện|bayes|toàn phần|P\([A-Z]\|[A-Z]\)/i.test(q)) {
        return renderBayesTree(q, ex, isSolution);
    }
    if (/diện tích hình phẳng|thể tích.*tròn xoay|tích phân/i.test(q)) {
        return renderIntegralArea(q, ex, isSolution);
    }
    if (/mặt cầu/i.test(q)) {
        return renderSphereOxyz(q, ex, isSolution);
    }
    if (/mặt phẳng/i.test(q)) {
        return renderPlaneOxyz(q, ex, isSolution);
    }
    if (/Oxyz|vectơ|đường thẳng.*không gian|tọa độ trong không gian|góc giữa/i.test(q)) {
        return renderOxyzVector(q, ex, isSolution);
    }
    if (/tiệm cận/i.test(q)) {
        return renderAsymptoteGraph(q, ex, isSolution);
    }
    if (/đồ thị|cực đại|cực tiểu|cực trị|đơn điệu|đồng biến|nghịch biến|giá trị lớn nhất|giá trị nhỏ nhất|hàm số/i.test(q)) {
        return renderCubicGraph(q, ex, isSolution);
    }
    return null;
}

// 1. Cubic Function Graph & Extrema
function renderCubicGraph(q, ex, isSolution) {
    const svg = createSvg();
    const { ox, oy } = drawAxes2D(svg);
    const pts = [];
    for (let dx = -95; dx <= 95; dx += 4) {
        const t = dx / 36;
        const yVal = (t * t * t - 3 * t) * 26;
        pts.push(`${(ox + dx).toFixed(1)},${(oy - yVal).toFixed(1)}`);
    }
    svg.appendChild(el('polyline', {
        points: pts.join(' '), fill: 'none', stroke: 'var(--geo-accent)', 'stroke-width': 2.6
    }));

    if (isSolution) {
        const Pmax = { x: ox - 36, y: oy - 52 };
        const Pmin = { x: ox + 36, y: oy + 52 };
        drawLine(svg, Pmax, { x: Pmax.x, y: oy }, { color: 'var(--geo-solution)', dashed: true, width: 1.8 });
        drawLine(svg, Pmax, { x: ox, y: Pmax.y }, { color: 'var(--geo-solution)', dashed: true, width: 1.8 });
        drawLine(svg, Pmin, { x: Pmin.x, y: oy }, { color: 'var(--geo-solution)', dashed: true, width: 1.8 });
        drawLine(svg, Pmin, { x: ox, y: Pmin.y }, { color: 'var(--geo-solution)', dashed: true, width: 1.8 });
        drawPoint(svg, Pmax, 'CĐ', { x: 0, y: -12 }, 'var(--geo-solution)');
        drawPoint(svg, Pmin, 'CT', { x: 0, y: 14 }, 'var(--geo-solution)');
    }
    return { svg, title: 'Đồ thị & Cực trị hàm số', hasAddedLines: isSolution };
}

// 2. Rational Function & Asymptotes
function renderAsymptoteGraph(q, ex, isSolution) {
    const svg = createSvg();
    const { ox, oy } = drawAxes2D(svg);
    const vx = ox + 28, hy = oy - 24;

    if (isSolution) {
        drawLine(svg, { x: vx, y: 20 }, { x: vx, y: H - 20 }, { color: 'var(--geo-solution)', dashed: true, width: 2 });
        drawLine(svg, { x: 30, y: hy }, { x: W - 30, y: hy }, { color: 'var(--geo-solution)', dashed: true, width: 2 });
        drawLabel(svg, { x: vx + 22, y: 30 }, 'TCĐ', { color: 'var(--geo-solution)', bold: true, size: 11 });
        drawLabel(svg, { x: W - 46, y: hy - 12 }, 'TCN', { color: 'var(--geo-solution)', bold: true, size: 11 });
    }

    const leftPts = [], rightPts = [];
    for (let dx = -120; dx <= -10; dx += 4) {
        const y = hy - 900 / dx;
        if (y > 20 && y < H - 20) leftPts.push(`${(vx + dx).toFixed(1)},${y.toFixed(1)}`);
    }
    for (let dx = 10; dx <= 120; dx += 4) {
        const y = hy - 900 / dx;
        if (y > 20 && y < H - 20) rightPts.push(`${(vx + dx).toFixed(1)},${y.toFixed(1)}`);
    }
    svg.appendChild(el('polyline', { points: leftPts.join(' '), fill: 'none', stroke: 'var(--geo-accent)', 'stroke-width': 2.5 }));
    svg.appendChild(el('polyline', { points: rightPts.join(' '), fill: 'none', stroke: 'var(--geo-accent)', 'stroke-width': 2.5 }));
    return { svg, title: 'Đồ thị & Đường tiệm cận', hasAddedLines: isSolution };
}

// 3. Integral Area
function renderIntegralArea(q, ex, isSolution) {
    const svg = createSvg();
    const { ox, oy } = drawAxes2D(svg);
    const aX = ox - 20, bX = ox + 85;
    const f = (x) => {
        const t = (x - ox) / 45;
        return oy - (40 + 25 * Math.sin(t * 1.6) + 12 * t);
    };

    const areaPts = [`${aX},${oy}`];
    for (let x = aX; x <= bX; x += 5) areaPts.push(`${x},${f(x).toFixed(1)}`);
    areaPts.push(`${bX},${oy}`);

    if (isSolution) {
        svg.appendChild(el('polygon', {
            points: areaPts.join(' '), fill: 'var(--geo-solution-fill)', stroke: 'var(--geo-solution)', 'stroke-width': 1.5
        }));
    }

    const curvePts = [];
    for (let x = 45; x <= W - 45; x += 5) curvePts.push(`${x},${f(x).toFixed(1)}`);
    svg.appendChild(el('polyline', { points: curvePts.join(' '), fill: 'none', stroke: 'var(--geo-accent)', 'stroke-width': 2.5 }));

    drawLine(svg, { x: aX, y: oy }, { x: aX, y: f(aX) }, { color: 'var(--geo-stroke)', dashed: true, width: 1.6 });
    drawLine(svg, { x: bX, y: oy }, { x: bX, y: f(bX) }, { color: 'var(--geo-stroke)', dashed: true, width: 1.6 });
    drawLabel(svg, { x: aX, y: oy + 14 }, 'a', { bold: true });
    drawLabel(svg, { x: bX, y: oy + 14 }, 'b', { bold: true });
    return { svg, title: 'Ứng dụng Tích phân', hasAddedLines: isSolution };
}

// 4. Oxyz & Vectors
function renderOxyzVector(q, ex, isSolution) {
    const svg = createSvg();
    const O = { x: 165, y: 145 };
    drawArrow(svg, O, { x: 85, y: 205 }, 'var(--geo-stroke)', 1.8);
    drawArrow(svg, O, { x: 315, y: 145 }, 'var(--geo-stroke)', 1.8);
    drawArrow(svg, O, { x: 165, y: 30 }, 'var(--geo-stroke)', 1.8);
    drawLabel(svg, { x: 75, y: 212 }, 'x', { bold: true });
    drawLabel(svg, { x: 326, y: 145 }, 'y', { bold: true });
    drawLabel(svg, { x: 165, y: 18 }, 'z', { bold: true });
    drawLabel(svg, { x: O.x - 12, y: O.y - 8 }, 'O', { bold: true });

    const P = { x: 255, y: 78 };
    drawArrow(svg, O, P, 'var(--geo-accent)', 2.4);
    drawPoint(svg, P, 'M', { x: 12, y: -6 }, 'var(--geo-accent)');

    if (isSolution) {
        const Pxy = { x: 255, y: 168 };
        drawLine(svg, P, Pxy, { color: 'var(--geo-solution)', dashed: true, width: 1.8 });
        drawLine(svg, O, Pxy, { color: 'var(--geo-solution)', dashed: true, width: 1.8 });
        drawPoint(svg, Pxy, "M'", { x: 12, y: 8 }, 'var(--geo-solution)');
    }
    return { svg, title: 'Hệ trục tọa độ Oxyz', hasAddedLines: isSolution };
}

// 5. Plane (P) & Normal Vector in Oxyz
function renderPlaneOxyz(q, ex, isSolution) {
    const svg = createSvg();
    const pts = [{ x: 85, y: 165 }, { x: 265, y: 165 }, { x: 305, y: 110 }, { x: 125, y: 110 }];
    svg.appendChild(el('polygon', {
        points: pts.map(p => `${p.x},${p.y}`).join(' '),
        fill: 'var(--geo-fill)', stroke: 'var(--geo-stroke)', 'stroke-width': 2
    }));
    drawLabel(svg, { x: 108, y: 152 }, '(P)', { bold: true });

    const Hpt = { x: 195, y: 138 };
    drawPoint(svg, Hpt, 'H', { x: -12, y: 12 });

    if (isSolution) {
        const N = { x: 195, y: 55 };
        drawArrow(svg, Hpt, N, 'var(--geo-solution)', 2.5);
        drawLabel(svg, { x: 212, y: 65 }, 'n⃗', { color: 'var(--geo-solution)', bold: true, size: 14 });
    }
    return { svg, title: 'Mặt phẳng & Vectơ pháp tuyến', hasAddedLines: isSolution };
}

// 6. Sphere in Oxyz
function renderSphereOxyz(q, ex, isSolution) {
    const svg = createSvg();
    const cx = W / 2, cy = H / 2, r = 76;
    svg.appendChild(el('circle', { cx, cy, r, fill: 'var(--geo-fill)', stroke: 'var(--geo-stroke)', 'stroke-width': 2.2 }));
    svg.appendChild(el('path', { d: `M ${cx - r} ${cy} A ${r} 22 0 0 0 ${cx + r} ${cy}`, fill: 'none', stroke: 'var(--geo-stroke)', 'stroke-width': 1.8 }));
    svg.appendChild(el('path', { d: `M ${cx - r} ${cy} A ${r} 22 0 0 1 ${cx + r} ${cy}`, fill: 'none', stroke: 'var(--geo-stroke)', 'stroke-width': 1.6, 'stroke-dasharray': '5 4' }));

    if (isSolution) {
        drawLine(svg, { x: cx, y: cy }, { x: cx + r * 0.78, y: cy - r * 0.52 }, { color: 'var(--geo-solution)', dashed: true, width: 2.4 });
        drawLabel(svg, { x: cx + 32, y: cy - 30 }, 'R', { color: 'var(--geo-solution)', bold: true, size: 13 });
    }
    drawPoint(svg, { x: cx, y: cy }, 'I', { x: -12, y: 10 });
    return { svg, title: 'Mặt cầu (S) trong Oxyz', hasAddedLines: isSolution };
}

// 7. Conditional Probability / Bayes Tree
function renderBayesTree(q, ex, isSolution) {
    const svg = createSvg();
    const S = { x: 42, y: H / 2 };
    const A = { x: 165, y: 68 }, Ab = { x: 165, y: 172 };
    const B1 = { x: 315, y: 38 }, B1b = { x: 315, y: 98 };
    const B2 = { x: 315, y: 142 }, B2b = { x: 315, y: 202 };

    drawLine(svg, S, A, isSolution ? { color: 'var(--geo-solution)', width: 2.6 } : {});
    drawLine(svg, S, Ab);
    drawLine(svg, A, B1, isSolution ? { color: 'var(--geo-solution)', width: 2.6 } : {});
    drawLine(svg, A, B1b);
    drawLine(svg, Ab, B2, isSolution ? { color: 'var(--geo-solution)', dashed: true, width: 2 } : {});
    drawLine(svg, Ab, B2b);

    drawPoint(svg, S, 'Ω', { x: -14, y: 0 });
    drawPoint(svg, A, 'A', { x: 0, y: -14 }, isSolution ? 'var(--geo-solution)' : 'var(--geo-accent)');
    drawPoint(svg, Ab, 'Ā', { x: 0, y: 14 });
    drawPoint(svg, B1, 'B', { x: 14, y: 0 }, isSolution ? 'var(--geo-solution)' : 'var(--geo-accent)');
    drawPoint(svg, B1b, 'B̄', { x: 14, y: 0 });
    drawPoint(svg, B2, 'B', { x: 14, y: 0 });
    drawPoint(svg, B2b, 'B̄', { x: 14, y: 0 });

    drawLabel(svg, { x: 96, y: 80 }, 'P(A)', { size: 10.5, color: 'var(--geo-accent)' });
    drawLabel(svg, { x: 96, y: 162 }, 'P(Ā)', { size: 10.5 });
    drawLabel(svg, { x: 242, y: 42 }, 'P(B|A)', { size: 10.5, color: isSolution ? 'var(--geo-solution)' : 'var(--geo-accent)' });
    drawLabel(svg, { x: 242, y: 146 }, 'P(B|Ā)', { size: 10.5 });

    return { svg, title: 'Sơ đồ cây Xác suất & Bayes', hasAddedLines: isSolution };
}

// 8. Oblique Asymptote Graph (Hàm phân thức bậc 2 / bậc 1)
function renderObliqueAsymptote() {
    const svg = createSvg();
    const { ox, oy } = drawAxes2D(svg);
    const vx = ox + 18;
    // Tiệm cận đứng x = vx và tiệm cận xiên y = 0.5(x - ox) + oy - 12
    drawLine(svg, { x: vx, y: 20 }, { x: vx, y: H - 20 }, { color: 'var(--geo-solution)', dashed: true, width: 2 });
    drawLine(svg, { x: 40, y: oy + 65 }, { x: W - 40, y: oy - 75 }, { color: 'var(--geo-solution)', dashed: true, width: 2 });
    drawLabel(svg, { x: vx + 22, y: 30 }, 'TCĐ', { color: 'var(--geo-solution)', bold: true, size: 11 });
    drawLabel(svg, { x: W - 56, y: oy - 82 }, 'TCX: y=ax+b', { color: 'var(--geo-solution)', bold: true, size: 10.5 });

    const leftPts = [], rightPts = [];
    for (let dx = -125; dx <= -12; dx += 4) {
        const x = vx + dx;
        const asymY = oy - 0.5 * (x - ox) - 12;
        const y = asymY - 650 / dx;
        if (y > 18 && y < H - 18) leftPts.push(`${x.toFixed(1)},${y.toFixed(1)}`);
    }
    for (let dx = 12; dx <= 125; dx += 4) {
        const x = vx + dx;
        const asymY = oy - 0.5 * (x - ox) - 12;
        const y = asymY - 650 / dx;
        if (y > 18 && y < H - 18) rightPts.push(`${x.toFixed(1)},${y.toFixed(1)}`);
    }
    svg.appendChild(el('polyline', { points: leftPts.join(' '), fill: 'none', stroke: 'var(--geo-accent)', 'stroke-width': 2.5 }));
    svg.appendChild(el('polyline', { points: rightPts.join(' '), fill: 'none', stroke: 'var(--geo-accent)', 'stroke-width': 2.5 }));
    return { svg, title: 'Đồ thị & Tiệm cận xiên', hasAddedLines: true };
}

// 9. Solid of Revolution (Thể tích khối tròn xoay quanh Ox)
function renderIntegralVolume() {
    const svg = createSvg();
    const { ox, oy } = drawAxes2D(svg);
    const aX = ox - 45, bX = ox + 85;
    const f = (x) => 22 + ((x - aX) / (bX - aX)) * 34;

    const topPts = [], botPts = [];
    for (let x = aX; x <= bX; x += 6) {
        const r = f(x);
        topPts.push(`${x},${(oy - r).toFixed(1)}`);
        botPts.unshift(`${x},${(oy + r).toFixed(1)}`);
    }
    svg.appendChild(el('polygon', {
        points: [...topPts, ...botPts].join(' '),
        fill: 'var(--geo-fill)', stroke: 'var(--geo-accent)', 'stroke-width': 2
    }));
    const rA = f(aX), rB = f(bX);
    svg.appendChild(el('ellipse', { cx: aX, cy: oy, rx: 10, ry: rA, fill: 'var(--geo-solution-fill)', stroke: 'var(--geo-solution)', 'stroke-width': 1.8 }));
    svg.appendChild(el('ellipse', { cx: bX, cy: oy, rx: 14, ry: rB, fill: 'var(--geo-solution-fill)', stroke: 'var(--geo-solution)', 'stroke-width': 1.8 }));
    drawLabel(svg, { x: aX, y: oy + rA + 14 }, 'x = a', { size: 11, bold: true });
    drawLabel(svg, { x: bX, y: oy + rB + 14 }, 'x = b', { size: 11, bold: true });
    return { svg, title: 'Khối tròn xoay quanh trục Ox', hasAddedLines: true };
}

// 10. Line in Oxyz with Direction Vector
function renderLineOxyz() {
    const svg = createSvg();
    const P1 = { x: 65, y: 175 };
    const P2 = { x: 315, y: 65 };
    drawLine(svg, P1, P2, { color: 'var(--geo-stroke)', width: 2.2 });
    drawLabel(svg, { x: 325, y: 58 }, 'Δ', { bold: true, size: 13 });

    const M0 = { x: 155, y: 135 };
    const Uend = { x: 245, y: 95 };
    drawPoint(svg, M0, 'M₀(x₀;y₀;z₀)', { x: -12, y: 18 }, 'var(--geo-accent)');
    drawArrow(svg, { x: 135, y: 95 }, { x: 235, y: 51 }, 'var(--geo-solution)', 2.5);
    drawLabel(svg, { x: 188, y: 56 }, 'u⃗ = (a;b;c)', { color: 'var(--geo-solution)', bold: true, size: 12 });
    return { svg, title: 'Đường thẳng & Vectơ chỉ phương', hasAddedLines: true };
}

function buildCardFromResult(result, badgeText, isSolution = false) {
    const card = document.createElement('div');
    card.className = `geometry-card${isSolution ? ' solution-diagram' : ''}`;

    const header = document.createElement('div');
    header.className = 'geometry-header';
    header.innerHTML = `
        <span class="geometry-badge"><span>${formatMathText(badgeText)}</span></span>
        <div class="geometry-actions">
            <button type="button" class="geometry-action-btn geo-zoom-btn">Phóng to</button>
            <button type="button" class="geometry-action-btn geo-toggle-btn">Ẩn hình</button>
        </div>
    `;

    const svgWrap = document.createElement('div');
    svgWrap.className = 'geometry-svg-wrap';
    svgWrap.appendChild(result.svg);
    card.appendChild(header);
    card.appendChild(svgWrap);

    if (isSolution) {
        const legend = document.createElement('div');
        legend.className = 'geometry-legend';
        legend.innerHTML = `
            <span class="legend-item"><span class="legend-line"></span>Đề bài / Trục chuẩn</span>
            <span class="legend-item"><span class="legend-line added"></span>Yếu tố trọng tâm</span>
        `;
        card.appendChild(legend);
    }

    const zoomBtn = header.querySelector('.geo-zoom-btn');
    const toggleBtn = header.querySelector('.geo-toggle-btn');
    zoomBtn.addEventListener('click', () => {
        const expanded = card.classList.toggle('expanded');
        zoomBtn.textContent = expanded ? 'Thu nhỏ' : 'Phóng to';
    });
    toggleBtn.addEventListener('click', () => {
        const hidden = svgWrap.classList.toggle('hidden');
        toggleBtn.textContent = hidden ? 'Hiện hình' : 'Ẩn hình';
    });

    return card;
}

export function createTheoryDiagramCard(type, customTitle = '') {
    const map = {
        'cubic': () => renderCubicGraph('', '', true),
        'asymptote': () => renderAsymptoteGraph('', '', true),
        'oblique-asymptote': () => renderObliqueAsymptote(),
        'integral-area': () => renderIntegralArea('', '', true),
        'integral-volume': () => renderIntegralVolume(),
        'oxyz-vector': () => renderOxyzVector('', '', true),
        'oxyz-plane': () => renderPlaneOxyz('', '', true),
        'oxyz-line': () => renderLineOxyz(),
        'oxyz-sphere': () => renderSphereOxyz('', '', true),
        'bayes-tree': () => renderBayesTree('', '', true)
    };
    const fn = map[type];
    if (!fn) return null;
    const result = fn();
    const title = customTitle || result.title;
    return buildCardFromResult(result, `📐 Minh họa trực quan — ${title}`, true);
}

const FONT_VI_12 = "'Be Vietnam Pro', 'Plus Jakarta Sans', 'Segoe UI', Arial, sans-serif";
const FONT_MATH_12 = "'Times New Roman', 'Noto Serif', 'Cambria Math', Georgia, serif";

let _m12Uid = 0;
function _nextM12Uid() { return `m12_${++_m12Uid}`; }
function _esc(s) {
    return String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}
function _attachFontStyle12(svg) {
    svg.appendChild(el('style', {}, `text{font-family:${FONT_VI_12};letter-spacing:-0.01em;}`));
}
function _createDataSvg(w = 410, h = 250, withGrid = true) {
    const uid = _nextM12Uid();
    const svg = el('svg', { viewBox: `0 0 ${w} ${h}`, role: 'img', 'aria-label': 'Biểu đồ / Hình dữ liệu Toán 12', style: 'background:#ffffff;border-radius:8px;display:block;width:100%;height:auto;' });
    _attachFontStyle12(svg);
    if (withGrid) {
        const defs = el('defs');
        const pat = el('pattern', { id: `grid_${uid}`, width: 20, height: 20, patternUnits: 'userSpaceOnUse' });
        pat.appendChild(el('path', { d: 'M 20 0 L 0 0 0 20', fill: 'none', stroke: '#e2e8f0', 'stroke-width': '0.85' }));
        defs.appendChild(pat);
        svg.appendChild(defs);
        svg.appendChild(el('rect', { width: w, height: h, fill: '#ffffff', rx: 8 }));
        svg.appendChild(el('rect', { width: w, height: h, fill: `url(#grid_${uid})`, rx: 8 }));
    } else {
        svg.appendChild(el('rect', { width: w, height: h, fill: '#ffffff', rx: 8 }));
    }
    return { svg, w, h, uid };
}
function _dataTxt(svg, x, y, text, opts = {}) {
    const { size = 11.5, bold = true, color = '#0f172a', anchor = 'middle', math = false } = opts;
    svg.appendChild(el('text', {
        x: Number(x).toFixed(1), y: Number(y).toFixed(1),
        fill: color, 'font-size': size,
        'font-weight': bold ? (math ? '700' : '800') : '600',
        'font-style': math ? 'italic' : 'normal',
        'text-anchor': anchor, 'dominant-baseline': 'middle',
        'font-family': math ? FONT_MATH_12 : FONT_VI_12
    }, String(text)));
}
function _dataArrow(svg, x1, y1, x2, y2, color = '#1e293b', width = 1.7) {
    svg.appendChild(el('line', { x1, y1, x2, y2, stroke: color, 'stroke-width': width }));
    const ang = Math.atan2(y2 - y1, x2 - x1), sz = 7;
    const mx = x2 - sz * 0.72 * Math.cos(ang), my = y2 - sz * 0.72 * Math.sin(ang);
    svg.appendChild(el('polygon', {
        points: `${x2},${y2} ${(x2 + sz * Math.cos(ang + 2.68)).toFixed(1)},${(y2 + sz * Math.sin(ang + 2.68)).toFixed(1)} ${mx.toFixed(1)},${my.toFixed(1)} ${(x2 + sz * Math.cos(ang - 2.68)).toFixed(1)},${(y2 + sz * Math.sin(ang - 2.68)).toFixed(1)}`,
        fill: color
    }));
}

function renderDataCubicGrid(p = {}) {
    const { svg, w, h } = _createDataSvg(410, 255, true);
    const [xmin, xmax] = p.xRange || [-3, 3];
    const [ymin, ymax] = p.yRange || [-3, 5];
    const padL = 38, padR = 26, padT = 24, padB = 26;
    const xPx = (x) => padL + ((x - xmin) / (xmax - xmin)) * (w - padL - padR);
    const yPx = (y) => padT + ((ymax - y) / (ymax - ymin)) * (h - padT - padB);
    const ox = xPx(0), oy = yPx(0);

    const markedX = new Set((p.marks || []).filter(m => Math.abs(m.y) < 0.2).map(m => Math.round(m.x)));
    const markedY = new Set((p.marks || []).filter(m => Math.abs(m.x) < 0.2).map(m => Math.round(m.y)));

    for (let gx = Math.ceil(xmin); gx <= Math.floor(xmax); gx++) {
        const px = xPx(gx);
        svg.appendChild(el('line', { x1: px, y1: padT, x2: px, y2: h - padB, stroke: gx === 0 ? '#334155' : '#e2e8f0', 'stroke-width': gx === 0 ? 1.6 : 0.9 }));
        if (gx !== 0 && !markedX.has(gx)) _dataTxt(svg, px, oy + 12, gx, { size: 10.2, bold: false, color: '#475569' });
    }
    for (let gy = Math.ceil(ymin); gy <= Math.floor(ymax); gy++) {
        const py = yPx(gy);
        svg.appendChild(el('line', { x1: padL, y1: py, x2: w - padR, y2: py, stroke: gy === 0 ? '#334155' : '#e2e8f0', 'stroke-width': gy === 0 ? 1.6 : 0.9 }));
        if (gy !== 0 && !markedY.has(gy)) _dataTxt(svg, ox - 11, py, gy, { size: 10.2, bold: false, color: '#475569', anchor: 'end' });
    }
    _dataArrow(svg, padL - 6, oy, w - padR + 10, oy, '#1e293b', 1.7);
    _dataArrow(svg, ox, h - padB + 6, ox, padT - 10, '#1e293b', 1.7);
    _dataTxt(svg, w - padR + 14, oy + 11, 'x', { size: 13, math: true });
    _dataTxt(svg, ox + 12, padT - 10, 'y', { size: 13, math: true });
    _dataTxt(svg, ox - 9, oy + 11, 'O', { size: 11.5, color: '#334155', math: true });

    const poly = p.poly || [1, 0, -3, 2];
    const evalP = (x) => poly.reduce((acc, c) => acc * x + c, 0);

    // Optional shaded area comparison for y = f'(x)
    if (Array.isArray(p.shadedRoots) && p.shadedRoots.length === 3) {
        const [r1, r2, r3] = p.shadedRoots;
        const fillRegion = (xA, xB, fillCol) => {
            const pts = [`${xPx(xA).toFixed(1)},${oy.toFixed(1)}`];
            for (let i = 0; i <= 40; i++) {
                const xx = xA + (i / 40) * (xB - xA);
                const yy = Math.max(ymin, Math.min(ymax, evalP(xx)));
                pts.push(`${xPx(xx).toFixed(1)},${yPx(yy).toFixed(1)}`);
            }
            pts.push(`${xPx(xB).toFixed(1)},${oy.toFixed(1)}`);
            svg.appendChild(el('polygon', { points: pts.join(' '), fill: fillCol }));
        };
        fillRegion(r1, r2, 'rgba(37,99,235,0.16)');
        fillRegion(r2, r3, 'rgba(245,158,11,0.18)');
        if (p.areaTags) {
            _dataTxt(svg, xPx((r1 + r2) / 2), yPx(evalP((r1 + r2) / 2) * 0.45), p.areaTags[0] || 'S₁', { size: 11.5, color: '#1d4ed8', math: true });
            _dataTxt(svg, xPx((r2 + r3) / 2), yPx(evalP((r2 + r3) / 2) * 0.45), p.areaTags[1] || 'S₂', { size: 11.5, color: '#b45309', math: true });
        }
    }

    let segs = [[]];
    const steps = 135;
    for (let i = 0; i <= steps; i++) {
        const x = xmin + (i / steps) * (xmax - xmin);
        const y = evalP(x);
        if (y >= ymin - 0.35 && y <= ymax + 0.35) {
            segs[segs.length - 1].push(`${xPx(x).toFixed(1)},${yPx(y).toFixed(1)}`);
        } else if (segs[segs.length - 1].length > 0) {
            segs.push([]);
        }
    }
    segs.forEach(pts => {
        if (pts.length > 1) svg.appendChild(el('polyline', { points: pts.join(' '), fill: 'none', stroke: '#2563eb', 'stroke-width': 2.5, 'stroke-linecap': 'round' }));
    });

    (p.marks || []).forEach(m => {
        const px = xPx(m.x), py = yPx(m.y);
        if (m.x !== 0 && m.y !== 0) {
            svg.appendChild(el('line', { x1: px, y1: py, x2: px, y2: oy, stroke: '#94a3b8', 'stroke-dasharray': '3.5 3', 'stroke-width': 1.3 }));
            svg.appendChild(el('line', { x1: px, y1: py, x2: ox, y2: py, stroke: '#94a3b8', 'stroke-dasharray': '3.5 3', 'stroke-width': 1.3 }));
        }
        svg.appendChild(el('circle', { cx: px, cy: py, r: 4, fill: '#dc2626', stroke: '#ffffff', 'stroke-width': 1.3 }));
        if (m.label) _dataTxt(svg, px + (m.dx || 0), py + (m.dy || -13), m.label, { size: 11, color: '#dc2626' });
    });
    if (p.curveLabel) _dataTxt(svg, w - 58, 28, p.curveLabel, { size: 12.5, color: '#2563eb', math: true });
    return { svg, title: p.tag || 'Đồ thị hàm số trên lưới tọa độ Oxy' };
}

function renderDataRationalAsym(p = {}) {
    const { svg, w, h } = _createDataSvg(410, 255, true);
    const [xmin, xmax] = p.xRange || [-5, 5];
    const [ymin, ymax] = p.yRange || [-5, 5];
    const padL = 36, padR = 26, padT = 24, padB = 26;
    const xPx = (x) => padL + ((x - xmin) / (xmax - xmin)) * (w - padL - padR);
    const yPx = (y) => padT + ((ymax - y) / (ymax - ymin)) * (h - padT - padB);
    const ox = xPx(0), oy = yPx(0);

    _dataArrow(svg, padL - 6, oy, w - padR + 10, oy, '#1e293b', 1.7);
    _dataArrow(svg, ox, h - padB + 6, ox, padT - 10, '#1e293b', 1.7);
    _dataTxt(svg, w - padR + 12, oy + 11, 'x', { size: 12.5, math: true });
    _dataTxt(svg, ox + 11, padT - 10, 'y', { size: 12.5, math: true });
    _dataTxt(svg, ox - 8, oy + 11, 'O', { size: 11, color: '#334155', math: true });

    const x0 = p.x0 ?? 1;
    const vx = xPx(x0);
    svg.appendChild(el('line', { x1: vx, y1: padT, x2: vx, y2: h - padB, stroke: '#dc2626', 'stroke-dasharray': '5 4', 'stroke-width': 1.8 }));
    _dataTxt(svg, vx + (x0 >= 0 ? 13 : -13), oy + 12, x0, { size: 11, color: '#dc2626' });

    let fn = null;
    if (p.oblique) {
        const { m, k, r } = p.oblique;
        const py1 = yPx(m * xmin + k), py2 = yPx(m * xmax + k);
        svg.appendChild(el('line', { x1: xPx(xmin), y1: Math.min(h - padB, Math.max(padT, py1)), x2: xPx(xmax), y2: Math.min(h - padB, Math.max(padT, py2)), stroke: '#dc2626', 'stroke-dasharray': '5 4', 'stroke-width': 1.8 }));
        const obLabel = p.obliqueLabel || `y = ${m === 1 ? '' : m}x ${k >= 0 ? '+ ' + k : '− ' + Math.abs(k)}`;
        const lx = xPx(xmax - 1.15), ly = Math.min(h - padB - 14, Math.max(padT + 20, yPx(m * (xmax - 1.15) + k) + 16));
        svg.appendChild(el('rect', { x: lx - 32, y: ly - 9, width: 64, height: 17, rx: 3, fill: 'rgba(255,255,255,0.92)' }));
        _dataTxt(svg, lx, ly, obLabel, { size: 11.5, color: '#dc2626', math: true });
        fn = (x) => m * x + k + r / (x - x0);
    } else {
        const [a, b] = p.num || [2, 1];
        const [c, d] = p.den || [1, -x0];
        const y0 = p.y0 ?? a / c;
        const hy = yPx(y0);
        svg.appendChild(el('line', { x1: padL, y1: hy, x2: w - padR, y2: hy, stroke: '#dc2626', 'stroke-dasharray': '5 4', 'stroke-width': 1.8 }));
        _dataTxt(svg, ox - 12, hy - 10, y0, { size: 11, color: '#dc2626', anchor: 'end' });
        fn = (x) => (a * x + b) / (c * x + d);
    }

    const drawBranch = (fromX, toX) => {
        let pts = [];
        for (let i = 0; i <= 80; i++) {
            const x = fromX + (i / 80) * (toX - fromX);
            const y = fn(x);
            if (isFinite(y) && y >= ymin - 0.15 && y <= ymax + 0.15) pts.push(`${xPx(x).toFixed(1)},${yPx(y).toFixed(1)}`);
            else if (pts.length > 1) {
                svg.appendChild(el('polyline', { points: pts.join(' '), fill: 'none', stroke: '#2563eb', 'stroke-width': 2.5 }));
                pts = [];
            } else pts = [];
        }
        if (pts.length > 1) svg.appendChild(el('polyline', { points: pts.join(' '), fill: 'none', stroke: '#2563eb', 'stroke-width': 2.5 }));
    };
    drawBranch(xmin, x0 - 0.12);
    drawBranch(x0 + 0.12, xmax);

    (p.marks || []).forEach(m => {
        const px = xPx(m.x), py = yPx(m.y);
        svg.appendChild(el('circle', { cx: px, cy: py, r: 4, fill: '#059669', stroke: '#ffffff', 'stroke-width': 1.3 }));
        if (m.label) {
            const lx = px + (m.dx || 14), ly = py + (m.dy || -10);
            const wPill = Math.max(30, String(m.label).length * 6.4 + 8);
            svg.appendChild(el('rect', { x: lx - wPill / 2, y: ly - 8, width: wPill, height: 16, rx: 3, fill: 'rgba(255,255,255,0.92)' }));
            _dataTxt(svg, lx, ly, m.label, { size: 10.8, color: '#059669' });
        }
    });
    return { svg, title: p.tag || 'Đồ thị & Đường tiệm cận (chuẩn TikZ)' };
}

function renderDataVariationTable(p = {}) {
    const { svg } = _createDataSvg(430, 188, false);
    svg.appendChild(el('rect', { x: 10, y: 12, width: 410, height: 164, fill: '#ffffff', stroke: '#1e293b', 'stroke-width': 1.7, rx: 4 }));
    svg.appendChild(el('line', { x1: 64, y1: 12, x2: 64, y2: 176, stroke: '#1e293b', 'stroke-width': 1.5 }));
    svg.appendChild(el('line', { x1: 10, y1: 48, x2: 420, y2: 48, stroke: '#1e293b', 'stroke-width': 1.4 }));
    svg.appendChild(el('line', { x1: 10, y1: 86, x2: 420, y2: 86, stroke: '#1e293b', 'stroke-width': 1.4 }));

    _dataTxt(svg, 37, 30, 'x', { size: 14, color: '#0f172a', math: true });
    _dataTxt(svg, 37, 67, "y'", { size: 14, color: '#0f172a', math: true });
    _dataTxt(svg, 37, 131, 'y', { size: 14, color: '#0f172a', math: true });

    const xVals = p.xVals || ['−∞', '−1', '1', '+∞'];
    const n = xVals.length;
    const xCol = (i) => 92 + (i / (n - 1)) * 300;
    const dbl = new Set(p.dblCols || []);

    xVals.forEach((xv, i) => {
        const cx = xCol(i);
        _dataTxt(svg, cx, 30, xv, { size: 12, color: '#0f172a' });
        if (i > 0 && i < n - 1) {
            if (dbl.has(i)) {
                svg.appendChild(el('line', { x1: cx - 2.5, y1: 48, x2: cx - 2.5, y2: 176, stroke: '#dc2626', 'stroke-width': 1.6 }));
                svg.appendChild(el('line', { x1: cx + 2.5, y1: 48, x2: cx + 2.5, y2: 176, stroke: '#dc2626', 'stroke-width': 1.6 }));
            } else {
                _dataTxt(svg, cx, 67, (p.yPrimeAt && p.yPrimeAt[i]) || '0', { size: 12, color: '#0f172a' });
            }
        }
    });

    (p.signs || ['+', '−', '+']).forEach((sg, idx) => {
        const mx = (xCol(idx) + xCol(idx + 1)) / 2;
        _dataTxt(svg, mx, 67, sg, { size: 14, color: sg === '+' ? '#059669' : '#dc2626' });
    });

    const yLvlMap = { top: 103, mid: 131, bot: 159 };
    const yVals = p.yVals || [{ txt: '−∞', pos: 'bot' }, { txt: '4', pos: 'top' }, { txt: '0', pos: 'bot' }, { txt: '+∞', pos: 'top' }];
    yVals.forEach((yv, i) => {
        const cx = xCol(i);
        if (dbl.has(i) && yv.leftTxt) {
            _dataTxt(svg, cx - 19, yLvlMap[yv.leftPos || 'top'], yv.leftTxt, { size: 11.5, color: '#2563eb' });
            _dataTxt(svg, cx + 19, yLvlMap[yv.rightPos || 'bot'], yv.rightTxt, { size: 11.5, color: '#2563eb' });
        } else {
            _dataTxt(svg, cx, yLvlMap[yv.pos || 'mid'], yv.txt, { size: 12, color: '#2563eb' });
        }
    });
    for (let i = 0; i < n - 1; i++) {
        const x1 = xCol(i) + (dbl.has(i) ? 32 : 18);
        const x2 = xCol(i + 1) - (dbl.has(i + 1) ? 32 : 18);
        const y1 = yLvlMap[dbl.has(i) ? (yVals[i].rightPos || 'bot') : (yVals[i].pos || 'mid')];
        const y2 = yLvlMap[dbl.has(i + 1) ? (yVals[i + 1].leftPos || 'top') : (yVals[i + 1].pos || 'mid')];
        _dataArrow(svg, x1, y1, x2, y2, '#2563eb', 1.9);
    }
    return { svg, title: p.tag || 'Bảng biến thiên hàm số (chuẩn SGK)' };
}

function renderDataIntegralArea(p = {}) {
    const mode = p.mode || 'standard';
    if (mode === 'parabola_arch') {
        const { svg } = _createDataSvg(410, 240, true);
        const W_m = p.width || 8, H_m = p.height || 4;
        const innerW = p.innerW || null;
        const padB = 46, baseX = 205, halfW = 128, peakY = 44, footY = 240 - padB;
        _dataArrow(svg, 46, footY, 376, footY, '#1e293b', 1.6);
        _dataArrow(svg, baseX, footY + 14, baseX, 20, '#1e293b', 1.6);
        _dataTxt(svg, 382, footY + 11, 'x', { size: 12.5, math: true });
        _dataTxt(svg, baseX + 12, 22, 'y', { size: 12.5, math: true });
        _dataTxt(svg, baseX - 10, footY + 12, 'O', { size: 11, math: true });

        const poly = [`${baseX - halfW},${footY}`];
        for (let i = -40; i <= 40; i++) {
            const t = i / 40;
            const px = baseX + t * halfW;
            const py = peakY + (footY - peakY) * (t * t);
            poly.push(`${px.toFixed(1)},${py.toFixed(1)}`);
        }
        poly.push(`${baseX + halfW},${footY}`);
        svg.appendChild(el('polygon', { points: poly.join(' '), fill: 'rgba(37,99,235,0.16)', stroke: '#2563eb', 'stroke-width': 2.5 }));
        if (innerW) {
            const r = innerW / W_m;
            const ix1 = baseX - r * halfW, ix2 = baseX + r * halfW;
            const topY = peakY + (footY - peakY) * (r * r);
            svg.appendChild(el('rect', { x: ix1, y: topY, width: ix2 - ix1, height: footY - topY, fill: 'rgba(16,185,129,0.28)', stroke: '#059669', 'stroke-width': 1.9 }));
            _dataTxt(svg, baseX, (topY + footY) / 2, p.doorLabel || `Cửa ${innerW} m`, { size: 11.5, color: '#047857' });
        }
        // Width & Height callouts
        svg.appendChild(el('line', { x1: baseX - halfW, y1: footY + 26, x2: baseX + halfW, y2: footY + 26, stroke: '#dc2626', 'stroke-width': 1.6 }));
        _dataTxt(svg, baseX, footY + 37, `Chiều rộng chân vòm = ${String(W_m).replace('.', ',')} m`, { size: 11.2, color: '#dc2626' });
        svg.appendChild(el('line', { x1: baseX - 42, y1: peakY, x2: baseX, y2: peakY, stroke: '#2563eb', 'stroke-dasharray': '3.5 3', 'stroke-width': 1.3 }));
        _dataTxt(svg, baseX - 47, peakY, `h = ${String(H_m).replace('.', ',')} m`, { size: 11.5, color: '#2563eb', anchor: 'end' });
        return { svg, title: p.tag || 'Cổng vòm Parabol trong thực tế' };
    }

    if (mode === 'velocity_graph') {
        const { svg, w, h } = _createDataSvg(410, 240, true);
        const pts = p.pts || [[0, 0], [4, 20], [10, 20], [14, 0]];
        const tMax = p.tMax || 16, vMax = p.vMax || 24;
        const xPx = (t) => 54 + (t / tMax) * 324;
        const yPx = (v) => 196 - (v / vMax) * 158;
        _dataArrow(svg, 48, 196, 392, 196, '#1e293b', 1.7);
        _dataArrow(svg, 54, 204, 54, 24, '#1e293b', 1.7);
        _dataTxt(svg, 390, 210, 't (s)', { size: 11.5, math: true });
        _dataTxt(svg, 28, 28, 'v (m/s)', { size: 11.5, math: true, anchor: 'start' });

        const areaPts = [`${xPx(pts[0][0]).toFixed(1)},196`, ...pts.map(([t, v]) => `${xPx(t).toFixed(1)},${yPx(v).toFixed(1)}`), `${xPx(pts[pts.length - 1][0]).toFixed(1)},196`];
        svg.appendChild(el('polygon', { points: areaPts.join(' '), fill: 'rgba(14,165,233,0.18)' }));
        svg.appendChild(el('polyline', { points: pts.map(([t, v]) => `${xPx(t).toFixed(1)},${yPx(v).toFixed(1)}`).join(' '), fill: 'none', stroke: '#0284c7', 'stroke-width': 2.6 }));
        const seenT = new Set(), seenV = new Set();
        pts.forEach(([t, v]) => {
            if (t > 0) {
                svg.appendChild(el('line', { x1: xPx(t), y1: yPx(v), x2: xPx(t), y2: 196, stroke: '#94a3b8', 'stroke-dasharray': '3.5 3', 'stroke-width': 1.2 }));
                if (!seenT.has(t)) {
                    seenT.add(t);
                    _dataTxt(svg, xPx(t), 210, t, { size: 10.5, color: '#0f172a' });
                }
            }
            if (v > 0) {
                svg.appendChild(el('line', { x1: 54, y1: yPx(v), x2: xPx(t), y2: yPx(v), stroke: '#94a3b8', 'stroke-dasharray': '3.5 3', 'stroke-width': 1.2 }));
                if (!seenV.has(v)) {
                    seenV.add(v);
                    _dataTxt(svg, 46, yPx(v), v, { size: 10.5, color: '#dc2626', anchor: 'end' });
                }
            }
            svg.appendChild(el('circle', { cx: xPx(t), cy: yPx(v), r: 3.5, fill: '#dc2626' }));
        });
        return { svg, title: p.tag || 'Đồ thị vận tốc theo thời gian v(t)' };
    }

    const { svg, w, h } = _createDataSvg(410, 245, true);
    const ox = 84, oy = 132;
    _dataArrow(svg, 28, oy, w - 22, oy, '#1e293b', 1.7);
    _dataArrow(svg, ox, h - 18, ox, 18, '#1e293b', 1.7);
    _dataTxt(svg, w - 16, oy + 12, 'x', { size: 12.5, math: true });
    _dataTxt(svg, ox + 12, 20, 'y', { size: 12.5, math: true });

    const [a, b, c] = p.roots || [-1, 1, 3];
    const ax = ox + a * 58, bx = ox + b * 58, cx = ox + c * 58;
    const f = (xPxVal) => {
        const t = (xPxVal - ax) / (cx - ax);
        const tB = (bx - ax) / (cx - ax);
        if (t <= tB) return oy - 62 * Math.sin(Math.PI * t / tB);
        return oy + 50 * Math.sin(Math.PI * (t - tB) / (1 - tB));
    };

    const poly1 = [`${ax},${oy}`];
    for (let x = ax; x <= bx; x += 3) poly1.push(`${x.toFixed(1)},${f(x).toFixed(1)}`);
    poly1.push(`${bx},${oy}`);
    svg.appendChild(el('polygon', { points: poly1.join(' '), fill: 'rgba(16,185,129,0.26)', stroke: '#059669', 'stroke-width': 1.2 }));

    if (p.s2 !== undefined && p.s2 !== null) {
        const poly2 = [`${bx},${oy}`];
        for (let x = bx; x <= cx; x += 3) poly2.push(`${x.toFixed(1)},${f(x).toFixed(1)}`);
        poly2.push(`${cx},${oy}`);
        svg.appendChild(el('polygon', { points: poly2.join(' '), fill: 'rgba(245,158,11,0.26)', stroke: '#d97706', 'stroke-width': 1.2 }));
        _dataTxt(svg, (bx + cx) / 2, oy + 26, `S₂ = ${p.s2}`, { size: 12, color: '#b45309' });
        _dataTxt(svg, cx, oy - 12, c, { size: 11.2, color: '#0f172a' });
    }
    _dataTxt(svg, (ax + bx) / 2, oy - 30, p.s2 !== undefined ? `S₁ = ${p.s1}` : `S = ${p.s1}`, { size: 12, color: '#047857' });
    _dataTxt(svg, ax - 4, oy + 14, a, { size: 11.2, color: '#0f172a' });
    _dataTxt(svg, bx, oy + 14, b, { size: 11.2, color: '#0f172a' });

    const curvePts = [];
    const endDraw = p.s2 !== undefined ? cx + 22 : bx + 24;
    for (let x = ax - 18; x <= endDraw; x += 3) {
        const y = p.s2 !== undefined ? f(x) : (x <= bx ? f(x) : oy + 32 * ((x - bx) / 24));
        curvePts.push(`${x.toFixed(1)},${y.toFixed(1)}`);
    }
    svg.appendChild(el('polyline', { points: curvePts.join(' '), fill: 'none', stroke: '#2563eb', 'stroke-width': 2.5 }));
    _dataTxt(svg, w - 58, 34, 'y = f(x)', { size: 12.5, color: '#2563eb', math: true });
    return { svg, title: p.tag || 'Hình phẳng giới hạn bởi đồ thị y = f(x)' };
}

function renderDataSpacePyramidPrism(p = {}) {
    const { svg } = _createDataSvg(400, 245, false);
    const kind = p.kind || 'pyramid_rect';
    if (kind === 'prism') {
        const A = { x: 115, y: 185 }, B = { x: 205, y: 215 }, C = { x: 300, y: 175 };
        const Ap = { x: 115, y: 58 }, Bp = { x: 205, y: 88 }, Cp = { x: 300, y: 48 };
        svg.appendChild(el('line', { x1: A.x, y1: A.y, x2: C.x, y2: C.y, stroke: '#64748b', 'stroke-dasharray': '5 4', 'stroke-width': 1.6 }));
        [[A, B], [B, C], [Ap, Bp], [Bp, Cp], [Cp, Ap], [A, Ap], [B, Bp], [C, Cp]].forEach(([u, v]) => {
            svg.appendChild(el('line', { x1: u.x, y1: u.y, x2: v.x, y2: v.y, stroke: '#0f172a', 'stroke-width': 2 }));
        });
        svg.appendChild(el('polyline', { points: `${A.x + 12},${A.y + 4} ${A.x + 12},${A.y - 8} ${A.x},${A.y - 12}`, fill: 'none', stroke: '#dc2626', 'stroke-width': 1.6 }));
        [[A, 'A', -13, 6], [B, 'B', 0, 14], [C, 'C', 13, 4], [Ap, "A'", -14, -4], [Bp, "B'", 4, -12], [Cp, "C'", 14, -4]].forEach(([pt, t, dx, dy]) => {
            svg.appendChild(el('circle', { cx: pt.x, cy: pt.y, r: 3.3, fill: '#0f172a' }));
            _dataTxt(svg, pt.x + dx, pt.y + dy, t, { size: 12.5, math: true });
        });
        if (p.hLabel) _dataTxt(svg, A.x - 16, (A.y + Ap.y) / 2, p.hLabel, { size: 11.5, color: '#2563eb', anchor: 'end' });
        if (p.baseLabel) _dataTxt(svg, (A.x + B.x) / 2 - 14, (A.y + B.y) / 2 + 10, p.baseLabel, { size: 11.5, color: '#059669' });
        return { svg, title: p.tag || "Lăng trụ đứng ABC.A'B'C'" };
    }

    // SA perp (ABCD)
    const A = { x: 135, y: 158 }, B = { x: 90, y: 205 }, C = { x: 265, y: 205 }, D = { x: 310, y: 158 };
    const S = { x: 135, y: 42 };
    [[A, B], [A, D], [S, A]].forEach(([u, v]) => svg.appendChild(el('line', { x1: u.x, y1: u.y, x2: v.x, y2: v.y, stroke: '#64748b', 'stroke-dasharray': '5 4', 'stroke-width': 1.6 })));
    [[B, C], [C, D], [S, B], [S, C], [S, D]].forEach(([u, v]) => svg.appendChild(el('line', { x1: u.x, y1: u.y, x2: v.x, y2: v.y, stroke: '#0f172a', 'stroke-width': 2.1 })));
    svg.appendChild(el('polyline', { points: `${A.x},${A.y - 12} ${A.x + 12},${A.y - 12} ${A.x + 12},${A.y}`, fill: 'none', stroke: '#dc2626', 'stroke-width': 1.6 }));
    if (p.showOxyz) {
        _dataArrow(svg, A.x, A.y, 70, 224, '#dc2626', 1.5);
        _dataArrow(svg, A.x, A.y, 345, 158, '#059669', 1.5);
        _dataArrow(svg, A.x, A.y, 135, 22, '#2563eb', 1.5);
        _dataTxt(svg, 64, 228, 'x', { size: 12, color: '#dc2626', math: true });
        _dataTxt(svg, 355, 158, 'y', { size: 12, color: '#059669', math: true });
        _dataTxt(svg, 146, 20, 'z', { size: 12, color: '#2563eb', math: true });
    }
    [[S, 'S', -12, -8], [A, 'A', -13, -4], [B, 'B', -14, 10], [C, 'C', 13, 10], [D, 'D', 13, -6]].forEach(([pt, t, dx, dy]) => {
        svg.appendChild(el('circle', { cx: pt.x, cy: pt.y, r: 3.3, fill: '#0f172a' }));
        _dataTxt(svg, pt.x + dx, pt.y + dy, t, { size: 12.5, math: true });
    });
    if (p.saLabel) _dataTxt(svg, S.x + 16, (S.y + A.y) / 2, p.saLabel, { size: 11.5, color: '#2563eb', anchor: 'start' });
    if (p.abLabel) _dataTxt(svg, (B.x + C.x) / 2, B.y + 16, p.abLabel, { size: 11.5, color: '#059669' });
    return { svg, title: p.tag || 'Hình chóp S.ABCD có SA ⊥ (ABCD)' };
}

function renderDataOxyzRadarFlight(p = {}) {
    const { svg } = _createDataSvg(410, 245, false);
    const O = { x: 110, y: 175 };
    _dataArrow(svg, O.x, O.y, 44, 225, '#dc2626', 1.7);
    _dataArrow(svg, O.x, O.y, 378, 175, '#059669', 1.7);
    _dataArrow(svg, O.x, O.y, 110, 22, '#2563eb', 1.7);
    _dataTxt(svg, 36, 229, 'x', { size: 12.5, color: '#dc2626', math: true });
    _dataTxt(svg, 388, 175, 'y', { size: 12.5, color: '#059669', math: true });
    _dataTxt(svg, 122, 22, 'z', { size: 12.5, color: '#2563eb', math: true });
    _dataTxt(svg, O.x - 10, O.y - 10, 'O', { size: 12, math: true });

    // Radar Sphere
    const I = { x: 225, y: 130 }, R = 64;
    svg.appendChild(el('circle', { cx: I.x, cy: I.y, r: R, fill: 'rgba(14,165,233,0.1)', stroke: '#0284c7', 'stroke-width': 2 }));
    svg.appendChild(el('ellipse', { cx: I.x, cy: I.y, rx: R, ry: 20, fill: 'none', stroke: '#0284c7', 'stroke-dasharray': '5 3', 'stroke-width': 1.4 }));
    svg.appendChild(el('circle', { cx: I.x, cy: I.y, r: 4, fill: '#0284c7' }));
    _dataTxt(svg, I.x, I.y + 14, p.centerLabel || 'I (Radar)', { size: 11, color: '#0369a1' });

    // Aircraft path piercing sphere
    const A = { x: 132, y: 145 }, B = { x: 345, y: 74 };
    svg.appendChild(el('line', { x1: A.x - 14, y1: A.y + 5, x2: B.x + 14, y2: B.y - 5, stroke: '#dc2626', 'stroke-width': 2.1 }));
    svg.appendChild(el('circle', { cx: A.x, cy: A.y, r: 4, fill: '#dc2626' }));
    svg.appendChild(el('circle', { cx: B.x, cy: B.y, r: 4, fill: '#dc2626' }));
    _dataTxt(svg, A.x - 12, A.y - 12, p.aLabel || 'A', { size: 11.2, color: '#dc2626' });
    _dataTxt(svg, B.x - 10, B.y - 14, p.bLabel || 'B', { size: 11.2, color: '#dc2626' });
    _dataTxt(svg, 290, 212, p.rLabel || `Bán kính phủ sóng R = ${p.R || 50} km`, { size: 11, color: '#0369a1' });
    return { svg, title: p.tag || 'Hệ trục Oxyz — Vùng phủ sóng Radar & Quỹ đạo bay' };
}

function renderDataOptRiverCable(p = {}) {
    const { svg } = _createDataSvg(410, 230, false);
    const d = p.d || 3, L = p.L || 8;
    // Banks at y=58 and y=156
    svg.appendChild(el('rect', { x: 20, y: 58, width: 370, height: 98, fill: 'rgba(186,230,253,0.4)' }));
    svg.appendChild(el('line', { x1: 20, y1: 58, x2: 390, y2: 58, stroke: '#0284c7', 'stroke-width': 2.2 }));
    svg.appendChild(el('line', { x1: 20, y1: 156, x2: 390, y2: 156, stroke: '#0284c7', 'stroke-width': 2.2 }));

    const A = { x: 75, y: 58 }, H = { x: 75, y: 156 }, M = { x: 185, y: 156 }, B = { x: 345, y: 156 };
    svg.appendChild(el('line', { x1: A.x, y1: A.y, x2: H.x, y2: H.y, stroke: '#475569', 'stroke-dasharray': '4 3', 'stroke-width': 1.6 }));
    svg.appendChild(el('polyline', { points: `${H.x},${H.y - 11} ${H.x + 11},${H.y - 11} ${H.x + 11},${H.y}`, fill: 'none', stroke: '#475569', 'stroke-width': 1.4 }));
    svg.appendChild(el('line', { x1: A.x, y1: A.y, x2: M.x, y2: M.y, stroke: '#dc2626', 'stroke-dasharray': '6 3', 'stroke-width': 2.4 }));
    svg.appendChild(el('line', { x1: M.x, y1: M.y, x2: B.x, y2: B.y, stroke: '#059669', 'stroke-width': 3.5 }));

    [[A, 'A', 0, -14], [H, 'H', -12, 13], [M, 'M', 0, 14], [B, 'B', 10, 14]].forEach(([pt, t, dx, dy]) => {
        svg.appendChild(el('circle', { cx: pt.x, cy: pt.y, r: 4, fill: '#0f172a' }));
        _dataTxt(svg, pt.x + dx, pt.y + dy, t, { size: 12.5, math: true });
    });
    _dataTxt(svg, A.x - 10, (A.y + H.y) / 2, `${d} km`, { size: 11.5, color: '#0369a1', anchor: 'end' });
    _dataTxt(svg, (H.x + M.x) / 2, H.y + 15, 'x', { size: 12, color: '#dc2626', math: true });
    _dataTxt(svg, (H.x + B.x) / 2, 198, `Tổng khoảng cách dọc bờ HB = ${L} km`, { size: 11, color: '#0f172a' });
    _dataTxt(svg, (A.x + M.x) / 2 + 18, (A.y + M.y) / 2 - 10, p.waterCost || 'Cáp ngầm', { size: 10.5, color: '#dc2626', anchor: 'start' });
    _dataTxt(svg, (M.x + B.x) / 2, M.y - 14, p.landCost || 'Cáp trên bờ', { size: 10.5, color: '#047857' });
    return { svg, title: p.tag || 'Bài toán tối ưu chi phí kéo cáp / đường ống qua sông' };
}

function renderDataGraphShortestPath(p = {}) {
    const { svg } = _createDataSvg(410, 235, false);
    const nodes = p.nodes || [
        { id: 'A', x: 52, y: 118 },
        { id: 'B', x: 145, y: 48 },
        { id: 'C', x: 145, y: 186 },
        { id: 'D', x: 265, y: 48 },
        { id: 'E', x: 265, y: 186 },
        { id: 'F', x: 358, y: 118 }
    ];
    const nMap = Object.fromEntries(nodes.map(n => [n.id, n]));
    const edges = p.edges || [
        ['A', 'B', 4], ['A', 'C', 2], ['B', 'C', 1],
        ['B', 'D', 5], ['C', 'E', 8], ['C', 'D', 8],
        ['D', 'E', 2], ['D', 'F', 6], ['E', 'F', 3]
    ];
    edges.forEach(([u, v, w]) => {
        const p1 = nMap[u], p2 = nMap[v];
        svg.appendChild(el('line', { x1: p1.x, y1: p1.y, x2: p2.x, y2: p2.y, stroke: '#475569', 'stroke-width': 2 }));
        const mx = (p1.x + p2.x) / 2, my = (p1.y + p2.y) / 2;
        svg.appendChild(el('rect', { x: mx - 11, y: my - 9, width: 22, height: 18, rx: 4, fill: '#ffffff', stroke: '#cbd5e1', 'stroke-width': 1 }));
        _dataTxt(svg, mx, my, w, { size: 11, color: '#dc2626' });
    });
    nodes.forEach(n => {
        svg.appendChild(el('circle', { cx: n.x, cy: n.y, r: 14, fill: '#eff6ff', stroke: '#2563eb', 'stroke-width': 2.1 }));
        _dataTxt(svg, n.x, n.y, n.id, { size: 13, color: '#1d4ed8', math: true });
    });
    _dataTxt(svg, 205, 220, p.caption || 'Đồ thị trọng số mạng lưới đường đi (trọng số trên cạnh = km / phút)', { size: 10.5, color: '#475569' });
    return { svg, title: p.tag || 'Đồ thị trọng số tìm đường đi ngắn nhất' };
}

function renderDataGroupedHistogram(p = {}) {
    const { svg, w, h } = _createDataSvg(420, 240, true);
    const edges = p.edges || [10, 15, 20, 25, 30, 35];
    const counts = p.counts || [4, 10, 16, 8, 2];
    const maxC = Math.max(...counts, 10) * 1.22;
    const padL = 46, padR = 24, padT = 26, padB = 38;
    const plotW = w - padL - padR, plotH = h - padT - padB;
    svg.appendChild(el('line', { x1: padL, y1: padT, x2: padL, y2: h - padB, stroke: '#1e293b', 'stroke-width': 1.7 }));
    svg.appendChild(el('line', { x1: padL, y1: h - padB, x2: w - padR, y2: h - padB, stroke: '#1e293b', 'stroke-width': 1.7 }));

    const bw = plotW / counts.length;
    counts.forEach((c, i) => {
        const bh = (c / maxC) * plotH;
        const bx = padL + i * bw;
        const by = h - padB - bh;
        svg.appendChild(el('rect', { x: bx + 0.5, y: by, width: bw - 1, height: bh, fill: 'rgba(37,99,235,0.24)', stroke: '#2563eb', 'stroke-width': 1.7 }));
        _dataTxt(svg, padL + (i + 0.5) * bw, by - 10, c, { size: 11.5, color: '#dc2626' });
    });
    edges.forEach((e, i) => {
        _dataTxt(svg, padL + i * bw, h - padB + 14, e, { size: 10.8, color: '#0f172a' });
    });
    const yLbl = el('text', {
        x: '18', y: '115', transform: 'rotate(-90 18 115)',
        fill: '#475569', 'font-size': 10.5, 'font-weight': '600',
        'text-anchor': 'middle', 'dominant-baseline': 'middle', class: 'm12-vi'
    }, p.yLabel || 'Tần số (nᵢ)');
    svg.appendChild(yLbl);
    _dataTxt(svg, w / 2, h - 10, p.xLabel || 'Nhóm giá trị [a; b)', { size: 11, color: '#334155' });
    return { svg, title: p.tag || 'Biểu đồ tần số ghép nhóm' };
}

function renderDataOxyzSolid(p = {}) {
    const { svg } = _createDataSvg(400, 245, false);
    const a = p.a ?? 4, b = p.b ?? 3, c = p.c ?? 5;
    const O = { x: 145, y: 165 }, Ax = { x: 92, y: 210 }, Cy = { x: 295, y: 165 };
    const Bx = { x: Cy.x + (Ax.x - O.x), y: Cy.y + (Ax.y - O.y) };
    const dz = -92;
    const Op = { x: O.x, y: O.y + dz }, Ap = { x: Ax.x, y: Ax.y + dz }, Bp = { x: Bx.x, y: Bx.y + dz }, Cp = { x: Cy.x, y: Cy.y + dz };

    [[O, Ax], [O, Cy], [O, Op]].forEach(([u, v]) => svg.appendChild(el('line', { x1: u.x, y1: u.y, x2: v.x, y2: v.y, stroke: '#64748b', 'stroke-dasharray': '5 4', 'stroke-width': 1.6 })));
    [[Ax, Bx], [Bx, Cy], [Op, Ap], [Ap, Bp], [Bp, Cp], [Cp, Op], [Ax, Ap], [Bx, Bp], [Cy, Cp]].forEach(([p1, p2]) => svg.appendChild(el('line', { x1: p1.x, y1: p1.y, x2: p2.x, y2: p2.y, stroke: '#0f172a', 'stroke-width': 2 })));
    _dataArrow(svg, O.x, O.y, 70, 229, '#dc2626', 1.7);
    _dataArrow(svg, O.x, O.y, 345, 165, '#059669', 1.7);
    _dataArrow(svg, O.x, O.y, 145, 22, '#2563eb', 1.7);
    _dataTxt(svg, 62, 232, 'x', { color: '#dc2626', size: 12.5, math: true });
    _dataTxt(svg, 356, 165, 'y', { color: '#059669', size: 12.5, math: true });
    _dataTxt(svg, 145, 13, 'z', { color: '#2563eb', size: 12.5, math: true });

    [[O, 'O', -10, -8], [Ax, 'A', -12, -4], [Bx, 'B', 12, 8], [Cy, 'C', 11, -6], [Op, "O'", -12, -6], [Ap, "A'", -12, -4], [Bp, "B'", 11, 13], [Cp, "C'", 12, -6]].forEach(([pt, t, dx, dy]) => {
        _dataTxt(svg, pt.x + dx, pt.y + dy, t, { size: 12, color: t === "B'" ? '#dc2626' : '#0f172a', math: true });
    });
    _dataTxt(svg, (O.x + Ax.x) / 2 - 14, (O.y + Ax.y) / 2, a, { size: 11.8, color: '#dc2626' });
    _dataTxt(svg, (O.x + Cy.x) / 2, O.y - 11, b, { size: 11.8, color: '#059669' });
    _dataTxt(svg, O.x + 12, Op.y + 22, c, { size: 11.8, color: '#2563eb' });
    return { svg, title: p.tag || 'Hình hộp chữ nhật gắn hệ trục Oxyz' };
}

function renderDataBayesTree(p = {}) {
    const { svg } = _createDataSvg(410, 235, false);
    const S = { x: 38, y: 118 };
    const A = { x: 165, y: 64 }, Ab = { x: 165, y: 172 };
    const B1 = { x: 325, y: 34 }, B1b = { x: 325, y: 94 };
    const B2 = { x: 325, y: 142 }, B2b = { x: 325, y: 202 };

    [[S, A, '#2563eb'], [S, Ab, '#64748b'], [A, B1, '#059669'], [A, B1b, '#64748b'], [Ab, B2, '#d97706'], [Ab, B2b, '#64748b']].forEach(([u, v, c]) => {
        svg.appendChild(el('line', { x1: u.x, y1: u.y, x2: v.x, y2: v.y, stroke: c, 'stroke-width': 2.1 }));
    });
    [[S, 'Ω', '#0f172a', -14, 0], [A, p.lblA || 'A', '#2563eb', 0, -14], [Ab, p.lblAb || 'Ā', '#475569', 0, 15], [B1, p.lblB || 'B', '#059669', 15, 0], [B1b, p.lblBb || 'B̄', '#475569', 15, 0], [B2, p.lblB || 'B', '#d97706', 15, 0], [B2b, p.lblBb || 'B̄', '#475569', 15, 0]].forEach(([pt, t, c, dx, dy]) => {
        svg.appendChild(el('circle', { cx: pt.x, cy: pt.y, r: 4.5, fill: c }));
        _dataTxt(svg, pt.x + dx, pt.y + dy, t, { size: 12.2, color: c, math: true });
    });

    const fmtP = (v) => String(v).replace('.', ',');
    const pA = p.pA ?? 0.6, pNotA = +(1 - pA).toFixed(2);
    const pBA = p.pBA ?? 0.8, pNotBA = +(1 - pBA).toFixed(2);
    const pBNotA = p.pBNotA ?? 0.3, pNotBNotA = +(1 - pBNotA).toFixed(2);

    _dataTxt(svg, 95, 76, fmtP(pA), { size: 11.8, color: '#2563eb' });
    _dataTxt(svg, 95, 162, fmtP(pNotA), { size: 11.8, color: '#475569' });
    _dataTxt(svg, 245, 36, fmtP(pBA), { size: 11.8, color: '#059669' });
    _dataTxt(svg, 245, 94, fmtP(pNotBA), { size: 11.2, color: '#64748b' });
    _dataTxt(svg, 245, 144, fmtP(pBNotA), { size: 11.8, color: '#d97706' });
    _dataTxt(svg, 245, 200, fmtP(pNotBNotA), { size: 11.2, color: '#64748b' });
    return { svg, title: p.tag || 'Sơ đồ hình cây xác suất (công thức Bayes)' };
}

function renderDataPracticalOpt(p = {}) {
    const mode = p.mode || 'cut_box';
    if (mode === 'norman_window') {
        const { svg } = _createDataSvg(380, 235, false);
        const P_m = p.P || 12;
        const cx = 180, rx = 124, rw = 112, rh = 96, rSem = rw / 2, topY = 74;
        svg.appendChild(el('path', { d: `M ${rx} ${topY} A ${rSem} ${rSem} 0 0 1 ${rx + rw} ${topY} L ${rx + rw} ${topY + rh} L ${rx} ${topY + rh} Z`, fill: 'rgba(14,165,233,0.14)', stroke: '#0f172a', 'stroke-width': 2.1 }));
        svg.appendChild(el('line', { x1: rx, y1: topY, x2: rx + rw, y2: topY, stroke: '#2563eb', 'stroke-dasharray': '4 3', 'stroke-width': 1.5 }));
        svg.appendChild(el('line', { x1: cx, y1: topY, x2: cx + rSem * 0.72, y2: topY - rSem * 0.69, stroke: '#dc2626', 'stroke-width': 1.8 }));
        _dataTxt(svg, cx + 22, topY - 14, 'r', { size: 12.5, color: '#dc2626', math: true });
        _dataTxt(svg, rx - 14, topY + rh / 2, 'h', { size: 12.5, color: '#059669', math: true });
        _dataTxt(svg, cx, topY + rh + 16, '2r', { size: 12, color: '#0f172a', math: true });
        _dataTxt(svg, cx, 216, `Chu vi tổng cộng của cửa sổ P = ${P_m} m`, { size: 11, color: '#475569' });
        return { svg, title: p.tag || 'Cửa sổ Norman (Hình chữ nhật + Bán nguyệt)' };
    }

    const { svg } = _createDataSvg(380, 230, false);
    const L = p.L ?? 12, W_val = p.W ?? 12;
    const rx = 85, ry = 32, rw = 210, rh = Math.round(210 * (W_val / L) * 0.82);
    const sq = 38;
    svg.appendChild(el('rect', { x: rx, y: ry, width: rw, height: rh, fill: 'rgba(14,165,233,0.14)', stroke: '#0f172a', 'stroke-width': 2.1 }));
    [[rx, ry], [rx + rw - sq, ry], [rx, ry + rh - sq], [rx + rw - sq, ry + rh - sq]].forEach(([sx, sy]) => {
        svg.appendChild(el('rect', { x: sx, y: sy, width: sq, height: sq, fill: 'rgba(239,68,68,0.2)', stroke: '#dc2626', 'stroke-dasharray': '4 3', 'stroke-width': 1.5 }));
    });
    svg.appendChild(el('rect', { x: rx + sq, y: ry + sq, width: rw - 2 * sq, height: rh - 2 * sq, fill: 'none', stroke: '#2563eb', 'stroke-dasharray': '5 3', 'stroke-width': 1.4 }));
    _dataTxt(svg, rx + sq / 2, ry + sq / 2, 'x', { size: 12.5, color: '#dc2626', math: true });
    _dataTxt(svg, rx + rw - sq / 2, ry + sq / 2, 'x', { size: 12.5, color: '#dc2626', math: true });
    _dataTxt(svg, rx + rw / 2, ry - 14, `${L} cm`, { size: 12.5, color: '#0f172a' });
    if (W_val !== L) _dataTxt(svg, rx - 26, ry + rh / 2, `${W_val} cm`, { size: 12.5, color: '#0f172a' });
    _dataTxt(svg, 190, 214, 'Cắt 4 hình vuông cạnh x ở 4 góc rồi gập thành hộp không nắp', { size: 10.8, color: '#475569' });
    return { svg, title: p.tag || 'Mô hình bài toán tối ưu thực tế' };
}

export function renderMath12FigureSvg(figureSpec) {
    if (!figureSpec || !figureSpec.type) return null;
    const p = figureSpec.params || {};
    switch (figureSpec.type) {
        case 'cubic_graph_grid': return renderDataCubicGrid(p);
        case 'rational_asymptote_graph': return renderDataRationalAsym(p);
        case 'variation_table': return renderDataVariationTable(p);
        case 'integral_area_graph': return renderDataIntegralArea(p);
        case 'space_pyramid_prism': return renderDataSpacePyramidPrism(p);
        case 'oxyz_radar_flight': return renderDataOxyzRadarFlight(p);
        case 'opt_river_cable': return renderDataOptRiverCable(p);
        case 'graph_shortest_path': return renderDataGraphShortestPath(p);
        case 'grouped_histogram': return renderDataGroupedHistogram(p);
        case 'oxyz_solid_coords': return renderDataOxyzSolid(p);
        case 'tree_probability': return renderDataBayesTree(p);
        case 'practical_opt_diagram': return renderDataPracticalOpt(p);
        case 'vietjack_svg': return renderCustomVietJackSvg(p);
        default: return null;
    }
}

function renderCustomVietJackSvg(p = {}) {
    if (!p.svg || typeof DOMParser === 'undefined') return null;
    const doc = new DOMParser().parseFromString(String(p.svg), 'image/svg+xml');
    const svgEl = doc.querySelector('svg');
    if (!svgEl || doc.querySelector('parsererror')) return null;
    if (!svgEl.getAttribute('class')) svgEl.setAttribute('class', 'geometry-svg');
    return { title: p.tag || p.caption || 'Hình vẽ bài tập', svg: svgEl };
}

if (typeof window !== 'undefined') {
    window.renderMath12FigureSvg = renderMath12FigureSvg;
}

/**
 * Chỉ render hình vẽ khi có figureSpec tường minh — không tự chèn hình trang trí lên câu hỏi lý thuyết/đại số.
 */
export function createGeometryCard(questionHtml, explainHtml = '', isSolution = false, figureSpec = null) {
    if (!figureSpec || isSolution) return null;
    const figResult = renderMath12FigureSvg(figureSpec);
    if (!figResult) return null;
    const titleText = figureSpec.caption || figResult.title;
    return buildCardFromResult(figResult, `📊 Hình bài tập · ${titleText}`, false);
}
