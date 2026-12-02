/* 元器件双视图 SVG 绘图库：[电路符号 SVG, 实物/封装外观 SVG]
 * 100% 离线可用，深色 PCB 工程美学
 */
window.COMP_ART = (() => {
  const S = (inner) => `<svg viewBox="0 0 140 84" xmlns="http://www.w3.org/2000/svg">${inner}</svg>`;
  const WIRE = 'stroke="#38bdf8" stroke-width="2.4" fill="none" stroke-linecap="round" stroke-linejoin="round"';
  const BODY = 'fill="#182736" stroke="#94a3b8" stroke-width="1.8"';
  const METAL = 'fill="#cbd5e1" stroke="#64748b" stroke-width="1.2"';
  const GOLD = 'fill="#fbbf24" stroke="#b45309" stroke-width="1"';

  return {
    res_smd: [
      S(`<path d="M12 42h28l6-11 10 22 10-22 10 22 10-22 6 11h36" ${WIRE}/><text x="70" y="18" fill="#7d8fa3" font-size="11" text-anchor="middle">R</text>`),
      S(`<rect x="28" y="24" width="84" height="36" rx="4" fill="#1e293b" stroke="#475569" stroke-width="1.5"/>
         <rect x="28" y="24" width="16" height="36" rx="2" ${METAL}/><rect x="96" y="24" width="16" height="36" rx="2" ${METAL}/>
         <text x="70" y="47" fill="#e2e8f0" font-size="15" font-weight="700" font-family="monospace" text-anchor="middle">103</text>`),
    ],
    res_tht: [
      S(`<path d="M12 42h30" ${WIRE}/><rect x="42" y="31" width="56" height="22" ${WIRE}/><path d="M98 42h30" ${WIRE}/><text x="70" y="20" fill="#7d8fa3" font-size="11" text-anchor="middle">IEC R</text>`),
      S(`<line x1="10" y1="42" x2="130" y2="42" stroke="#94a3b8" stroke-width="3"/>
         <rect x="36" y="27" width="68" height="30" rx="12" fill="#38bdf8" fill-opacity="0.25" stroke="#60a5fa" stroke-width="1.8"/>
         <rect x="48" y="27" width="6" height="30" fill="#92400e"/><rect x="60" y="27" width="6" height="30" fill="#111827"/>
         <rect x="72" y="27" width="6" height="30" fill="#ef4444"/><rect x="88" y="27" width="5" height="30" fill="#fbbf24"/>`),
    ],
    pot: [
      S(`<path d="M12 48h26l6-11 10 22 10-22 10 22 10-22 6 11h38" ${WIRE}/><path d="M70 14v21m-5-6l5 6 5-6" ${WIRE}/>`),
      S(`<rect x="40" y="16" width="60" height="44" rx="5" fill="#1d4ed8" stroke="#60a5fa" stroke-width="1.6"/>
         <circle cx="70" cy="38" r="13" fill="#0f172a" stroke="#94a3b8" stroke-width="1.5"/>
         <line x1="63" y1="31" x2="77" y2="45" stroke="#fbbf24" stroke-width="2.5"/>
         <rect x="48" y="60" width="5" height="14" ${METAL}/><rect x="68" y="60" width="5" height="14" ${METAL}/><rect x="88" y="60" width="5" height="14" ${METAL}/>`),
    ],
    therm: [
      S(`<path d="M14 42h28" ${WIRE}/><rect x="42" y="31" width="56" height="22" ${WIRE}/><path d="M98 42h28" ${WIRE}/><path d="M46 62l48-40h10" stroke="#fbbf24" stroke-width="2" fill="none"/><text x="108" y="26" fill="#fbbf24" font-size="10">t°</text>`),
      S(`<line x1="58" y1="50" x2="58" y2="76" stroke="#cbd5e1" stroke-width="2.5"/><line x1="82" y1="50" x2="82" y2="76" stroke="#cbd5e1" stroke-width="2.5"/>
         <circle cx="70" cy="34" r="20" fill="#166534" stroke="#4ade80" stroke-width="1.8"/><text x="70" y="38" fill="#dcfce7" font-size="10" text-anchor="middle">NTC</text>`),
    ],
    cap_mlcc: [
      S(`<path d="M16 42h46M78 42h46M62 20v44M78 20v44" ${WIRE}/><text x="70" y="14" fill="#7d8fa3" font-size="11" text-anchor="middle">C</text>`),
      S(`<rect x="30" y="24" width="80" height="36" rx="4" fill="#b45309" stroke="#f59e0b" stroke-width="1.5"/>
         <rect x="30" y="24" width="16" height="36" rx="2" ${METAL}/><rect x="94" y="24" width="16" height="36" rx="2" ${METAL}/>`),
    ],
    cap_elec: [
      S(`<path d="M16 42h44M80 42h44M60 20v44" ${WIRE}/><path d="M84 20c-8 12-8 32 0 44" ${WIRE}/><text x="48" y="26" fill="#fbbf24" font-size="14" font-weight="700">+</text>`),
      S(`<rect x="46" y="12" width="48" height="50" rx="5" fill="#1e293b" stroke="#64748b" stroke-width="1.6"/>
         <rect x="80" y="12" width="14" height="50" rx="2" fill="#cbd5e1" fill-opacity="0.85"/>
         <text x="87" y="42" fill="#0f172a" font-size="16" font-weight="700" text-anchor="middle">−</text>
         <line x1="58" y1="62" x2="58" y2="78" stroke="#cbd5e1" stroke-width="2.5"/><line x1="82" y1="62" x2="82" y2="74" stroke="#cbd5e1" stroke-width="2.5"/>`),
    ],
    cap_tant: [
      S(`<path d="M16 42h44M80 42h44M60 20v44M76 20v44" ${WIRE}/><text x="48" y="26" fill="#fbbf24" font-size="14" font-weight="700">+</text>`),
      S(`<rect x="32" y="22" width="76" height="40" rx="4" fill="#d97706" stroke="#fbbf24" stroke-width="1.6"/>
         <rect x="32" y="22" width="14" height="40" fill="#92400e"/><text x="39" y="47" fill="#fef3c7" font-size="14" font-weight="700" text-anchor="middle">+</text>
         <text x="76" y="46" fill="#fef3c7" font-size="12" font-family="monospace" text-anchor="middle">106A</text>`),
    ],
    cap_film: [
      S(`<path d="M16 42h46M78 42h46M62 20v44M78 20v44" ${WIRE}/><text x="70" y="76" fill="#7d8fa3" font-size="10" text-anchor="middle">无极性</text>`),
      S(`<rect x="36" y="16" width="68" height="42" rx="4" fill="#eab308" fill-opacity="0.85" stroke="#fde047" stroke-width="1.5"/>
         <text x="70" y="41" fill="#0f172a" font-size="12" font-weight="700" text-anchor="middle">X2 0.1µF</text>
         <line x1="50" y1="58" x2="50" y2="76" stroke="#cbd5e1" stroke-width="2.5"/><line x1="90" y1="58" x2="90" y2="76" stroke="#cbd5e1" stroke-width="2.5"/>`),
    ],
    inductor: [
      S(`<path d="M12 46h20a10 10 0 0 1 19 0a10 10 0 0 1 19 0a10 10 0 0 1 19 0a10 10 0 0 1 19 0h20" ${WIRE}/><line x1="34" y1="28" x2="106" y2="28" stroke="#fbbf24" stroke-width="1.8"/>`),
      S(`<rect x="36" y="16" width="68" height="52" rx="8" fill="#334155" stroke="#94a3b8" stroke-width="1.8"/>
         <text x="70" y="46" fill="#e2e8f0" font-size="15" font-weight="700" font-family="monospace" text-anchor="middle">4R7</text>
         <rect x="28" y="30" width="8" height="24" ${METAL}/><rect x="104" y="30" width="8" height="24" ${METAL}/>`),
    ],
    cmc: [
      S(`<path d="M12 28h24a8 8 0 0 1 17 0a8 8 0 0 1 17 0a8 8 0 0 1 17 0a8 8 0 0 1 17 0h24" ${WIRE}/>
         <path d="M12 56h24a8 8 0 0 0 17 0a8 8 0 0 0 17 0a8 8 0 0 0 17 0a8 8 0 0 0 17 0h24" ${WIRE}/>
         <line x1="36" y1="40" x2="104" y2="40" stroke="#fbbf24" stroke-width="1.6"/><line x1="36" y1="44" x2="104" y2="44" stroke="#fbbf24" stroke-width="1.6"/>`),
      S(`<circle cx="70" cy="42" r="24" fill="none" stroke="#475569" stroke-width="12"/>
         <path d="M48 34c4-6 8-6 12 0M54 52c4 6 8 6 12 0M80 34c4-6 8-6 12 0M76 52c4 6 8 6 12 0" stroke="#f59e0b" stroke-width="3" fill="none"/>`),
    ],
    bead: [
      S(`<path d="M14 42h28" ${WIRE}/><rect x="42" y="30" width="56" height="24" rx="2" fill="#38bdf8" fill-opacity="0.2" stroke="#38bdf8" stroke-width="2.2"/><path d="M98 42h28" ${WIRE}/><text x="70" y="46" fill="#e2e8f0" font-size="11" text-anchor="middle">FB</text>`),
      S(`<rect x="30" y="26" width="80" height="32" rx="4" fill="#1e293b" stroke="#64748b" stroke-width="1.6"/>
         <rect x="30" y="26" width="16" height="32" rx="2" ${METAL}/><rect x="94" y="26" width="16" height="32" rx="2" ${METAL}/>
         <text x="70" y="46" fill="#94a3b8" font-size="11" text-anchor="middle">600Ω@100M</text>`),
    ],
    diode: [
      S(`<path d="M16 42h36M88 42h36" ${WIRE}/><polygon points="52,24 52,60 86,42" fill="#38bdf8" fill-opacity="0.2" stroke="#38bdf8" stroke-width="2.2"/><line x1="86" y1="24" x2="86" y2="60" ${WIRE}/>`),
      S(`<line x1="10" y1="42" x2="130" y2="42" stroke="#cbd5e1" stroke-width="2.8"/>
         <rect x="38" y="26" width="64" height="32" rx="4" fill="#0f172a" stroke="#64748b" stroke-width="1.6"/>
         <rect x="86" y="26" width="8" height="32" fill="#cbd5e1"/>`),
    ],
    led: [
      S(`<path d="M16 46h34M86 46h38" ${WIRE}/><polygon points="50,30 50,62 84,46" fill="#2ee6a6" fill-opacity="0.25" stroke="#2ee6a6" stroke-width="2.2"/><line x1="84" y1="30" x2="84" y2="62" stroke="#2ee6a6" stroke-width="2.2"/>
         <path d="M68 24l12-12m-5 0h5v5M80 28l12-12m-5 0h5v5" stroke="#fbbf24" stroke-width="1.8" fill="none"/>`),
      S(`<path d="M52 52V32a18 18 0 0 1 36 0v20z" fill="#2ee6a6" fill-opacity="0.35" stroke="#2ee6a6" stroke-width="1.8"/>
         <rect x="48" y="52" width="44" height="6" rx="2" fill="#2ee6a6" fill-opacity="0.6"/>
         <line x1="62" y1="58" x2="62" y2="80" stroke="#cbd5e1" stroke-width="2.5"/><line x1="78" y1="58" x2="78" y2="73" stroke="#cbd5e1" stroke-width="2.5"/>`),
    ],
    tvs: [
      S(`<path d="M12 42h30M98 42h30" ${WIRE}/>
         <polygon points="42,28 42,56 68,42" fill="#f06292" fill-opacity="0.2" stroke="#f06292" stroke-width="2"/>
         <polygon points="98,28 98,56 72,42" fill="#f06292" fill-opacity="0.2" stroke="#f06292" stroke-width="2"/>
         <path d="M64 26l6 4v24l6 4" stroke="#f06292" stroke-width="2" fill="none"/>`),
      S(`<rect x="30" y="22" width="80" height="40" rx="5" fill="#0f172a" stroke="#64748b" stroke-width="1.6"/>
         <rect x="20" y="31" width="10" height="22" ${METAL}/><rect x="110" y="31" width="10" height="22" ${METAL}/>
         <text x="70" y="46" fill="#f06292" font-size="13" font-weight="700" text-anchor="middle">TVS</text>`),
    ],
    bjt: [
      S(`<circle cx="72" cy="42" r="24" stroke="#475569" stroke-width="1.5" fill="none"/>
         <path d="M22 42h38M60 26v32M60 34l22-16v-8M60 50l22 16v8" ${WIRE}/>
         <polygon points="78,63 72,54 68,60" fill="#38bdf8"/>`),
      S(`<rect x="44" y="22" width="52" height="32" rx="4" fill="#0f172a" stroke="#64748b" stroke-width="1.6"/>
         <rect x="66" y="10" width="8" height="12" ${METAL}/>
         <rect x="50" y="54" width="8" height="14" ${METAL}/><rect x="82" y="54" width="8" height="14" ${METAL}/>
         <text x="70" y="42" fill="#94a3b8" font-size="10" text-anchor="middle">SOT-23</text>`),
    ],
    mosfet: [
      S(`<circle cx="74" cy="42" r="24" stroke="#475569" stroke-width="1.5" fill="none"/>
         <path d="M22 52h32V28M62 24v10M62 38v10M62 52v10M62 29h22V12M62 57h22v15M62 43h22v14" ${WIRE}/>
         <polygon points="64,43 72,39 72,47" fill="#38bdf8"/>`),
      S(`<rect x="42" y="22" width="56" height="34" rx="3" fill="#0f172a" stroke="#64748b" stroke-width="1.6"/>
         <rect x="48" y="10" width="44" height="12" ${METAL}/><circle cx="70" cy="16" r="3.5" fill="#0f172a"/>
         <rect x="48" y="56" width="6" height="18" ${METAL}/><rect x="67" y="56" width="6" height="18" ${METAL}/><rect x="86" y="56" width="6" height="18" ${METAL}/>`),
    ],
    ic: [
      S(`<rect x="42" y="16" width="56" height="52" rx="3" fill="#38bdf8" fill-opacity="0.12" stroke="#38bdf8" stroke-width="2"/>
         <path d="M24 28h18M24 42h18M24 56h18M98 28h18M98 42h18M98 56h18" ${WIRE}/>
         <text x="70" y="46" fill="#e2e8f0" font-size="12" font-weight="700" text-anchor="middle">IC</text>`),
      S(`<rect x="42" y="18" width="56" height="48" rx="4" fill="#0f172a" stroke="#64748b" stroke-width="1.6"/>
         <circle cx="52" cy="28" r="3" fill="#475569"/>
         <path d="M30 28h12M30 38h12M30 48h12M30 58h12M98 28h12M98 38h12M98 48h12M98 58h12" stroke="#cbd5e1" stroke-width="3"/>`),
    ],
    opamp: [
      S(`<polygon points="40,16 40,68 102,42" fill="#38bdf8" fill-opacity="0.14" stroke="#38bdf8" stroke-width="2.2"/>
         <path d="M16 30h24M16 54h24M102 42h24" ${WIRE}/>
         <text x="47" y="34" fill="#2ee6a6" font-size="13" font-weight="700">+</text><text x="48" y="58" fill="#f06292" font-size="14" font-weight="700">−</text>`),
      S(`<rect x="42" y="18" width="56" height="48" rx="4" fill="#0f172a" stroke="#64748b" stroke-width="1.6"/>
         <text x="70" y="46" fill="#cbd5e1" font-size="11" text-anchor="middle">SOP-8</text>
         <path d="M30 26h12M30 37h12M30 48h12M30 59h12M98 26h12M98 37h12M98 48h12M98 59h12" stroke="#cbd5e1" stroke-width="3"/>`),
    ],
    fuse: [
      S(`<path d="M14 42h28" ${WIRE}/><rect x="42" y="30" width="56" height="24" ${WIRE}/><line x1="42" y1="42" x2="98" y2="42" stroke="#fbbf24" stroke-width="2"/><path d="M98 42h28" ${WIRE}/>`),
      S(`<rect x="30" y="25" width="80" height="34" rx="4" fill="#14532d" stroke="#4ade80" stroke-width="1.5"/>
         <rect x="30" y="25" width="15" height="34" ${METAL}/><rect x="95" y="25" width="15" height="34" ${METAL}/>
         <text x="70" y="46" fill="#dcfce7" font-size="11" font-weight="700" text-anchor="middle">PTC</text>`),
    ],
    xtal: [
      S(`<path d="M16 42h36M88 42h36M52 24v36M88 24v36" ${WIRE}/><rect x="60" y="22" width="20" height="40" fill="#38bdf8" fill-opacity="0.18" stroke="#38bdf8" stroke-width="2"/>`),
      S(`<rect x="36" y="20" width="68" height="44" rx="5" fill="#94a3b8" stroke="#e2e8f0" stroke-width="1.6"/>
         <text x="70" y="46" fill="#0f172a" font-size="12" font-weight="700" font-family="monospace" text-anchor="middle">8.000M</text>`),
    ],
    header: [
      S(`<rect x="46" y="14" width="48" height="56" rx="3" ${WIRE}/>
         <circle cx="60" cy="28" r="4" fill="#38bdf8"/><circle cx="80" cy="28" r="4" fill="#38bdf8"/>
         <circle cx="60" cy="42" r="4" fill="#38bdf8"/><circle cx="80" cy="42" r="4" fill="#38bdf8"/>
         <circle cx="60" cy="56" r="4" fill="#38bdf8"/><circle cx="80" cy="56" r="4" fill="#38bdf8"/>`),
      S(`<rect x="24" y="40" width="92" height="14" rx="2" fill="#0f172a" stroke="#475569" stroke-width="1.4"/>
         ${[34, 48, 62, 76, 90, 104].map((x) => `<rect x="${x - 2}" y="18" width="4" height="22" ${GOLD}/><rect x="${x - 2}" y="54" width="4" height="16" ${GOLD}/>`).join('')}`),
    ],
    jst: [
      S(`<rect x="36" y="18" width="68" height="48" rx="4" ${WIRE}/>
         <path d="M52 32h36M52 42h36M52 52h36" stroke="#fbbf24" stroke-width="2"/>
         <circle cx="52" cy="32" r="3" fill="#38bdf8"/><circle cx="52" cy="42" r="3" fill="#38bdf8"/><circle cx="52" cy="52" r="3" fill="#38bdf8"/>`),
      S(`<rect x="28" y="20" width="84" height="44" rx="4" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.6"/>
         <rect x="36" y="28" width="68" height="26" rx="2" fill="#1e293b"/>
         ${[46, 62, 78, 94].map((x) => `<rect x="${x - 2}" y="34" width="4" height="14" ${METAL}/>`).join('')}`),
    ],
    fpc: [
      S(`<rect x="30" y="22" width="80" height="40" rx="2" ${WIRE}/>
         ${[40, 50, 60, 70, 80, 90, 100].map((x) => `<line x1="${x}" y1="22" x2="${x}" y2="62" stroke="#38bdf8" stroke-width="1.5"/>`).join('')}`),
      S(`<rect x="22" y="26" width="96" height="32" rx="3" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.5"/>
         <rect x="28" y="30" width="84" height="10" rx="1" fill="#0f172a"/>
         ${[32, 42, 52, 62, 72, 82, 92, 102].map((x) => `<rect x="${x}" y="52" width="4" height="10" ${GOLD}/>`).join('')}`),
    ],
    xt60: [
      S(`<rect x="34" y="20" width="72" height="44" rx="6" ${WIRE}/><text x="54" y="47" fill="#2ee6a6" font-size="16" font-weight="700">+</text><text x="84" y="47" fill="#f06292" font-size="16" font-weight="700">−</text>`),
      S(`<path d="M30 22h64l16 12v16l-16 12H30z" fill="#eab308" stroke="#fde047" stroke-width="1.8"/>
         <circle cx="52" cy="42" r="9" fill="#0f172a" stroke="#fbbf24" stroke-width="2.5"/>
         <circle cx="84" cy="42" r="9" fill="#0f172a" stroke="#fbbf24" stroke-width="2.5"/>`),
    ],
    terminal: [
      S(`<rect x="34" y="18" width="72" height="48" rx="3" ${WIRE}/>
         <circle cx="54" cy="42" r="9" ${WIRE}/><line x1="48" y1="36" x2="60" y2="48" ${WIRE}/>
         <circle cx="86" cy="42" r="9" ${WIRE}/><line x1="80" y1="36" x2="92" y2="48" ${WIRE}/>`),
      S(`<rect x="26" y="18" width="88" height="48" rx="4" fill="#15803d" stroke="#4ade80" stroke-width="1.6"/>
         <circle cx="48" cy="40" r="10" ${METAL}/><line x1="42" y1="40" x2="54" y2="40" stroke="#334155" stroke-width="2.5"/>
         <circle cx="92" cy="40" r="10" ${METAL}/><line x1="86" y1="40" x2="98" y2="40" stroke="#334155" stroke-width="2.5"/>`),
    ],
    wago: [
      S(`<path d="M18 32h40M18 52h40M58 32v20M58 42h64" ${WIRE}/><circle cx="58" cy="42" r="4" fill="#fbbf24"/>`),
      S(`<rect x="30" y="24" width="80" height="40" rx="5" fill="#94a3b8" fill-opacity="0.3" stroke="#cbd5e1" stroke-width="1.5"/>
         <rect x="38" y="14" width="16" height="24" rx="3" fill="#f97316"/><rect x="62" y="14" width="16" height="24" rx="3" fill="#f97316"/><rect x="86" y="14" width="16" height="24" rx="3" fill="#f97316"/>`),
    ],
    cable: [
      S(`<path d="M16 30c28-14 80 14 108 0" stroke="#ef4444" stroke-width="2.6" fill="none"/>
         <path d="M16 42c28-14 80 14 108 0" stroke="#fbbf24" stroke-width="2.6" fill="none"/>
         <path d="M16 54c28-14 80 14 108 0" stroke="#38bdf8" stroke-width="2.6" fill="none"/>`),
      S(`<rect x="16" y="34" width="22" height="16" rx="2" fill="#0f172a" stroke="#64748b"/>
         <rect x="102" y="34" width="22" height="16" rx="2" fill="#0f172a" stroke="#64748b"/>
         <line x1="38" y1="38" x2="102" y2="38" stroke="#ef4444" stroke-width="3"/>
         <line x1="38" y1="42" x2="102" y2="42" stroke="#22c55e" stroke-width="3"/>
         <line x1="38" y1="46" x2="102" y2="46" stroke="#3b82f6" stroke-width="3"/>`),
    ],
    coax: [
      S(`<line x1="14" y1="42" x2="126" y2="42" ${WIRE}/><ellipse cx="70" cy="42" rx="26" ry="14" stroke="#fbbf24" stroke-width="1.8" stroke-dasharray="4 3" fill="none"/><line x1="70" y1="56" x2="70" y2="72" stroke="#fbbf24" stroke-width="1.8"/>`),
      S(`<circle cx="70" cy="42" r="24" fill="#0f172a" stroke="#64748b" stroke-width="2"/>
         <circle cx="70" cy="42" r="18" fill="none" stroke="#cbd5e1" stroke-width="3" stroke-dasharray="3 2"/>
         <circle cx="70" cy="42" r="12" fill="#e2e8f0" fill-opacity="0.25"/>
         <circle cx="70" cy="42" r="4" fill="#f59e0b"/>`),
    ],
    usbc: [
      S(`<rect x="26" y="24" width="88" height="36" rx="18" ${WIRE}/><line x1="40" y1="42" x2="100" y2="42" stroke="#fbbf24" stroke-width="3"/>`),
      S(`<rect x="24" y="24" width="92" height="36" rx="18" fill="#1e293b" stroke="#cbd5e1" stroke-width="3"/>
         <rect x="38" y="39" width="64" height="6" rx="2" fill="#0f172a" stroke="#fbbf24" stroke-width="1.4"/>
         <text x="70" y="74" fill="#7d8fa3" font-size="10" text-anchor="middle">正反盲插 · 24P</text>`),
    ],
    usba: [
      S(`<rect x="24" y="24" width="92" height="36" rx="3" ${WIRE}/><rect x="32" y="42" width="76" height="10" fill="#38bdf8" fill-opacity="0.3" stroke="#38bdf8"/>`),
      S(`<rect x="24" y="24" width="92" height="36" rx="2" fill="#0f172a" stroke="#cbd5e1" stroke-width="3"/>
         <rect x="30" y="44" width="80" height="10" fill="#2563eb"/>
         ${[40, 58, 76, 94].map((x) => `<rect x="${x}" y="42" width="8" height="4" ${GOLD}/>`).join('')}`),
    ],
    rj45: [
      S(`<rect x="34" y="16" width="72" height="52" rx="4" ${WIRE}/><path d="M52 16v14M64 16v14M76 16v14M88 16v14" stroke="#fbbf24" stroke-width="2"/>`),
      S(`<rect x="34" y="14" width="72" height="56" rx="4" fill="#1e293b" stroke="#cbd5e1" stroke-width="2"/>
         <path d="M44 24h52v26H82v10H58V50H44z" fill="#0f172a"/>
         <rect x="38" y="56" width="10" height="8" rx="1" fill="#22c55e"/><rect x="92" y="56" width="10" height="8" rx="1" fill="#eab308"/>`),
    ],
    hdmi: [
      S(`<path d="M24 28h92v18l-10 12H34L24 46z" ${WIRE}/><line x1="36" y1="42" x2="104" y2="42" stroke="#fbbf24" stroke-width="2.5"/>`),
      S(`<path d="M22 26h96v20l-12 12H34L22 46z" fill="#0f172a" stroke="#cbd5e1" stroke-width="2.6"/>
         <rect x="34" y="39" width="72" height="5" fill="#fbbf24"/>`),
    ],
    sma: [
      S(`<circle cx="70" cy="42" r="20" ${WIRE}/><circle cx="70" cy="42" r="5" fill="#fbbf24"/>`),
      S(`<polygon points="44,24 96,24 106,42 96,60 44,60 34,42" fill="#d97706" stroke="#fde047" stroke-width="1.6"/>
         <circle cx="70" cy="42" r="13" fill="#fef3c7" fill-opacity="0.2" stroke="#fde047" stroke-width="1.5"/>
         <circle cx="70" cy="42" r="4" fill="#fbbf24"/>`),
    ],
    dcjack: [
      S(`<path d="M18 32h44M18 52h52v-8l-8-4" ${WIRE}/><rect x="62" y="26" width="18" height="12" ${WIRE}/>`),
      S(`<rect x="32" y="18" width="76" height="48" rx="4" fill="#0f172a" stroke="#64748b" stroke-width="1.8"/>
         <circle cx="70" cy="42" r="15" fill="#1e293b" stroke="#cbd5e1" stroke-width="2.5"/>
         <circle cx="70" cy="42" r="5" fill="#cbd5e1"/>`),
    ],
    sw: [
      S(`<path d="M16 48h34M90 48h34M50 48l36-18" ${WIRE}/><circle cx="50" cy="48" r="3.5" fill="#38bdf8"/><circle cx="90" cy="48" r="3.5" fill="#38bdf8"/>
         <path d="M70 16v18M60 16h20" stroke="#fbbf24" stroke-width="2"/>`),
      S(`<rect x="42" y="18" width="56" height="48" rx="4" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.5"/>
         <circle cx="70" cy="42" r="13" fill="#0f172a" stroke="#475569" stroke-width="2"/>
         <rect x="32" y="24" width="10" height="8" ${METAL}/><rect x="32" y="52" width="10" height="8" ${METAL}/>
         <rect x="98" y="24" width="10" height="8" ${METAL}/><rect x="98" y="52" width="10" height="8" ${METAL}/>`),
    ],
    relay: [
      S(`<rect x="26" y="24" width="24" height="36" ${WIRE}/><line x1="26" y1="60" x2="50" y2="24" ${WIRE}/>
         <path d="M76 58l22-26M76 58v12M98 28h16M98 54h16" stroke="#2ee6a6" stroke-width="2.2" fill="none"/>`),
      S(`<rect x="32" y="16" width="76" height="52" rx="4" fill="#2563eb" stroke="#60a5fa" stroke-width="1.6"/>
         <text x="70" y="38" fill="#eff6ff" font-size="11" font-weight="700" text-anchor="middle">SRD-05V</text>
         <text x="70" y="54" fill="#bfdbfe" font-size="10" text-anchor="middle">10A 250VAC</text>`),
    ],
  };
})();
