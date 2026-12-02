/* 开发板族谱 · 主程序（零依赖，双击 index.html 即可离线打开） */
(() => {
  'use strict';
  const { VENDORS, BOARDS, FAMILIES, TYPES, ARCH_GROUPS, ERA_INFO, REGION_INFO } = window;

  // ---------- 数据预处理 ----------
  const archGroup = (a) => {
    for (const g of ARCH_GROUPS) if (g.re.test(a)) return g.name;
    return '其他架构（MIPS / 私有架构等）';
  };
  BOARDS.forEach((b, i) => {
    b.id = 'b' + i;
    b.g = b.g || archGroup(b.a || '');
    b.f = b.f || '其他';
  });
  const byId = new Map(BOARDS.map((b) => [b.id, b]));
  const vName = (k) => (VENDORS[k] ? VENDORS[k].short : k);
  const vFull = (k) => (VENDORS[k] ? VENDORS[k].name : k);
  const typeOf = (t) => TYPES[t] || { label: t, color: '#999', order: 99 };
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  // ---------- 分支方式 ----------
  const vendorLevel = (b) => ({ k: 'v:' + b.v, label: vName(b.v), kind: 'vendor', ref: b.v });
  const MODES = {
    vendor: { label: '全部厂商', levels: [vendorLevel, (b) => ({ k: 'f:' + b.f, label: b.f, kind: 'family', ref: b.v + '|' + b.f })] },
    arch: { label: '内核架构', levels: [(b) => ({ k: 'a:' + b.g, label: b.g, kind: 'arch', ref: b.g, order: ARCH_GROUPS.findIndex((g) => g.name === b.g) }), vendorLevel] },
    type: { label: '产品类型', levels: [(b) => ({ k: 't:' + b.t, label: typeOf(b.t).label, kind: 'type', ref: b.t, order: typeOf(b.t).order }), vendorLevel] },
    era: {
      label: '发布年代',
      levels: [
        (b) => { const d = Math.floor(b.y / 10) * 10; return { k: 'd:' + d, label: d + ' 年代', kind: 'era', ref: d, order: d }; },
        (b) => ({ k: 'y:' + b.y, label: b.y + ' 年', kind: 'year', ref: b.y, order: b.y }),
      ],
    },
    region: {
      label: '国家 / 地区',
      levels: [(b) => { const r = (VENDORS[b.v] || {}).region || '其他'; return { k: 'r:' + r, label: r, kind: 'region', ref: r }; }, vendorLevel],
    },
  };
  const KIND_LABEL = { root: '全部', vendor: '厂商', family: '系列', arch: '内核架构', type: '产品类型', era: '年代', year: '年份', region: '国家 / 地区' };

  // ---------- 状态 ----------
  let mode = 'vendor';
  let onlyHot = false;
  let tree = null;
  let nodeIndex = new Map();
  let leafByBoard = new Map();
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
    const list = BOARDS.filter((b) => !onlyHot || b.hot);
    nodeIndex = new Map();
    leafByBoard = new Map();
    const root = { id: 'R', label: m.label, kind: 'root', children: [], parent: null, count: 0 };
    nodeIndex.set('R', root);
    for (const b of list) {
      let p = root;
      for (const fn of m.levels) {
        const g = fn(b);
        const id = p.id + '/' + g.k;
        let n = nodeIndex.get(id);
        if (!n) {
          n = { id, label: g.label, kind: g.kind, ref: g.ref, order: g.order, children: [], parent: p, count: 0 };
          nodeIndex.set(id, n);
          p.children.push(n);
        }
        p = n;
      }
      const leaf = { id: p.id + '/#' + b.id, label: b.n, kind: 'leaf', b, parent: p, count: 1 };
      p.children.push(leaf);
      nodeIndex.set(leaf.id, leaf);
      leafByBoard.set(b.id, leaf);
    }
    (function finish(n) {
      if (n.kind === 'leaf') return 1;
      n.count = n.children.reduce((s, c) => s + finish(c), 0);
      n.children.sort((a, c) => {
        if (a.kind === 'leaf' && c.kind === 'leaf') return a.b.y - c.b.y || a.label.localeCompare(c.label);
        if (a.order != null && c.order != null) return a.order - c.order;
        return c.count - a.count || a.label.localeCompare(c.label, 'zh');
      });
      return n.count;
    })(root);
    root.label = m.label;
    tree = root;
  }

  // ---------- 文字测量 ----------
  const ctx = document.createElement('canvas').getContext('2d');
  const FONT = getComputedStyle(document.body).fontFamily;
  const tw = (s, size = 13, weight = 400) => { ctx.font = `${weight} ${size}px ${FONT}`; return ctx.measureText(s).width; };
  const H = 24;
  function measure(n) {
    if (n.w) return n.w;
    const bold = n.kind === 'leaf' ? 400 : n.kind === 'root' ? 700 : 600;
    n.tw = tw(n.label, 13, bold);
    let w = 12;
    if (n.kind === 'leaf') {
      w += 14 + n.tw + 8 + tw(String(n.b.y), 11);
      if (n.b.hot) w += 16;
      w += 12;
    } else {
      w += n.tw + 7 + tw(String(n.count), 11) + 30;
    }
    return (n.w = Math.ceil(w));
  }

  // ---------- 布局 ----------
  const DY = 32, GAP = 64;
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
  let anim = 0;
  let lastVis = [];

  function createNode(n) {
    const g = svgEl('g', { class: 'node ' + (n.kind === 'leaf' ? 'leaf' : 'group') + (n.kind === 'root' ? ' root' : '') });
    g.appendChild(svgEl('rect', { x: 0, y: -H / 2, width: n.w, height: H, rx: H / 2 }));
    let x = 12;
    if (n.kind === 'leaf') {
      g.appendChild(svgEl('circle', { cx: x + 3, cy: 0, r: 4, fill: typeOf(n.b.t).color }));
      x += 14;
    }
    const t = svgEl('text', { x, y: 0, dy: '0.35em', class: 'lbl' });
    t.textContent = n.label;
    g.appendChild(t);
    x += n.tw + (n.kind === 'leaf' ? 8 : 7);
    if (n.kind === 'leaf') {
      const y = svgEl('text', { x, y: 0, dy: '0.35em', class: 'yr' });
      y.textContent = n.b.y;
      g.appendChild(y);
      if (n.b.hot) {
        const s = svgEl('text', { x: x + tw(String(n.b.y), 11) + 4, y: 0, dy: '0.35em', class: 'star' });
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
    const seen = new Set();
    const from = new Map();
    const anchorBefore = anchorId && nodeEls.get(anchorId) && nodeEls.get(anchorId)._pos ? { ...nodeEls.get(anchorId)._pos } : null;

    for (const n of vis) {
      let el = nodeEls.get(n.id);
      if (!el) {
        el = createNode(n);
        el._new = true;
        nodeEls.set(n.id, el);
        nodesG.appendChild(el);
      }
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

    // 保持被点击节点在屏幕上的位置不跳动
    if (anchorBefore) {
      const a = nodeIndex.get(anchorId);
      animateView({ x: view.x - (a.x - anchorBefore.x) * view.k, y: view.y - (a.y - anchorBefore.y) * view.k, k: view.k });
    }

    cancelAnimationFrame(anim);
    const t0 = performance.now(), D = 360;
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
    nodeEls.forEach((el) => el.remove());
    linkEls.forEach((l) => l.remove());
    nodeEls.clear();
    linkEls.clear();
  }

  // ---------- 视图（平移/缩放） ----------
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const applyView = () => viewport.setAttribute('transform', `translate(${view.x},${view.y}) scale(${view.k})`);
  let viewAnim = 0;
  function animateView(to, D = 380) {
    cancelAnimationFrame(viewAnim);
    const v0 = { ...view }, t0 = performance.now();
    const step = (now) => {
      const t = Math.min(1, (now - t0) / D), e = 1 - Math.pow(1 - t, 3);
      view.x = v0.x + (to.x - v0.x) * e;
      view.y = v0.y + (to.y - v0.y) * e;
      view.k = v0.k + (to.k - v0.k) * e;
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
    const k = clamp(Math.min((r.width - pad * 2) / (x1 - x0), (r.height - pad * 2 - 40) / (y1 - y0)), 0.25, 1.15);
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
    const k = clamp(view.k * f, 0.15, 3);
    view.x = cx - ((cx - view.x) * k) / view.k;
    view.y = cy - ((cy - view.y) * k) / view.k;
    view.k = k;
    applyView();
  }

  // 拖拽 & 双指缩放
  const pointers = new Map();
  let drag = null, pinch = null, dragMoved = false;
  svg.addEventListener('wheel', (e) => {
    e.preventDefault();
    cancelAnimationFrame(viewAnim);
    const r = svg.getBoundingClientRect();
    zoomBy(Math.exp(-e.deltaY * (e.ctrlKey ? 0.01 : 0.0016)), e.clientX - r.left, e.clientY - r.top);
  }, { passive: false });
  svg.addEventListener('pointerdown', (e) => {
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (pointers.size === 1) {
      drag = { x: e.clientX, y: e.clientY, vx: view.x, vy: view.y };
      dragMoved = false;
    } else if (pointers.size === 2) {
      const [a, b] = [...pointers.values()];
      const r = svg.getBoundingClientRect();
      pinch = { d: Math.hypot(a.x - b.x, a.y - b.y), cx: (a.x + b.x) / 2 - r.left, cy: (a.y + b.y) / 2 - r.top, k: view.k, vx: view.x, vy: view.y };
      drag = null;
      dragMoved = true;
    }
  });
  window.addEventListener('pointermove', (e) => {
    if (!pointers.has(e.pointerId)) return;
    pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (pinch && pointers.size >= 2) {
      const [a, b] = [...pointers.values()];
      const k = clamp((pinch.k * Math.hypot(a.x - b.x, a.y - b.y)) / pinch.d, 0.15, 3);
      const wx = (pinch.cx - pinch.vx) / pinch.k, wy = (pinch.cy - pinch.vy) / pinch.k;
      view.k = k; view.x = pinch.cx - wx * k; view.y = pinch.cy - wy * k;
      applyView();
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
    if (pointers.size === 0) {
      drag = null;
      svg.classList.remove('dragging');
      setTimeout(() => { dragMoved = false; }, 0);
    }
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
      showBoard(n.b);
      setHash(n.b);
      return;
    }
    if (expanded.has(id)) {
      expanded.delete(id);
    } else {
      expanded.add(id);
      // 同级只保留一个展开，避免树过长（根节点除外）
      if (n.parent && n.parent.kind !== 'root' && n.children.length && n.children[0].kind === 'leaf') {
        n.parent.children.forEach((s) => { if (s !== n) expanded.delete(s.id); });
      }
    }
    render(id);
    showGroup(n);
  }

  function focusBoard(bid, flash = true) {
    let leaf = leafByBoard.get(bid);
    if (!leaf) { // 被“只看新手推荐”过滤掉了
      onlyHot = false;
      $('#onlyHot').checked = false;
      build(); resetTree();
      expanded = new Set(['R']);
      leaf = leafByBoard.get(bid);
      if (!leaf) return;
    }
    for (let a = leaf.parent; a; a = a.parent) expanded.add(a.id);
    selectedId = leaf.id;
    render();
    centerOn(leaf);
    if (flash && leaf.el) {
      leaf.el.classList.remove('flash');
      void leaf.el.getBBox();
      leaf.el.classList.add('flash');
    }
    showBoard(leaf.b);
    setHash(leaf.b);
  }

  function setMode(m) {
    mode = m;
    document.querySelectorAll('#modes button').forEach((b) => b.classList.toggle('active', b.dataset.mode === m));
    const keepSel = selectedId ? nodeIndex.get(selectedId) : null;
    build();
    resetTree();
    expanded = new Set(['R']);
    selectedId = null;
    if (keepSel && keepSel.b && leafByBoard.get(keepSel.b.id)) {
      focusBoard(keepSel.b.id, false);
    } else {
      render();
      fit(false);
    }
  }

  // ---------- 详情面板 ----------
  const searchName = (b) => b.q || b.n.replace(/[“”"「」（(].*$/, '').trim();
  const linkBtns = (b) => {
    const q = encodeURIComponent(searchName(b));
    const v = VENDORS[b.v] || {};
    return `<div class="btns">
      <a class="primary" href="${esc(b.u || v.url)}" target="_blank" rel="noopener">官方页面 ↗</a>
      <a href="https://www.bing.com/search?q=${q}%20datasheet" target="_blank" rel="noopener">数据手册</a>
      <a href="https://search.bilibili.com/all?keyword=${q}%20%E6%95%99%E7%A8%8B" target="_blank" rel="noopener">B 站教程</a>
      <a href="https://github.com/search?q=${q}&type=repositories" target="_blank" rel="noopener">GitHub 项目</a>
    </div>`;
  };
  const boardBtn = (b) => `<button data-bid="${b.id}"><i style="background:${typeOf(b.t).color}"></i><span>${esc(b.n)}${b.hot ? ' <b style="color:#ffd54f">★</b>' : ''}</span><em>${b.y}</em></button>`;

  function openPanel() { panel.classList.add('open'); panel.scrollTop = 0; }

  function showBoard(b) {
    const t = typeOf(b.t);
    const fam = BOARDS.filter((x) => x !== b && x.v === b.v && x.f === b.f);
    const sameV = BOARDS.filter((x) => x !== b && x.v === b.v && x.f !== b.f);
    const famDesc = FAMILIES[b.v + '|' + b.f];
    panelBody.innerHTML = `
      <div class="kicker">
        <span class="chip"><i style="background:${t.color}"></i>${esc(t.label)}</span>
        ${b.hot ? '<span class="chip hot">★ 新手推荐</span>' : ''}
        <span class="chip">${b.y} 年</span>
      </div>
      <h2>${esc(b.n)}</h2>
      <div class="sub">${esc(vFull(b.v))} · ${esc(b.f)}</div>
      ${b.img ? `<div class="photo-card" data-zoom="${esc(b.img)}"><img src="${esc(b.img)}" alt="${esc(b.n)}" loading="lazy" onerror="this.closest('.photo-card').style.display='none'"><div class="cap"><span>实物参考图</span><span>点击放大</span></div></div>` : ''}
      <dl class="kv">
        <dt>厂商</dt><dd>${esc(vFull(b.v))}</dd>
        <dt>内核架构</dt><dd>${esc(b.a)}<br><small style="color:var(--dim)">${esc(b.g)}</small></dd>
        <dt>关键规格</dt><dd>${esc(b.s)}</dd>
        <dt>发布年份</dt><dd>${b.y}${b.yNote ? '（' + esc(b.yNote) + '）' : ''}</dd>
      </dl>
      <p class="desc">${esc(b.d)}</p>
      ${b.p && b.p.length ? `<h3>优势亮点</h3><ul class="pros">${b.p.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>` : ''}
      <h3>官网与资料</h3>
      ${linkBtns(b)}
      ${famDesc ? `<h3>关于 ${esc(b.f)}</h3><p class="desc">${esc(famDesc)}</p>` : ''}
      ${fam.length ? `<h3>同系列</h3><div class="rel">${fam.map((x) => `<button data-bid="${x.id}">${esc(x.n)}</button>`).join('')}</div>` : ''}
      ${sameV.length ? `<h3>${esc(vName(b.v))} 的其他产品</h3><div class="rel">${sameV.slice(0, 16).map((x) => `<button data-bid="${x.id}">${esc(x.n)}</button>`).join('')}</div>` : ''}
      <p class="note">年份为首次发布/上市的大致时间；规格以官方数据手册为准。</p>`;
    openPanel();
  }

  function leavesOf(n) {
    const out = [];
    (function rec(x) { if (x.kind === 'leaf') out.push(x.b); else x.children.forEach(rec); })(n);
    return out.sort((a, b) => a.y - b.y);
  }

  function showGroup(n) {
    if (n.kind === 'root') { showWelcome(); return; }
    const items = leavesOf(n);
    let title = n.label, sub = '', desc = '', extra = '';
    if (n.kind === 'vendor') {
      const v = VENDORS[n.ref] || {};
      title = v.name || n.label;
      sub = [v.region, v.founded ? v.founded + ' 年成立' : ''].filter(Boolean).join(' · ');
      desc = v.desc || '';
      if (v.url) extra = `<div class="btns"><a class="primary" href="${esc(v.url)}" target="_blank" rel="noopener">官网 ↗</a></div>`;
    } else if (n.kind === 'family') {
      sub = vFull(n.parent.ref);
      desc = FAMILIES[n.ref] || '';
    } else if (n.kind === 'arch') {
      desc = (ARCH_GROUPS.find((g) => g.name === n.ref) || {}).desc || '';
    } else if (n.kind === 'type') {
      desc = typeOf(n.ref).desc || '';
    } else if (n.kind === 'era') {
      desc = ERA_INFO[n.ref] || '';
    } else if (n.kind === 'region') {
      desc = REGION_INFO[n.ref] || '';
    } else if (n.kind === 'year') {
      sub = (ERA_INFO[Math.floor(n.ref / 10) * 10] || '').split('。')[0];
    }
    const types = {};
    items.forEach((b) => { types[b.t] = (types[b.t] || 0) + 1; });
    panelBody.innerHTML = `
      <div class="kicker"><span class="chip">${esc(KIND_LABEL[n.kind] || '')}</span><span class="chip">${items.length} 款</span></div>
      <h2>${esc(title)}</h2>
      ${sub ? `<div class="sub">${esc(sub)}</div>` : '<div class="sub"></div>'}
      ${desc ? `<p class="desc">${esc(desc)}</p>` : ''}
      ${extra}
      <div class="kicker" style="margin-top:16px">${Object.entries(types).sort((a, b) => typeOf(a[0]).order - typeOf(b[0]).order).map(([t, c]) => `<span class="chip"><i style="background:${typeOf(t).color}"></i>${esc(typeOf(t).label)} ${c}</span>`).join('')}</div>
      <h3>包含的型号</h3>
      <div class="list">${items.map(boardBtn).join('')}</div>`;
    openPanel();
  }

  function showWelcome() {
    const hot = BOARDS.filter((b) => b.hot).sort((a, b) => a.y - b.y);
    const years = BOARDS.map((b) => b.y);
    panelBody.innerHTML = `<div class="welcome">
      <div class="kicker"><span class="chip">欢迎</span></div>
      <h2>未来硬件工程师的开发板地图</h2>
      <div class="numbers">
        <div><div class="big">${BOARDS.length}</div><small>款芯片 / 板卡</small></div>
        <div><div class="big">${Object.keys(VENDORS).length}</div><small>家厂商</small></div>
        <div><div class="big">${Math.max(...years) - Math.min(...years)}</div><small>年历史跨度</small></div>
      </div>
      <p>左侧是一棵可以展开的<b>族谱树</b>。点顶部按钮可以切换分支方式：<b>按厂商</b>、<b>按内核架构</b>、<b>按类型</b>、<b>按年代</b>、<b>按国家/地区</b>。点击分支展开，点击型号查看简介、优势、官网和学习资料。</p>
      <p>不知道从哪开始？下面是 <b style="color:#ffd54f">★ 新手推荐</b> 的入门路线：先 51 / Arduino 理解寄存器和 GPIO，再 STM32 学外设与 RTOS，用 ESP32 做联网项目，最后上树莓派 / Linux 和 FPGA。</p>
      <h3>★ 新手推荐</h3>
      <div class="list">${hot.map(boardBtn).join('')}</div>
      <p class="note">“有史以来所有开发板”数量以万计，这里收录的是各时代最有代表性、最常被学习和使用的型号。想补充？在 data/ 目录下照格式加一行 B({...}) 即可，页面会自动归类。</p>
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
    const t = e.target.closest('[data-bid]');
    if (t) focusBoard(t.dataset.bid);
  });
  $('#closePanel').addEventListener('click', () => panel.classList.remove('open'));

  // ---------- 搜索 ----------
  const input = $('#search'), results = $('#results');
  let hits = [], active = -1;
  function doSearch() {
    const q = input.value.trim().toLowerCase();
    if (!q) { results.classList.remove('show'); return; }
    const terms = q.split(/\s+/);
    hits = BOARDS.map((b) => {
      const hay = [b.n, b.q, b.f, vName(b.v), vFull(b.v), b.v, b.a, b.g, b.s, typeOf(b.t).label, b.y, b.d].join(' ').toLowerCase();
      if (!terms.every((t) => hay.includes(t))) return null;
      const nl = b.n.toLowerCase();
      let s = nl.startsWith(q) ? 100 : nl.includes(q) ? 60 : (b.f || '').toLowerCase().includes(q) ? 30 : 0;
      if (b.hot) s += 5;
      return { b, s };
    }).filter(Boolean).sort((a, c) => c.s - a.s || a.b.y - c.b.y).slice(0, 40).map((x) => x.b);
    active = hits.length ? 0 : -1;
    results.innerHTML = hits.length
      ? hits.map((b, i) => `<div class="r-item${i === 0 ? ' active' : ''}" data-i="${i}"><span class="dot" style="background:${typeOf(b.t).color}"></span><div class="r-main"><b>${esc(b.n)}</b><small>${esc(vName(b.v))} · ${esc(b.a)} · ${esc(b.s)}</small></div><span class="yr">${b.y}</span></div>`).join('')
      : `<div class="r-empty">没有找到 “${esc(input.value)}”。试试厂商名、内核（如 Cortex-M4）或年份。</div>`;
    results.classList.add('show');
  }
  function pick(i) {
    const b = hits[i];
    if (!b) return;
    results.classList.remove('show');
    input.blur();
    focusBoard(b.id);
  }
  input.addEventListener('input', doSearch);
  input.addEventListener('focus', () => { if (input.value.trim()) doSearch(); });
  input.addEventListener('keydown', (e) => {
    const items = results.querySelectorAll('.r-item');
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault();
      if (!items.length) return;
      active = (active + (e.key === 'ArrowDown' ? 1 : -1) + items.length) % items.length;
      items.forEach((x, i) => x.classList.toggle('active', i === active));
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
    build(); resetTree();
    expanded = new Set(['R']);
    if (onlyHot) nodeIndex.forEach((n) => { if (n.kind !== 'leaf') expanded.add(n.id); });
    selectedId = null;
    updateStats();
    render(); fit(false);
    showWelcome();
  });

  // ---------- 图例 / 统计 / Hash ----------
  $('#legend').innerHTML = Object.entries(TYPES).sort((a, b) => a[1].order - b[1].order)
    .map(([, t]) => `<span><i style="background:${t.color}"></i>${esc(t.label)}</span>`).join('');
  function updateStats() {
    $('#stats').textContent = onlyHot
      ? `新手推荐 ${tree.count} 款（共 ${BOARDS.length} 款）`
      : `${BOARDS.length} 款 · ${Object.keys(VENDORS).length} 家厂商`;
  }
  updateStats();

  function setHash(b) {
    try { history.replaceState(null, '', '#' + encodeURIComponent(b.n)); } catch (_) { /* file:// 某些浏览器不允许 */ }
  }
  window.addEventListener('resize', () => {});

  // ---------- 启动 ----------
  build();
  render();
  fit(false);
  showWelcome();
  const h = decodeURIComponent(location.hash.slice(1) || '');
  if (h) { const b = BOARDS.find((x) => x.n === h); if (b) setTimeout(() => focusBoard(b.id), 50); }
})();
