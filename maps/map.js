// ===================== MAP DATA =====================
var MAP_DATA = null;

// ===================== STATE =====================
let mapScale = 0.4;
let mapOffsetX = 0, mapOffsetY = 0;
let mapRotation = 0;
let dragging = false, dragStartX, dragStartY;
let hoveredZone = null;
let visibleTypes = {};
let mapSearchTerm = '';
let pins = [];
const PIN_COLORS = ['#ff4444','#44ff44','#4488ff','#ffaa00','#ff44ff','#44ffff','#ff8844','#88ff44'];

// ===================== WATER RENDERING =====================
let _waterCanvas = null;

function buildWaterCanvas() {
    if (!MAP_DATA.heightmap || MAP_DATA.waterThreshold === undefined) return null;
    const res = MAP_DATA.terrainGridRes || 256;
    const bytes = Uint8Array.from(atob(MAP_DATA.heightmap), ch => ch.charCodeAt(0));
    if (bytes.length !== res * res) return null;

    const c = document.createElement('canvas');
    c.width = res; c.height = res;
    const cx = c.getContext('2d');
    const img = cx.createImageData(res, res);
    const d = img.data;

    const tByte = Math.round(MAP_DATA.waterThreshold * 255);
    for (let y = 0; y < res; y++) {
        for (let x = 0; x < res; x++) {
            const h = bytes[(res - 1 - y) * res + x];
            const i = (y * res + x) * 4;
            if (h < tByte) {
                d[i] = 0; d[i+1] = 80; d[i+2] = 200;
                d[i+3] = 204;
            }
        }
    }
    cx.putImageData(img, 0, 0);
    return c;
}

// ===================== CANVAS =====================
const canvas = document.getElementById('map');
const ctx = canvas.getContext('2d');
const tooltip = document.getElementById('tooltip');

function resize() {
    const wrap = document.getElementById('canvas-wrap');
    canvas.width = wrap.clientWidth;
    canvas.height = wrap.clientHeight;
    draw();
}
window.addEventListener('resize', resize);

// ===================== COORDINATE TRANSFORM =====================
function gameToCanvas(gx, gz) {
    const rad = mapRotation * Math.PI / 180;
    const cos = Math.cos(rad), sin = Math.sin(rad);
    const rx = gx * cos - gz * sin;
    const rz = gx * sin + gz * cos;
    return {
        x: rx * mapScale + mapOffsetX + canvas.width * 0.1,
        y: -rz * mapScale + mapOffsetY + canvas.height * 0.7
    };
}
function canvasToGame(cx, cy) {
    const ux = (cx - mapOffsetX - canvas.width * 0.1) / mapScale;
    const uy = -(cy - mapOffsetY - canvas.height * 0.7) / mapScale;
    const rad = -mapRotation * Math.PI / 180;
    const cos = Math.cos(rad), sin = Math.sin(rad);
    return { x: ux * cos - uy * sin, z: ux * sin + uy * cos };
}

// ===================== DRAW =====================
function draw() {
    if (!MAP_DATA) return;
    ctx.fillStyle = '#0d1b2a';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    drawGrid();
    drawBoundaries();
    for (const z of MAP_DATA.zones) {
        if (!visibleTypes[z.type]) continue;
        if (mapSearchTerm && !z.name.toLowerCase().includes(mapSearchTerm) && !z.label.includes(mapSearchTerm)) continue;
        drawZone(z);
    }
    if (MAP_DATA.fishingZones) for (const fz of MAP_DATA.fishingZones) drawFishingZone(fz);
    if (MAP_DATA.exitZones) for (const ez of MAP_DATA.exitZones) drawExitZone(ez);
    if (MAP_DATA.landingSpots) for (const ls of MAP_DATA.landingSpots) drawLandingSpot(ls);
    if (MAP_DATA.teleportPoints) for (const tp of MAP_DATA.teleportPoints) drawTeleportPoint(tp);
    drawPins();
}

function drawGrid() {
    ctx.strokeStyle = 'rgba(255,255,255,0.05)';
    ctx.lineWidth = 1;
    const gridStep = 100;
    const tl = canvasToGame(0, 0), br = canvasToGame(canvas.width, canvas.height);
    const minX = Math.floor(Math.min(tl.x, br.x) / gridStep) * gridStep;
    const maxX = Math.ceil(Math.max(tl.x, br.x) / gridStep) * gridStep;
    const minZ = Math.floor(Math.min(tl.z, br.z) / gridStep) * gridStep;
    const maxZ = Math.ceil(Math.max(tl.z, br.z) / gridStep) * gridStep;
    ctx.fillStyle = 'rgba(255,255,255,0.2)';
    ctx.font = '10px monospace';
    for (let gx = minX; gx <= maxX; gx += gridStep) {
        const p = gameToCanvas(gx, 0);
        ctx.beginPath(); ctx.moveTo(p.x, 0); ctx.lineTo(p.x, canvas.height); ctx.stroke();
        ctx.fillText(gx, p.x + 2, canvas.height - 4);
    }
    for (let gz = minZ; gz <= maxZ; gz += gridStep) {
        const p = gameToCanvas(0, gz);
        ctx.beginPath(); ctx.moveTo(0, p.y); ctx.lineTo(canvas.width, p.y); ctx.stroke();
        ctx.fillText(gz, 4, p.y - 2);
    }
}

function drawBoundaries() {
    if (!MAP_DATA.heightmap || MAP_DATA.waterThreshold === undefined) return;

    if (!_waterCanvas) _waterCanvas = buildWaterCanvas();
    if (!_waterCanvas) return;

    const res = MAP_DATA.terrainGridRes || 256;
    const ox = MAP_DATA.terrainOrigin[0], oz = MAP_DATA.terrainOrigin[1];
    const tSize = MAP_DATA.terrainSize;
    const top = gameToCanvas(ox, oz + tSize);
    const bot = gameToCanvas(ox, oz);
    const destX = Math.min(top.x, gameToCanvas(ox + tSize, oz + tSize).x);
    const destW = Math.abs(gameToCanvas(ox + tSize, oz + tSize).x - destX);
    const destY = top.y;
    const destH = bot.y - top.y;
    ctx.save();
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';
    ctx.drawImage(_waterCanvas, 0, 0, res, res, destX, destY, destW, destH);
    ctx.restore();
}

function drawZone(z) {
    const pw = z.w * mapScale, ph = z.h * mapScale;
    const isPoint = z.w <= 1.5 && z.h <= 1.5;
    const isHovered = hoveredZone === z;
    ctx.fillStyle = hexToRGBA(z.color, isHovered ? 0.7 : 0.35);

    if (isPoint) {
        const p = gameToCanvas(z.x, z.z);
        const r = Math.max(3, 6 * mapScale);
        ctx.beginPath();
        ctx.arc(p.x, p.y, r, 0, Math.PI * 2);
        ctx.fill();
        if (isHovered) {
            ctx.strokeStyle = '#fff'; ctx.lineWidth = 2;
            ctx.stroke();
        }
    } else {
        const p = gameToCanvas(z.x - z.w/2, z.z + z.h/2);
        ctx.fillRect(p.x, p.y, pw, ph);
        if (isHovered) {
            ctx.strokeStyle = '#fff'; ctx.lineWidth = 2;
            ctx.strokeRect(p.x, p.y, pw, ph);
        }
        if (mapScale > 0.5 && pw > 30 && ph > 15) {
            ctx.fillStyle = 'rgba(255,255,255,0.8)';
            ctx.font = '9px sans-serif'; ctx.textAlign = 'center';
            ctx.fillText(z.name.length > 20 ? z.label : z.name, p.x + pw/2, p.y + ph/2 + 3);
            ctx.textAlign = 'left';
        }
    }
}

function drawLocation(loc) {
    const p = gameToCanvas(loc.x, loc.z);
    ctx.beginPath(); ctx.arc(p.x, p.y, 12, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(0,0,0,0.6)'; ctx.fill();
    ctx.strokeStyle = '#4fc3f7'; ctx.lineWidth = 2; ctx.stroke();
    ctx.font = '14px sans-serif'; ctx.textAlign = 'center';
    ctx.fillText(loc.icon || '📍', p.x, p.y + 5);
    ctx.font = '10px sans-serif'; ctx.fillStyle = '#fff';
    ctx.fillText(loc.name, p.x, p.y - 16); ctx.textAlign = 'left';
}

function drawLandingSpot(ls) {
    if (!visibleTypes['landing_spot']) return;
    const p = gameToCanvas(ls.x, ls.z);
    ctx.beginPath();
    ctx.arc(p.x, p.y, 6, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(255,152,0,0.6)'; ctx.fill();
    ctx.strokeStyle = '#ff9800'; ctx.lineWidth = 1.5; ctx.stroke();
    ctx.fillStyle = '#fff'; ctx.font = '9px sans-serif'; ctx.textAlign = 'center';
    ctx.fillText('⚓', p.x, p.y + 3);
    if (mapScale > 0.3) {
        ctx.fillStyle = 'rgba(255,152,0,0.8)'; ctx.font = '8px sans-serif';
        ctx.fillText(ls.name, p.x, p.y - 10);
    }
    ctx.textAlign = 'left';
}

function drawFishingZone(fz) {
    if (!visibleTypes['fishing_zone']) return;
    const pw = fz.w * mapScale, ph = fz.h * mapScale;
    const p = gameToCanvas(fz.x - fz.w/2, fz.z + fz.h/2);
    ctx.fillStyle = 'rgba(76,175,80,0.2)';
    ctx.fillRect(p.x, p.y, pw, ph);
    ctx.strokeStyle = 'rgba(76,175,80,0.6)'; ctx.lineWidth = 1;
    ctx.setLineDash([4, 4]);
    ctx.strokeRect(p.x, p.y, pw, ph);
    ctx.setLineDash([]);
    if (mapScale > 0.3 && pw > 20) {
        ctx.fillStyle = 'rgba(76,175,80,0.9)'; ctx.font = '9px sans-serif'; ctx.textAlign = 'center';
        ctx.fillText(fz.name, p.x + pw/2, p.y + ph/2 + 3);
        ctx.textAlign = 'left';
    }
}

function drawExitZone(ez) {
    if (!visibleTypes['exit_zone']) return;
    const pw = ez.w * mapScale, ph = ez.h * mapScale;
    const p = gameToCanvas(ez.x - ez.w/2, ez.z + ez.h/2);
    ctx.fillStyle = 'rgba(244,67,54,0.2)';
    ctx.fillRect(p.x, p.y, pw, ph);
    ctx.strokeStyle = 'rgba(244,67,54,0.6)'; ctx.lineWidth = 1;
    ctx.setLineDash([4, 4]);
    ctx.strokeRect(p.x, p.y, pw, ph);
    ctx.setLineDash([]);
    if (mapScale > 0.3 && pw > 20) {
        ctx.fillStyle = 'rgba(244,67,54,0.9)'; ctx.font = '9px sans-serif'; ctx.textAlign = 'center';
        ctx.fillText(ez.name, p.x + pw/2, p.y + ph/2 + 3);
        ctx.textAlign = 'left';
    }
}

function drawTeleportPoint(tp) {
    if (!visibleTypes['teleport_point']) return;
    const p = gameToCanvas(tp.x, tp.z);
    // Outer ring
    ctx.beginPath();
    ctx.arc(p.x, p.y, 8, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(233,30,99,0.4)'; ctx.fill();
    ctx.strokeStyle = '#e91e63'; ctx.lineWidth = 2; ctx.stroke();
    // Inner dot
    ctx.beginPath();
    ctx.arc(p.x, p.y, 3, 0, Math.PI * 2);
    ctx.fillStyle = '#e91e63'; ctx.fill();
    // Name label
    ctx.fillStyle = 'rgba(233,30,99,0.95)'; ctx.font = 'bold 10px sans-serif'; ctx.textAlign = 'center';
    ctx.fillText(tp.name, p.x, p.y - 13);
    ctx.textAlign = 'left';
}

function hexToRGBA(hex, alpha) {
    const r = parseInt(hex.slice(1,3), 16);
    const g = parseInt(hex.slice(3,5), 16);
    const b = parseInt(hex.slice(5,7), 16);
    return `rgba(${r},${g},${b},${alpha})`;
}

function drawPins() {
    for (let i = 0; i < pins.length; i++) {
        const pin = pins[i];
        const p = gameToCanvas(pin.x, pin.z);
        ctx.beginPath(); ctx.arc(p.x, p.y, 10, 0, Math.PI * 2);
        ctx.fillStyle = hexToRGBA(pin.color, 0.8); ctx.fill();
        ctx.strokeStyle = '#fff'; ctx.lineWidth = 2; ctx.stroke();
        ctx.fillStyle = '#fff'; ctx.font = 'bold 10px monospace';
        ctx.textAlign = 'center'; ctx.fillText(i + 1, p.x, p.y + 3.5);
        ctx.fillStyle = 'rgba(0,0,0,0.7)'; ctx.font = '10px monospace';
        ctx.fillText(`(${pin.x.toFixed(0)},${pin.z.toFixed(0)})`, p.x, p.y + 22);
        ctx.textAlign = 'left';
        ctx.strokeStyle = hexToRGBA(pin.color, 0.4); ctx.lineWidth = 1;
        ctx.setLineDash([4, 4]);
        ctx.beginPath(); ctx.moveTo(p.x, 0); ctx.lineTo(p.x, canvas.height); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(0, p.y); ctx.lineTo(canvas.width, p.y); ctx.stroke();
        ctx.setLineDash([]);
    }
}

function gotoCoord() {
    const xVal = parseFloat(document.getElementById('goto-x').value);
    const zVal = parseFloat(document.getElementById('goto-z').value);
    if (isNaN(xVal) || isNaN(zVal)) return;
    const color = PIN_COLORS[pins.length % PIN_COLORS.length];
    pins.push({ x: xVal, z: zVal, color });
    const target = gameToCanvas(xVal, zVal);
    mapOffsetX += canvas.width / 2 - target.x;
    mapOffsetY += canvas.height / 2 - target.y;
    draw();
    updatePinList();
}

function removePin(idx) {
    pins.splice(idx, 1);
    draw();
    updatePinList();
}

function focusPin(idx) {
    const pin = pins[idx];
    const target = gameToCanvas(pin.x, pin.z);
    mapOffsetX += canvas.width / 2 - target.x;
    mapOffsetY += canvas.height / 2 - target.y;
    draw();
}

function clearPins() {
    pins = [];
    draw();
    updatePinList();
}

function updatePinList() {
    const list = document.getElementById('pin-list');
    if (pins.length === 0) { list.innerHTML = ''; return; }
    list.innerHTML = pins.map((pin, i) =>
        `<div class="pin-item" onclick="focusPin(${i})">` +
        `<span class="pin-dot" style="background:${pin.color}"></span>` +
        `<span>#${i+1} (${pin.x.toFixed(0)}, ${pin.z.toFixed(0)})</span>` +
        `<span class="pin-del" onclick="event.stopPropagation();removePin(${i})">✕</span></div>`
    ).join('');
}

// ===================== INTERACTION =====================
canvas.addEventListener('wheel', e => {
    e.preventDefault();
    const factor = e.deltaY > 0 ? 0.9 : 1.1;
    const rect = canvas.getBoundingClientRect();
    const mx = e.clientX - rect.left, my = e.clientY - rect.top;
    const gp = canvasToGame(mx, my);
    mapScale *= factor; mapScale = Math.max(0.05, Math.min(3, mapScale));
    const np = gameToCanvas(gp.x, gp.z);
    mapOffsetX += mx - np.x; mapOffsetY += my - np.y;
    draw();
});

canvas.addEventListener('mousedown', e => {
    dragging = true; dragStartX = e.clientX; dragStartY = e.clientY;
});

canvas.addEventListener('mousemove', e => {
    if (dragging) {
        mapOffsetX += e.clientX - dragStartX; mapOffsetY += e.clientY - dragStartY;
        dragStartX = e.clientX; dragStartY = e.clientY; draw(); return;
    }
    if (!MAP_DATA) return;
    const rect = canvas.getBoundingClientRect();
    const mx = e.clientX - rect.left, my = e.clientY - rect.top;
    const gp = canvasToGame(mx, my);
    document.getElementById('coords').textContent = `X: ${gp.x.toFixed(0)}  Z: ${gp.z.toFixed(0)}  ↻ ${mapRotation}°`;
    let found = null;
    for (const z of MAP_DATA.zones) {
        if (!visibleTypes[z.type]) continue;
        const isPoint = z.w <= 1.5 && z.h <= 1.5;
        if (isPoint) {
            const hitR = 8 / mapScale;
            if (Math.abs(gp.x - z.x) <= hitR && Math.abs(gp.z - z.z) <= hitR) found = z;
        } else {
            if (gp.x >= z.x - z.w/2 && gp.x <= z.x + z.w/2 &&
                gp.z >= z.z - z.h/2 && gp.z <= z.z + z.h/2) found = z;
        }
    }
    if (found !== hoveredZone) { hoveredZone = found; draw(); }
    if (found) {
        tooltip.style.display = 'block';
        tooltip.style.left = (e.clientX + 15) + 'px';
        tooltip.style.top = (e.clientY - 10) + 'px';
        tooltip.querySelector('.tt-name').textContent = found.name;
        tooltip.querySelector('.tt-type').textContent = found.label;
        tooltip.querySelector('.tt-pos').textContent = `坐标: (${found.x.toFixed(0)}, ${found.z.toFixed(0)})`;
        tooltip.querySelector('.tt-size').textContent = `范围: ${found.w.toFixed(0)} × ${found.h.toFixed(0)}m`;
    } else { tooltip.style.display = 'none'; }
});

canvas.addEventListener('mouseup', () => { dragging = false; });
canvas.addEventListener('mouseleave', () => { dragging = false; tooltip.style.display = 'none'; hoveredZone = null; draw(); });

function zoomIn() { mapScale *= 1.3; mapScale = Math.min(3, mapScale); draw(); }
function zoomOut() { mapScale *= 0.7; mapScale = Math.max(0.05, mapScale); draw(); }
function resetView() { mapScale = 0.4; mapOffsetX = 0; mapOffsetY = 0; mapRotation = 0; draw(); }
function rotateMap(deg) { mapRotation = (mapRotation + deg) % 360; draw(); }

// ===================== SIDEBAR =====================
function initSidebar() {
    if (!MAP_DATA) return;
    // Dynamic title
    document.getElementById('map-title').textContent = MAP_DATA.pond_name || '';
    document.getElementById('map-subtitle').textContent = (MAP_DATA.pond_name_cn || '') + ' — 热点地图';

    const typeCounts = {};
    for (const z of MAP_DATA.zones) {
        typeCounts[z.type] = (typeCounts[z.type] || 0) + 1;
        visibleTypes[z.type] = true;
    }
    visibleTypes['trail'] = false;
    visibleTypes['shoreline'] = false;

    const legendDiv = document.getElementById('legend');
    legendDiv.innerHTML = '<h3>图层控制</h3>';
    for (const t of (MAP_DATA.typeOrder || [])) {
        if (!(t in typeCounts)) continue;
        if (t === 'shoreline') continue;
        const z0 = MAP_DATA.zones.find(z => z.type === t);
        const item = document.createElement('label');
        item.className = 'legend-item';
        item.innerHTML = `
            <input type="checkbox" ${visibleTypes[t] ? 'checked' : ''} data-type="${t}">
            <span class="legend-color" style="background:${z0.color}"></span>
            <span>${z0.label}</span>
            <span class="legend-count">${typeCounts[t]}</span>
        `;
        item.querySelector('input').addEventListener('change', e => {
            visibleTypes[t] = e.target.checked; draw();
        });
        legendDiv.appendChild(item);
    }

    // Extra layers
    const extraLayers = [
        {key: 'landing_spot', label: '上岸点 ⚓', color: '#ff9800', data: MAP_DATA.landingSpots},
        {key: 'fishing_zone', label: '钓鱼区域', color: '#4caf50', data: MAP_DATA.fishingZones},
        {key: 'exit_zone', label: '出口区域', color: '#f44336', data: MAP_DATA.exitZones},
        {key: 'teleport_point', label: '传送点 📍', color: '#e91e63', data: MAP_DATA.teleportPoints},
    ];
    for (const el of extraLayers) {
        if (!el.data || el.data.length === 0) continue;
        visibleTypes[el.key] = true;
        const item = document.createElement('label');
        item.className = 'legend-item';
        item.innerHTML = `
            <input type="checkbox" checked data-type="${el.key}">
            <span class="legend-color" style="background:${el.color}"></span>
            <span>${el.label}</span>
            <span class="legend-count">${el.data.length}</span>
        `;
        item.querySelector('input').addEventListener('change', e => {
            visibleTypes[el.key] = e.target.checked; draw();
        });
        legendDiv.appendChild(item);
    }

    const fishDiv = document.getElementById('fish-list');
    fishDiv.innerHTML = '<h3>鱼种列表 (' + (MAP_DATA.fish || []).length + '种)</h3>';
    for (const f of (MAP_DATA.fish || [])) {
        const ranks = f.ranks || [];
        const hasUnique = ranks.includes('Unique');
        const hasTrophy = ranks.includes('Trophy');
        const item = document.createElement('div');
        item.className = 'fish-item';
        item.innerHTML = `
            <span class="${hasUnique ? 'fish-unique' : (hasTrophy ? 'fish-trophy' : '')}">${(typeof FISH_EN_CN !== 'undefined' && FISH_EN_CN[f.name]) || f.name}</span>
            <span class="fish-ranks">${ranks.map(r => r === 'Unique' ? '★U' : r === 'Trophy' ? 'T' : r[0]).join(' ')}</span>
        `;
        fishDiv.appendChild(item);
    }

    document.getElementById('search-box').addEventListener('input', e => {
        mapSearchTerm = e.target.value.toLowerCase(); draw();
    });

    ['goto-x', 'goto-z'].forEach(id => {
        document.getElementById(id).addEventListener('keydown', e => {
            if (e.key === 'Enter') gotoCoord();
        });
    });
}

// ===================== INIT =====================
function autoFit() {
    if (!MAP_DATA || !MAP_DATA.zones || MAP_DATA.zones.length === 0) return;
    let minX = Infinity, maxX = -Infinity, minZ = Infinity, maxZ = -Infinity;
    for (const z of MAP_DATA.zones) {
        minX = Math.min(minX, z.x - z.w/2); maxX = Math.max(maxX, z.x + z.w/2);
        minZ = Math.min(minZ, z.z - z.h/2); maxZ = Math.max(maxZ, z.z + z.h/2);
    }
    const dataW = maxX - minX, dataH = maxZ - minZ;
    if (dataW === 0 || dataH === 0) return;
    mapScale = Math.min(canvas.width * 0.8 / dataW, canvas.height * 0.8 / dataH);
    const center = gameToCanvas((minX + maxX) / 2, (minZ + maxZ) / 2);
    mapOffsetX += canvas.width / 2 - center.x;
    mapOffsetY += canvas.height / 2 - center.y;
}

function loadMap(pondId) {
    mapScale = 0.4;
    mapOffsetX = 0;
    mapOffsetY = 0;
    mapRotation = 0;
    hoveredZone = null;
    pins = [];

    const old = document.getElementById('map-data-script');
    if (old) old.remove();

    const script = document.createElement('script');
    script.id = 'map-data-script';
    script.src = `maps/data/${pondId}.js`;
    script.onload = function() {
        _waterCanvas = null;
        document.title = `Fishing Planet - ${(MAP_DATA.pond_name_cn || MAP_DATA.pond_name || pondId)} 热点地图`;
        initSidebar();
        resize();
        autoFit();
        draw();
    };
    script.onerror = function() {
        document.getElementById('map-title').textContent = '加载失败';
        document.getElementById('map-subtitle').textContent = '找不到地图数据: ' + pondId;
    };
    document.head.appendChild(script);
}

// Boot
(function boot() {
    if (typeof MAP_DATA === 'object' && MAP_DATA !== null) {
        _waterCanvas = null;
        document.title = `Fishing Planet - ${(MAP_DATA.pond_name_cn || MAP_DATA.pond_name || '')} 热点地图`;
        initSidebar();
        resize();
        autoFit();
        draw();
        return;
    }
    var hash = window.location.hash.slice(1);
    var params = new URLSearchParams(window.location.search);
    var pondId = hash || params.get('id');
    if (pondId) {
        loadMap(pondId);
    }
})();
