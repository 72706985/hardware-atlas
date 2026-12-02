/* 基础电路与 PCB 设计图谱 · 主程序（零依赖，双击 pcb.html 即可离线打开） */
(() => {
  'use strict';
  const { PCBS, PCB_CATS, PCB_TIERS, PCB_VOLTS, PCB_ART } = window;

  PCBS.forEach((p, i) => { p.id = 'p' + i; });
  const catOf = (k) => PCB_CATS[k] || { label: k, color: '#999', order: 99 };
  const tierOf = (k) => PCB_TIERS[k] || { label: '其他', order: 99 };
  const voltOf = (k) => PCB_VOLTS[k] || { label: k, order: 99 };
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));

  // ---------- 4 种分支方式 ----------
  const catLevel = (x) => ({ k: 'c:' + x.c, label: catOf(x.c).label, kind: 'cat', ref: x.c, order: catOf(x.c).order });
  const MODES = {
    cat: {
      label: '基础电路与 PCB',
      levels: [catLevel, (x) => ({ k: 's:' + x.sub, label: x.sub, kind: 'sub', ref: x.c + '|' + x.sub })],
    },
    tier: {
      label: '学习阶段',
      levels: [(x) => ({ k: 't:' + x.tier, label: tierOf(x.tier).label, kind: 'tier', ref: x.tier, order: tierOf(x.tier).order }), catLevel],
    },
    volt: {
      label: '电压域',
      levels: [(x) => ({ k: 'v:' + x.volt, label: voltOf(x.volt).label, kind: 'volt', ref: x.volt, order: voltOf(x.volt).order }), catLevel],
    },
    chip: {
      label: '核心芯片',
      levels: [catLevel, (x) => ({ k: 'ch:' + x.chip, label: x.chip, kind: 'chip', ref: x.chip })],
    },
  };
  const KIND_LABEL = { root: '全部', cat: '电路分类', sub: '子类', tier: '学习阶段', volt: '电压域', chip: '核心芯片' };

  // ---------- 状态 ----------
  let mode = 'cat';
  let onlyHot = false;
  let tree = null;
  let nodeIndex = new Map();
  let leafByPcb = new Map();
  let expanded = new Set(['R']);
  let selectedId = null;
  const view = { x: 40, y: 0, k: 1 };

  // ---------- DOM ----------
  const $ = (s) => document.querySelector(s);
  const svg = $('#tree'), viewport = $('#viewport'), linksG = $('#links'), nodesG = $('#nodes');
  const panel = $('#panel'), panelBody = $('#panelBody');
  const SVGNS = 'http://www.w3.org/2000/svg';
  const svgEl = (tag, attrs = {}) => { const e = document.createElementNS(SVGNS, tag); for (const k in attrs) e.setAttribute(k, attrs[k]); return e; };

  // ---------- 构建树 ----------
  function build() {
    const m = MODES[mode];
    const list = PCBS.filter((x) => !onlyHot || x.hot);
    nodeIndex = new Map();
    leafByPcb = new Map();
    const root = { id: 'R', label: m.label, kind: 'root', children: [], parent: null, count: 0 };
    nodeIndex.set('R', root);
    for (const x of list) {
      let p = root;
      for (const fn of m.levels) {
        const g = fn(x);
        const id = p.id + '/' + g.k;
        let n = nodeIndex.get(id);
        if (!n) {
          n = { id, label: g.label, kind: g.kind, ref: g.ref, order: g.order, children: [], parent: p, count: 0 };
          nodeIndex.set(id, n);
          p.children.push(n);
        }
        p = n;
      }
      const leaf = { id: p.id + '/#' + x.id, label: x.n, kind: 'leaf', item: x, parent: p, count: 1 };
      p.children.push(leaf);
      nodeIndex.set(leaf.id, leaf);
      leafByPcb.set(x.id, leaf);
    }
    (function finish(n) {
      if (n.kind === 'leaf') return 1;
      n.count = n.children.reduce((s, c) => s + finish(c), 0);
      n.children.sort((a, b) => {
        if (a.kind === 'leaf' && b.kind === 'leaf') return (a.item.tier - b.item.tier) || a.label.localeCompare(b.label, 'zh');
        if (a.order != null && b.order != null) return a.order - b.order;
        return b.count - a.count || a.label.localeCompare(b.label, 'zh');
      });
      return n.count;
    })(root);
    tree = root;
  }

  // ---------- 测量与布局 ----------
  const ctx = document.createElement('canvas').getContext('2d');
  const FONT = getComputedStyle(document.body).fontFamily;
  const tw = (s, size = 13, weight = 400) => { ctx.font = `${weight} ${size}px ${FONT}`; return ctx.measureText(s).width; };
  const H = 26, DY = 36, GAP = 60;
  function measure(n) {
    if (n.w) return n.w;
    const bold = n.kind === 'leaf' ? 400 : n.kind === 'root' ? 700 : 600;
    n.tw = tw(n.label, 13, bold);
    let w = 12;
    if (n.kind === 'leaf') {
      w += 14 + n.tw + 8 + tw(n.item.chip, 11);
      if (n.item.hot) w += 16;
      w += 12;
    } else {
      w += n.tw + 7 + tw(String(n.count), 11) + 30;
    }
    return (n.w = Math.ceil(w));
  }

  function layout() {
    const vis = [];
    let i = 0;
    (function rec(n, d) {
      n.depth = d;
      vis.push(n);
      const open = n.kind !== 'leaf' && expanded.has(n.id) && n.children.length;
      if (open) {
        n.children.forEach((c) => rec(c, d + 1));
        n.y = (n.children[0].y + n.children[n.children.length - 1].y) / 2;
      } else {
        n.y = i++ * DY;
      }
    })(tree, 0);
    const maxW = [];
    vis.forEach((n) => { maxW[n.depth] = Math.max(maxW[n.depth] || 0, measure(n)); });
    const colX = [0];
    for (let d = 1; d < maxW.length; d++) colX[d] = colX[d - 1] + maxW[d - 1] + GAP;
    vis.forEach((n) => { n.x = colX[n.depth]; });
    return vis;
  }

  // ---------- 渲染 ----------
  const nodeEls = new Map(), linkEls = new Map();
  let anim = 0, lastVis = [];

  function createNode(n) {
    const g = svgEl('g', { class: 'node ' + (n.kind === 'leaf' ? 'leaf' : 'group') + (n.kind === 'root' ? ' root' : '') });
    g.appendChild(svgEl('rect', { x: 0, y: -H / 2, width: n.w, height: H, rx: H / 2 }));
    let x = 12;
    if (n.kind === 'leaf') {
      g.appendChild(svgEl('circle', { cx: x + 3, cy: 0, r: 4, fill: catOf(n.item.c).color }));
      x += 14;
    }
    const t = svgEl('text', { x, y: 0, dy: '0.35em', class: 'lbl' });
    t.textContent = n.label;
    g.appendChild(t);
    x += n.tw + (n.kind === 'leaf' ? 8 : 7);
    if (n.kind === 'leaf') {
      const ch = svgEl('text', { x, y: 0, dy: '0.35em', class: 'yr' });
      ch.textContent = n.item.chip;
      g.appendChild(ch);
      if (n.item.hot) {
        const s = svgEl('text', { x: x + tw(n.item.chip, 11) + 4, y: 0, dy: '0.35em', class: 'star' });
        s.textContent = '★';
        g.appendChild(s);
      }
    } else {
      const c = svgEl('text', { x, y: 0, dy: '0.35em', class: 'cnt' });
      c.textContent = n.count;
      g.appendChild(c);
      const tg = svgEl('text', { x: n.w - 14, y: 0, dy: '0.36em', class: 'tg' });
      g.appendChild(tg);
      g._tg = tg;
    }
    g.addEventListener('click', (e) => { e.stopPropagation(); if (!dragMoved) onNodeClick(n.id); });
    return g;
  }

  function render(anchorId) {
    const vis = layout();
    const seen = new Set(), from = new Map();
    const anchorBefore = anchorId && nodeEls.get(anchorId) && nodeEls.get(anchorId)._pos ? { ...nodeEls.get(anchorId)._pos } : null;

    for (const n of vis) {
      let el = nodeEls.get(n.id);
      if (!el) { el = createNode(n); el._new = true; nodeEls.set(n.id, el); nodesG.appendChild(el); }
      n.el = el;
      el.classList.toggle('open', n.kind !== 'leaf' && expanded.has(n.id) && n.children.length > 0);
      el.classList.toggle('sel', n.id === selectedId);
      if (el._tg) el._tg.textContent = expanded.has(n.id) ? '−' : '+';
      let p = el._new ? null : el._pos;
      if (!p) {
        let a = n.parent;
        while (a) { const ae = nodeEls.get(a.id); if (ae && !ae._new && ae._pos) { p = ae._pos; break; } a = a.parent; }
        if (!p) p = { x: n.x, y: n.y };
        el.style.opacity = 0;
      }
      from.set(n.id, { ...p });
      seen.add(n.id);
      if (n.parent) {
        let l = linkEls.get(n.id);
        if (!l) { l = svgEl('path', { class: 'link' }); linkEls.set(n.id, l); linksG.appendChild(l); }
        n.link = l;
      }
    }
    for (const [id, el] of nodeEls) if (!seen.has(id)) { el.remove(); nodeEls.delete(id); }
    for (const [id, l] of linkEls) if (!seen.has(id)) { l.remove(); linkEls.delete(id); }
    vis.forEach((n) => { n.el._new = false; });
    lastVis = vis;

    if (anchorBefore) {
      const a = nodeIndex.get(anchorId);
      animateView({ x: view.x - (a.x - anchorBefore.x) * view.k, y: view.y - (a.y - anchorBefore.y) * view.k, k: view.k });
    }

    cancelAnimationFrame(anim);
    const t0 = performance.now(), D = 340;
    const step = (now) => {
      const t = Math.min(1, (now - t0) / D), e = 1 - Math.pow(1 - t, 3);
      for (const n of vis) {
        const f = from.get(n.id);
        n.cx = f.x + (n.x - f.x) * e;
        n.cy = f.y + (n.y - f.y) * e;
        n.el._pos = { x: n.cx, y: n.cy };
        n.el.setAttribute('transform', `translate(${n.cx},${n.cy})`);
        if (n.el.style.opacity !== '') n.el.style.opacity = t < 1 ? e : '';
      }
      for (const n of vis) {
        if (!n.parent) continue;
        const p = n.parent, x1 = p.cx + p.w, y1 = p.cy, x2 = n.cx, y2 = n.cy, mx = (x1 + x2) / 2;
        n.link.setAttribute('d', `M${x1},${y1}C${mx},${y1} ${mx},${y2} ${x2},${y2}`);
      }
      if (t < 1) anim = requestAnimationFrame(step);
    };
    anim = requestAnimationFrame(step);
  }

  function resetTree() {
    nodeEls.forEach((el) => el.remove()); linkEls.forEach((l) => l.remove());
    nodeEls.clear(); linkEls.clear();
  }

  // ---------- 视图（平移/缩放） ----------
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const applyView = () => viewport.setAttribute('transform', `translate(${view.x},${view.y}) scale(${view.k})`);
  let viewAnim = 0;
  function animateView(to, D = 360) {
    cancelAnimationFrame(viewAnim);
    const v0 = { ...view }, t0 = performance.now();
    const step = (now) => {
      const t = Math.min(1, (now - t0) / D), e = 1 - Math.pow(1 - t, 3);
      view.x = v0.x + (to.x - v0.x) * e; view.y = v0.y + (to.y - v0.y) * e; view.k = v0.k + (to.k - v0.k) * e;
      applyView();
      if (t < 1) viewAnim = requestAnimationFrame(step);
    };
    viewAnim = requestAnimationFrame(step);
  }
  function fit(animate = true) {
    if (!lastVis.length) return;
    let x0 = Infinity, x1 = -Infinity, y0 = Infinity, y1 = -Infinity;
    for (const n of lastVis) { x0 = Math.min(x0, n.x); x1 = Math.max(x1, n.x + n.w); y0 = Math.min(y0, n.y - H); y1 = Math.max(y1, n.y + H); }
    const r = svg.getBoundingClientRect(), pad = 50;
    const k = clamp(Math.min((r.width - pad * 2) / (x1 - x0), (r.height - pad * 2 - 40) / (y1 - y0)), 0.3, 1.15);
    const bw = (x1 - x0) * k, bh = (y1 - y0) * k;
    const to = {
      k,
      x: bw < r.width - pad * 2 ? (r.width - bw) / 2 - x0 * k : pad - x0 * k,
      y: bh < r.height - pad * 2 ? (r.height - bh) / 2 - y0 * k + 10 : pad + 40 - y0 * k,
    };
    if (animate) animateView(to); else { Object.assign(view, to); applyView(); }
  }
  function centerOn(n) {
    const r = svg.getBoundingClientRect();
    const k = Math.max(view.k, 0.85);
    animateView({ k, x: r.width * 0.45 - (n.x + n.w / 2) * k, y: r.height / 2 - n.y * k });
  }
  function zoomBy(f, cx, cy) {
    const r = svg.getBoundingClientRect();
    if (cx == null) { cx = r.width / 2; cy = r.height / 2; }
    const k = clamp(view.k * f, 0.2, 3);
    view.x = cx - ((cx - view.x) * k) / view.k;
    view.y = cy - ((cy - view.y) * k) / view.k;
    view.k = k; applyView();
  }

  const pointers = new Map();
  let drag = null, pinch = null, dragMoved = false;
  svg.addEventListener('wheel', (e) => {
    e.preventDefault(); cancelAnimationFrame(viewAnim);
    const r = svg.getBoundingClientRect();
    zoomBy(Math.exp(-e.deltaY * (e.ctrlKey ? 0.01 : 0.0016)), e.clientX - r.left, e.clientY - r.top);
  }, { passive: false });
  svg.addEventListener('pointerdown', (e) => {
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (pointers.size === 1) { drag = { x: e.clientX, y: e.clientY, vx: view.x, vy: view.y }; dragMoved = false; }
    else if (pointers.size === 2) {
      const [a, b] = [...pointers.values()], r = svg.getBoundingClientRect();
      pinch = { d: Math.hypot(a.x - b.x, a.y - b.y), cx: (a.x + b.x) / 2 - r.left, cy: (a.y + b.y) / 2 - r.top, k: view.k, vx: view.x, vy: view.y };
      drag = null; dragMoved = true;
    }
  });
  window.addEventListener('pointermove', (e) => {
    if (!pointers.has(e.pointerId)) return;
    pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (pinch && pointers.size >= 2) {
      const [a, b] = [...pointers.values()];
      const k = clamp((pinch.k * Math.hypot(a.x - b.x, a.y - b.y)) / pinch.d, 0.2, 3);
      const wx = (pinch.cx - pinch.vx) / pinch.k, wy = (pinch.cy - pinch.vy) / pinch.k;
      view.k = k; view.x = pinch.cx - wx * k; view.y = pinch.cy - wy * k; applyView();
    } else if (drag) {
      const dx = e.clientX - drag.x, dy = e.clientY - drag.y;
      if (!dragMoved && Math.abs(dx) + Math.abs(dy) > 5) { dragMoved = true; svg.classList.add('dragging'); cancelAnimationFrame(viewAnim); }
      if (dragMoved) { view.x = drag.vx + dx; view.y = drag.vy + dy; applyView(); }
    }
  });
  const endPointer = (e) => {
    if (!pointers.has(e.pointerId)) return;
    pointers.delete(e.pointerId);
    if (pointers.size < 2) pinch = null;
    if (pointers.size === 0) { drag = null; svg.classList.remove('dragging'); setTimeout(() => { dragMoved = false; }, 0); }
  };
  window.addEventListener('pointerup', endPointer);
  window.addEventListener('pointercancel', endPointer);

  // ---------- 交互 ----------
  function onNodeClick(id) {
    const n = nodeIndex.get(id);
    if (!n) return;
    if (n.kind === 'leaf') {
      selectedId = id;
      nodeEls.forEach((el) => el.classList.remove('sel'));
      n.el && n.el.classList.add('sel');
      showPcb(n.item);
      setHash(n.item);
      return;
    }
    if (expanded.has(id)) {
      expanded.delete(id);
    } else {
      expanded.add(id);
      if (n.parent && n.parent.kind !== 'root' && n.children.length && n.children[0].kind === 'leaf') {
        n.parent.children.forEach((s) => { if (s !== n) expanded.delete(s.id); });
      }
    }
    render(id);
    showGroup(n);
  }

  function focusPcb(pid, flash = true) {
    let leaf = leafByPcb.get(pid);
    if (!leaf) {
      onlyHot = false; $('#onlyHot').checked = false;
      build(); resetTree(); expanded = new Set(['R']); updateStats();
      leaf = leafByPcb.get(pid);
      if (!leaf) return;
    }
    for (let a = leaf.parent; a; a = a.parent) expanded.add(a.id);
    selectedId = leaf.id;
    render(); centerOn(leaf);
    if (flash && leaf.el) { leaf.el.classList.remove('flash'); void leaf.el.getBBox(); leaf.el.classList.add('flash'); }
    showPcb(leaf.item);
    setHash(leaf.item);
  }

  function setMode(m) {
    mode = m;
    document.querySelectorAll('#modes button').forEach((b) => b.classList.toggle('active', b.dataset.mode === m));
    const keepSel = selectedId ? nodeIndex.get(selectedId) : null;
    build(); resetTree(); expanded = new Set(['R']); selectedId = null;
    if (keepSel && keepSel.item && leafByPcb.get(keepSel.item.id)) {
      focusPcb(keepSel.item.id, false);
    } else {
      render(); fit(false);
    }
  }

  // ---------- 详情面板 ----------
  const pcbBtn = (x) => `<button data-pid="${x.id}"><i style="background:${catOf(x.c).color}"></i><span>${esc(x.n)}${x.hot ? ' <b style="color:#ffd54f">★</b>' : ''}</span><em>${esc(x.chip)}</em></button>`;
  function openPanel() { panel.classList.add('open'); panel.scrollTop = 0; }

  function showPcb(x) {
    const cat = catOf(x.c);
    const art = PCB_ART[x.art] || PCB_ART.ldo;
    const q = encodeURIComponent(x.q || x.n);
    const sameCat = PCBS.filter((o) => o !== x && o.c === x.c);
    panelBody.innerHTML = `
      <div class="kicker">
        <span class="chip"><i style="background:${cat.color}"></i>${esc(cat.label)}</span>
        <span class="chip">${esc(x.chip)}</span>
        ${x.hot ? '<span class="chip hot">★ 必学基础</span>' : ''}
      </div>
      <h2>${esc(x.n)}</h2>
      <div class="sub">${esc(x.sub)} · ${esc(tierOf(x.tier).label)}</div>
      ${x.img ? `<div class="photo-card" data-zoom="${esc(x.img)}"><img src="${esc(x.img)}" alt="${esc(x.n)}" loading="lazy" onerror="this.closest('.photo-card').style.display='none'"><div class="cap"><span>实板 / 真实 PCB 参考图</span><span>点击放大</span></div></div>` : ''}

      <div class="pcb-stack">
        <div class="pcb-box">${art[0]}<div class="cap"><span>标准原理图拓扑</span><span>Schematic</span></div></div>
        <div class="pcb-box board-view">${art[1]}<div class="cap"><span>PCB 布局布线要点图</span><span>Layout Guide</span></div></div>
      </div>

      ${x.formula ? `<div class="formula-box">${esc(x.formula)}</div>` : ''}

      <dl class="kv">
        <dt>核心芯片</dt><dd>${esc(x.chip)}</dd>
        <dt>电压域</dt><dd>${esc(voltOf(x.volt).label)}</dd>
        <dt>关键规格</dt><dd>${esc(x.s)}</dd>
      </dl>

      <p class="desc">${esc(x.d)}</p>

      ${x.bom && x.bom.length ? `<h3>关键 BOM 物料清单</h3><div class="bom-list">${x.bom.map((b) => `<span class="bom-tag">${esc(b)}</span>`).join('')}</div>` : ''}
      ${x.layout && x.layout.length ? `<h3>PCB Layout 黄金法则</h3><ul class="pros">${x.layout.map((i) => `<li>${esc(i)}</li>`).join('')}</ul>` : ''}
      ${x.pit && x.pit.length ? `<h3>画板避坑指南</h3><ul class="pitfalls">${x.pit.map((i) => `<li>${esc(i)}</li>`).join('')}</ul>` : ''}

      <h3>开源工程与画板参考</h3>
      <div class="btns">
        <a class="primary" href="https://oshwhub.com/search?wd=${q}" target="_blank" rel="noopener">立创开源工程（直接看 PCB）↗</a>
        <a href="${esc(x.u)}" target="_blank" rel="noopener">芯片手册 / 选型 ↗</a>
        <a href="https://search.bilibili.com/all?keyword=${q}%20%E7%94%BB%E6%9D%BF" target="_blank" rel="noopener">B 站画板教程 ↗</a>
      </div>

      ${sameCat.length ? `<h3>同分类其他电路</h3><div class="rel">${sameCat.map((o) => `<button data-pid="${o.id}">${esc(o.n)}</button>`).join('')}</div>` : ''}
      <p class="note">提示：推荐用嘉立创 EDA（专业版）或 KiCad 照着上面的拓扑与 Layout 法则亲自画一遍并免费打样验证，是进步最快的方式！</p>`;
    openPanel();
  }

  function leavesOf(n) {
    const out = [];
    (function rec(cur) { if (cur.kind === 'leaf') out.push(cur.item); else cur.children.forEach(rec); })(n);
    return out.sort((a, b) => a.tier - b.tier || a.n.localeCompare(b.n, 'zh'));
  }

  function showGroup(n) {
    if (n.kind === 'root') { showWelcome(); return; }
    const items = leavesOf(n);
    let desc = '';
    if (n.kind === 'cat') desc = catOf(n.ref).desc || '';
    else if (n.kind === 'tier') desc = tierOf(n.ref).desc || '';
    else if (n.kind === 'volt') desc = voltOf(n.ref).desc || '';
    panelBody.innerHTML = `
      <div class="kicker"><span class="chip">${esc(KIND_LABEL[n.kind] || '')}</span><span class="chip">${items.length} 个电路</span></div>
      <h2>${esc(n.label)}</h2>
      <div class="sub"></div>
      ${desc ? `<p class="desc">${esc(desc)}</p>` : ''}
      <h3>包含的基础电路与 PCB</h3>
      <div class="list">${items.map(pcbBtn).join('')}</div>`;
    openPanel();
  }

  function showWelcome() {
    const hot = PCBS.filter((x) => x.hot);
    panelBody.innerHTML = `<div class="welcome">
      <div class="kicker"><span class="chip">画板入门</span></div>
      <h2>开发板基础电路与 PCB 设计图谱</h2>
      <div class="numbers">
        <div><div class="big">${PCBS.length}</div><small>套经典电路</small></div>
        <div><div class="big">${Object.keys(PCB_CATS).length}</div><small>大模块分类</small></div>
        <div><div class="big">${hot.length}</div><small>套必学基础</small></div>
      </div>
      <p>一块再复杂的开发板，拆开后都是由这些基础积木拼起来的：<b>电源稳压/压降</b>、<b>防反接与锂电充电</b>、<b>MCU 最小系统</b>、<b>下载调试</b>和<b>负载驱动</b>。</p>
      <p>点击任意电路，即可查看<b>原理图拓扑 + PCB 布局布线要点图</b>、核心公式、BOM 物料和避坑指南，并可一键跳转到<b>嘉立创开源广场</b>查看现成的开源 PCB 工程。</p>
      <h3>★ 画第一块板必学电路</h3>
      <div class="list">${hot.map(pcbBtn).join('')}</div>
      <p class="note">建议按顺序练手：Type-C 取电 → AMS1117 稳压 → STM32/ESP32 最小系统 → Buck 宽压降压。</p>
    </div>`;
  }

  panelBody.addEventListener('click', (e) => {
    const z = e.target.closest('[data-zoom]');
    if (z) {
      const lb = document.createElement('div');
      lb.className = 'lightbox';
      lb.innerHTML = `<img src="${esc(z.dataset.zoom)}" alt="">`;
      lb.addEventListener('click', () => lb.remove());
      document.body.appendChild(lb);
      return;
    }
    const t = e.target.closest('[data-pid]');
    if (t) focusPcb(t.dataset.pid);
  });
  $('#closePanel').addEventListener('click', () => panel.classList.remove('open'));

  // ---------- 搜索 ----------
  const input = $('#search'), results = $('#results');
  let hits = [], active = -1;
  function doSearch() {
    const q = input.value.trim().toLowerCase();
    if (!q) { results.classList.remove('show'); return; }
    const terms = q.split(/\s+/);
    hits = PCBS.map((x) => {
      const hay = [x.n, x.q, x.sub, catOf(x.c).label, voltOf(x.volt).label, x.chip, x.s, x.d].join(' ').toLowerCase();
      if (!terms.every((t) => hay.includes(t))) return null;
      const nl = x.n.toLowerCase();
      let s = nl.startsWith(q) ? 100 : nl.includes(q) ? 60 : (x.chip || '').toLowerCase().includes(q) ? 40 : 0;
      if (x.hot) s += 5;
      return { x, s };
    }).filter(Boolean).sort((a, b) => b.s - a.s || a.x.tier - b.x.tier).slice(0, 30).map((o) => o.x);
    active = hits.length ? 0 : -1;
    results.innerHTML = hits.length
      ? hits.map((x, i) => `<div class="r-item${i === 0 ? ' active' : ''}" data-i="${i}"><span class="dot" style="background:${catOf(x.c).color}"></span><div class="r-main"><b>${esc(x.n)}</b><small>${esc(catOf(x.c).label)} · ${esc(x.chip)} · ${esc(x.s)}</small></div></div>`).join('')
      : `<div class="r-empty">没有找到 “${esc(input.value)}”。试试 LDO、Buck、升压、防反接、STM32、ESP32。</div>`;
    results.classList.add('show');
  }
  function pick(i) {
    const x = hits[i];
    if (!x) return;
    results.classList.remove('show'); input.blur(); focusPcb(x.id);
  }
  input.addEventListener('input', doSearch);
  input.addEventListener('focus', () => { if (input.value.trim()) doSearch(); });
  input.addEventListener('keydown', (e) => {
    const items = results.querySelectorAll('.r-item');
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault(); if (!items.length) return;
      active = (active + (e.key === 'ArrowDown' ? 1 : -1) + items.length) % items.length;
      items.forEach((el, i) => el.classList.toggle('active', i === active));
      items[active].scrollIntoView({ block: 'nearest' });
    } else if (e.key === 'Enter') { pick(active); }
    else if (e.key === 'Escape') { results.classList.remove('show'); input.blur(); }
  });
  results.addEventListener('mousedown', (e) => { const it = e.target.closest('.r-item'); if (it) { e.preventDefault(); pick(+it.dataset.i); } });
  document.addEventListener('click', (e) => { if (!e.target.closest('.search-wrap')) results.classList.remove('show'); });
  document.addEventListener('keydown', (e) => {
    if (e.key === '/' && document.activeElement !== input) { e.preventDefault(); input.focus(); input.select(); }
  });

  // ---------- 工具栏 ----------
  document.querySelectorAll('#modes button').forEach((b) => b.addEventListener('click', () => setMode(b.dataset.mode)));
  $('#expandAll').addEventListener('click', () => {
    nodeIndex.forEach((n) => { if (n.kind !== 'leaf') expanded.add(n.id); });
    render(); setTimeout(() => fit(), 30);
  });
  $('#collapseAll').addEventListener('click', () => { expanded = new Set(['R']); selectedId = null; render(); setTimeout(() => fit(), 30); showWelcome(); });
  $('#zoomIn').addEventListener('click', () => zoomBy(1.25));
  $('#zoomOut').addEventListener('click', () => zoomBy(0.8));
  $('#fit').addEventListener('click', () => fit());
  $('#onlyHot').addEventListener('change', (e) => {
    onlyHot = e.target.checked;
    build(); resetTree(); expanded = new Set(['R']);
    if (onlyHot) nodeIndex.forEach((n) => { if (n.kind !== 'leaf') expanded.add(n.id); });
    selectedId = null; updateStats(); render(); fit(false); showWelcome();
  });

  // ---------- 图例 / 统计 / Hash ----------
  $('#legend').innerHTML = Object.entries(PCB_CATS).sort((a, b) => a[1].order - b[1].order)
    .map(([, c]) => `<span><i style="background:${c.color}"></i>${esc(c.label)}</span>`).join('');
  function updateStats() {
    $('#stats').textContent = onlyHot
      ? `必学基础 ${tree.count} 套（共 ${PCBS.length} 套）`
      : `${PCBS.length} 套经典电路 · ${Object.keys(PCB_CATS).length} 大分类`;
  }
  function setHash(x) {
    try { history.replaceState(null, '', '#' + encodeURIComponent(x.n)); } catch (_) {}
  }

  // ---------- 启动 ----------
  build();
  // 默认展开第一层，方便一眼看到所有电路大类与子类
  tree.children.forEach((c) => expanded.add(c.id));
  updateStats();
  render();
  fit(false);
  showWelcome();
  const h = decodeURIComponent(location.hash.slice(1) || '');
  if (h) { const x = PCBS.find((o) => o.n === h); if (x) setTimeout(() => focusPcb(x.id), 50); }
})();
