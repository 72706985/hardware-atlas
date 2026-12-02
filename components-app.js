/* 电子元器件图谱 · 主程序（零依赖，双击 components.html 即可离线打开） */
(() => {
  'use strict';
  const { COMPS, CATS, MOUNTS, APPS, TIERS, VENDOR_INFO, COMP_ART } = window;

  COMPS.forEach((c, i) => { c.id = 'c' + i; });
  const catOf = (k) => CATS[k] || { label: k, color: '#999', order: 99 };
  const mountOf = (k) => MOUNTS[k] || { label: k, order: 99 };
  const appOf = (k) => APPS[k] || { label: k, order: 99 };
  const tierOf = (k) => TIERS[k] || { label: '其他', order: 99 };
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));

  // ---------- 5 种分支方式 ----------
  const catLevel = (x) => ({ k: 'c:' + x.c, label: catOf(x.c).label, kind: 'cat', ref: x.c, order: catOf(x.c).order });
  const MODES = {
    cat: {
      label: '全部元器件',
      levels: [catLevel, (x) => ({ k: 's:' + x.sub, label: x.sub, kind: 'sub', ref: x.c + '|' + x.sub })],
    },
    mount: {
      label: '封装 / 安装',
      levels: [(x) => ({ k: 'm:' + x.m, label: mountOf(x.m).label, kind: 'mount', ref: x.m, order: mountOf(x.m).order }), catLevel],
    },
    app: {
      label: '应用场景',
      levels: [(x) => ({ k: 'a:' + x.app, label: appOf(x.app).label, kind: 'app', ref: x.app, order: appOf(x.app).order }), catLevel],
    },
    tier: {
      label: '学习阶段',
      levels: [(x) => ({ k: 't:' + x.tier, label: tierOf(x.tier).label, kind: 'tier', ref: x.tier, order: tierOf(x.tier).order }), catLevel],
    },
    vendor: {
      label: '代表厂商',
      levels: [(x) => ({ k: 'v:' + x.v, label: x.v, kind: 'vendor', ref: x.v }), catLevel],
    },
  };
  const KIND_LABEL = { root: '全部', cat: '大类', sub: '子类', mount: '封装 / 安装', app: '应用场景', tier: '学习阶段', vendor: '代表厂商' };

  // ---------- 状态 ----------
  let mode = 'cat';
  let onlyHot = false;
  let tree = null;
  let nodeIndex = new Map();
  let leafByComp = new Map();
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
    const list = COMPS.filter((x) => !onlyHot || x.hot);
    nodeIndex = new Map();
    leafByComp = new Map();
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
      leafByComp.set(x.id, leaf);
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

  // ---------- 文字测量与布局 ----------
  const ctx = document.createElement('canvas').getContext('2d');
  const FONT = getComputedStyle(document.body).fontFamily;
  const tw = (s, size = 13, weight = 400) => { ctx.font = `${weight} ${size}px ${FONT}`; return ctx.measureText(s).width; };
  const H = 26, DY = 34, GAP = 62;
  function measure(n) {
    if (n.w) return n.w;
    const bold = n.kind === 'leaf' ? 400 : n.kind === 'root' ? 700 : 600;
    n.tw = tw(n.label, 13, bold);
    let w = 12;
    if (n.kind === 'leaf') {
      w += 14 + n.tw + 8 + tw(n.item.sym, 11);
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
      const sym = svgEl('text', { x, y: 0, dy: '0.35em', class: 'yr' });
      sym.textContent = n.item.sym;
      g.appendChild(sym);
      if (n.item.hot) {
        const s = svgEl('text', { x: x + tw(n.item.sym, 11) + 4, y: 0, dy: '0.35em', class: 'star' });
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
    nodeEls.forEach((el) => el.remove());
    linkEls.forEach((l) => l.remove());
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
    const k = clamp(Math.min((r.width - pad * 2) / (x1 - x0), (r.height - pad * 2 - 40) / (y1 - y0)), 0.28, 1.15);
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
    const k = clamp(view.k * f, 0.18, 3);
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
      const k = clamp((pinch.k * Math.hypot(a.x - b.x, a.y - b.y)) / pinch.d, 0.18, 3);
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
      showComp(n.item);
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

  function focusComp(cid, flash = true) {
    let leaf = leafByComp.get(cid);
    if (!leaf) {
      onlyHot = false; $('#onlyHot').checked = false;
      build(); resetTree(); expanded = new Set(['R']); updateStats();
      leaf = leafByComp.get(cid);
      if (!leaf) return;
    }
    for (let a = leaf.parent; a; a = a.parent) expanded.add(a.id);
    selectedId = leaf.id;
    render(); centerOn(leaf);
    if (flash && leaf.el) { leaf.el.classList.remove('flash'); void leaf.el.getBBox(); leaf.el.classList.add('flash'); }
    showComp(leaf.item);
    setHash(leaf.item);
  }

  function setMode(m) {
    mode = m;
    document.querySelectorAll('#modes button').forEach((b) => b.classList.toggle('active', b.dataset.mode === m));
    const keepSel = selectedId ? nodeIndex.get(selectedId) : null;
    build(); resetTree(); expanded = new Set(['R']); selectedId = null;
    if (keepSel && keepSel.item && leafByComp.get(keepSel.item.id)) {
      focusComp(keepSel.item.id, false);
    } else {
      render(); fit(false);
    }
  }

  // ---------- 详情面板 ----------
  const compBtn = (x) => `<button data-cid="${x.id}"><i style="background:${catOf(x.c).color}"></i><span>${esc(x.n)}${x.hot ? ' <b style="color:#ffd54f">★</b>' : ''}</span><em>${esc(x.sym)}</em></button>`;
  function openPanel() { panel.classList.add('open'); panel.scrollTop = 0; }

  function showComp(x) {
    const cat = catOf(x.c);
    const art = COMP_ART[x.art] || COMP_ART.ic;
    const q = encodeURIComponent(x.q || x.n);
    const sameCat = COMPS.filter((o) => o !== x && o.c === x.c);
    panelBody.innerHTML = `
      <div class="kicker">
        <span class="chip"><i style="background:${cat.color}"></i>${esc(cat.label)}</span>
        <span class="chip">位号 ${esc(x.sym)}</span>
        ${x.hot ? '<span class="chip hot">★ 新手必知</span>' : ''}
      </div>
      <h2>${esc(x.n)}</h2>
      <div class="sub">${esc(x.sub)} · ${esc(tierOf(x.tier).label)}</div>
      ${x.img ? `<div class="photo-card" data-zoom="${esc(x.img)}"><img src="${esc(x.img)}" alt="${esc(x.n)}" loading="lazy" onerror="this.closest('.photo-card').style.display='none'"><div class="cap"><span>实物照片</span><span>点击放大</span></div></div>` : ''}

      <div class="visual-card">
        <div class="visual-box">${art[0]}<span>电路原理符号</span></div>
        <div class="visual-box">${art[1]}<span>实物 / 封装外观示意</span></div>
      </div>

      <dl class="kv">
        <dt>封装/安装</dt><dd>${esc(mountOf(x.m).label)}</dd>
        <dt>应用场景</dt><dd>${esc(appOf(x.app).label)}</dd>
        <dt>代表厂商</dt><dd>${esc(x.v)}</dd>
        <dt>关键规格</dt><dd>${esc(x.s)}</dd>
      </dl>

      <p class="desc">${esc(x.d)}</p>

      ${x.p && x.p.length ? `<h3>选型优势</h3><ul class="pros">${x.p.map((i) => `<li>${esc(i)}</li>`).join('')}</ul>` : ''}
      ${x.pit && x.pit.length ? `<h3>工程师避坑指南</h3><ul class="pitfalls">${x.pit.map((i) => `<li>${esc(i)}</li>`).join('')}</ul>` : ''}

      <h3>权威网站与高清实物图</h3>
      <div class="btns">
        <a class="primary" href="https://so.szlcsc.com/global.html?k=${q}" target="_blank" rel="noopener">立创商城（实物图/选型）↗</a>
        <a href="${esc(x.u)}" target="_blank" rel="noopener">官网 / 中文百科 ↗</a>
        <a href="https://www.digikey.cn/zh/products/result?keywords=${q}" target="_blank" rel="noopener">DigiKey 选型 ↗</a>
        <a href="https://www.bing.com/images/search?q=${q}" target="_blank" rel="noopener">高清实物图片 ↗</a>
      </div>

      ${sameCat.length ? `<h3>同大类其他元器件</h3><div class="rel">${sameCat.map((o) => `<button data-cid="${o.id}">${esc(o.n)}</button>`).join('')}</div>` : ''}
      <p class="note">原理符号与封装示意图内嵌于本地，离线随时可看；点击上方链接可直达立创商城、DigiKey 或官网查看高清实物图、3D 封装与数据手册。</p>`;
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
    let desc = '', extra = '';
    if (n.kind === 'cat') desc = catOf(n.ref).desc || '';
    else if (n.kind === 'mount') desc = mountOf(n.ref).desc || '';
    else if (n.kind === 'app') desc = appOf(n.ref).desc || '';
    else if (n.kind === 'tier') desc = tierOf(n.ref).desc || '';
    else if (n.kind === 'vendor' && VENDOR_INFO[n.ref]) {
      desc = VENDOR_INFO[n.ref].desc;
      extra = `<div class="btns"><a class="primary" href="${esc(VENDOR_INFO[n.ref].url)}" target="_blank" rel="noopener">代表厂商官网 ↗</a></div>`;
    }
    panelBody.innerHTML = `
      <div class="kicker"><span class="chip">${esc(KIND_LABEL[n.kind] || '')}</span><span class="chip">${items.length} 类</span></div>
      <h2>${esc(n.label)}</h2>
      <div class="sub"></div>
      ${desc ? `<p class="desc">${esc(desc)}</p>` : ''}
      ${extra}
      <h3>包含的元器件</h3>
      <div class="list">${items.map(compBtn).join('')}</div>`;
    openPanel();
  }

  function showWelcome() {
    const hot = COMPS.filter((x) => x.hot);
    panelBody.innerHTML = `<div class="welcome">
      <div class="kicker"><span class="chip">欢迎</span></div>
      <h2>硬件工程师的电子元器件图谱</h2>
      <div class="numbers">
        <div><div class="big">${COMPS.length}</div><small>类常用元器件</small></div>
        <div><div class="big">${Object.keys(CATS).length}</div><small>大核心分类</small></div>
        <div><div class="big">${hot.length}</div><small>款新手必知</small></div>
      </div>
      <p>左侧是可交互的<b>元器件分类树</b>，覆盖阻容感、半导体、保护与时钟、连接器、接线端子、连接线束、传输口和机电元件。可按<b>类型、封装、应用场景、学习阶段、代表厂商</b>切换分支。</p>
      <p>点击任意元器件，即可查看<b>电路符号 + 实物外观示意</b>、选型优势、常见避坑点，以及直达<b>官网、立创商城实物图、DigiKey 和高清识图</b>的快捷入口。</p>
      <h3>★ 新手必知核心元器件</h3>
      <div class="list">${hot.map(compBtn).join('')}</div>
      <p class="note">想自己补充更多型号？在 comp-data/ 目录下照格式新增一行 C({...}) 即可自动归类。</p>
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
    const t = e.target.closest('[data-cid]');
    if (t) focusComp(t.dataset.cid);
  });
  $('#closePanel').addEventListener('click', () => panel.classList.remove('open'));

  // ---------- 搜索 ----------
  const input = $('#search'), results = $('#results');
  let hits = [], active = -1;
  function doSearch() {
    const q = input.value.trim().toLowerCase();
    if (!q) { results.classList.remove('show'); return; }
    const terms = q.split(/\s+/);
    hits = COMPS.map((x) => {
      const hay = [x.n, x.q, x.sub, catOf(x.c).label, mountOf(x.m).label, appOf(x.app).label, x.v, x.sym, x.s, x.d].join(' ').toLowerCase();
      if (!terms.every((t) => hay.includes(t))) return null;
      const nl = x.n.toLowerCase();
      let s = nl.startsWith(q) ? 100 : nl.includes(q) ? 60 : (x.sub || '').toLowerCase().includes(q) ? 30 : 0;
      if (x.hot) s += 5;
      return { x, s };
    }).filter(Boolean).sort((a, b) => b.s - a.s || a.x.tier - b.x.tier).slice(0, 40).map((o) => o.x);
    active = hits.length ? 0 : -1;
    results.innerHTML = hits.length
      ? hits.map((x, i) => `<div class="r-item${i === 0 ? ' active' : ''}" data-i="${i}"><span class="dot" style="background:${catOf(x.c).color}"></span><div class="r-main"><b>${esc(x.n)}</b><small>${esc(catOf(x.c).label)} · ${esc(x.sub)} · ${esc(x.s)}</small></div><span class="yr">${esc(x.sym)}</span></div>`).join('')
      : `<div class="r-empty">没有找到 “${esc(input.value)}”。试试 MLCC、电感、JST、凤凰端子、Type-C 等。</div>`;
    results.classList.add('show');
  }
  function pick(i) {
    const x = hits[i];
    if (!x) return;
    results.classList.remove('show'); input.blur(); focusComp(x.id);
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
  $('#legend').innerHTML = Object.entries(CATS).sort((a, b) => a[1].order - b[1].order)
    .map(([, c]) => `<span><i style="background:${c.color}"></i>${esc(c.label)}</span>`).join('');
  function updateStats() {
    $('#stats').textContent = onlyHot
      ? `新手必知 ${tree.count} 类（共 ${COMPS.length} 类）`
      : `${COMPS.length} 类元器件 · ${Object.keys(CATS).length} 大分类`;
  }
  function setHash(x) {
    try { history.replaceState(null, '', '#' + encodeURIComponent(x.n)); } catch (_) {}
  }

  // ---------- 启动 ----------
  build();
  updateStats();
  render();
  fit(false);
  showWelcome();
  const h = decodeURIComponent(location.hash.slice(1) || '');
  if (h) { const x = COMPS.find((o) => o.n === h); if (x) setTimeout(() => focusComp(x.id), 50); }
})();
