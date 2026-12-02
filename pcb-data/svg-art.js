/* 原理图拓扑 + PCB Layout 布局要点 双视图 SVG 库 (viewBox 360x150) */
window.PCB_ART = (() => {
  const S = (inner) => `<svg viewBox="0 0 360 150" xmlns="http://www.w3.org/2000/svg">${inner}</svg>`;
  const W = 'stroke="#38bdf8" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"';
  const PWR = 'stroke="#fbbf24" stroke-width="2.4" fill="none" stroke-linecap="round"';
  const GND = (x, y) => `<path d="M${x} ${y}v10m-8 0h16m-12 4h8m-5 4h2" stroke="#94a3b8" stroke-width="1.8" fill="none"/>`;
  const CAP = (x, y, lbl) => `<path d="M${x} ${y}v14m-8 0h16m-16 6h16m-8 0v14" ${W}/>${GND(x, y + 34)}<text x="${x + 12}" y="${y + 22}" fill="#94a3b8" font-size="10">${lbl}</text>`;
  const PCB_BG = `<rect x="8" y="8" width="344" height="134" rx="8" fill="#0c291d" stroke="#22c55e" stroke-opacity="0.45" stroke-width="1.5"/>`;
  const PAD = (x, y, w, h, lbl = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="2" fill="#eab308" stroke="#fef08a" stroke-width="0.8"/>${lbl ? `<text x="${x + w / 2}" y="${y + h / 2 + 3.5}" fill="#0f172a" font-size="9" font-weight="700" text-anchor="middle">${lbl}</text>` : ''}`;
  const VIA = (x, y) => `<circle cx="${x}" cy="${y}" r="3.2" fill="#0f172a" stroke="#fbbf24" stroke-width="1.5"/>`;

  return {
    ldo: [
      S(`<text x="14" y="34" fill="#fbbf24" font-size="12" font-weight="700">VIN 5V</text>
         <path d="M16 44h114M228 44h114" ${PWR}/>
         ${CAP(72, 44, '10µF')}
         <rect x="130" y="24" width="98" height="44" rx="5" fill="#182736" stroke="#fbbf24" stroke-width="2"/>
         <text x="179" y="44" fill="#e2e8f0" font-size="12" font-weight="700" text-anchor="middle">LDO 稳压芯片</text>
         <text x="179" y="59" fill="#94a3b8" font-size="10" text-anchor="middle">AMS1117 / ME6211</text>
         <path d="M179 68v24" ${W}/>${GND(179, 92)}
         ${CAP(268, 44, '10µF+0.1µF')}
         <text x="308" y="34" fill="#2ee6a6" font-size="12" font-weight="700">3.3V OUT</text>`),
      S(`${PCB_BG}
         <rect x="24" y="42" width="110" height="22" rx="3" fill="#ef4444" fill-opacity="0.3" stroke="#ef4444"/>
         <rect x="226" y="42" width="110" height="22" rx="3" fill="#22c55e" fill-opacity="0.28" stroke="#4ade80"/>
         <rect x="142" y="28" width="76" height="54" rx="4" fill="#111827" stroke="#94a3b8" stroke-width="1.6"/>
         <text x="180" y="59" fill="#e2e8f0" font-size="11" font-weight="700" text-anchor="middle">LDO SOT-223</text>
         ${PAD(92, 74, 24, 14, 'Cin')}${PAD(244, 74, 24, 14, 'Cout')}
         <rect x="150" y="92" width="60" height="34" rx="3" fill="#38bdf8" fill-opacity="0.2" stroke="#38bdf8" stroke-dasharray="3 2"/>
         ${VIA(162, 104)}${VIA(180, 104)}${VIA(198, 104)}${VIA(162, 118)}${VIA(180, 118)}${VIA(198, 118)}
         <text x="180" y="138" fill="#86efac" font-size="10" text-anchor="middle">大面积铜皮 + 散热过孔阵列 · 电容紧贴 IN/OUT 脚</text>`),
    ],
    buck: [
      S(`<text x="12" y="30" fill="#fbbf24" font-size="11" font-weight="700">12V~24V</text>
         <path d="M14 40h66" ${PWR}/>${CAP(48, 40, 'Cin')}
         <rect x="80" y="20" width="74" height="52" rx="5" fill="#182736" stroke="#fbbf24" stroke-width="2"/>
         <text x="117" y="42" fill="#e2e8f0" font-size="11" font-weight="700" text-anchor="middle">Buck IC</text>
         <text x="117" y="58" fill="#94a3b8" font-size="9.5" text-anchor="middle">SW / FB / EN</text>
         <path d="M154 40h34a7 7 0 0 1 13 0a7 7 0 0 1 13 0a7 7 0 0 1 13 0a7 7 0 0 1 13 0h100" ${PWR}/>
         <text x="214" y="25" fill="#fbbf24" font-size="10" text-anchor="middle">L (4.7~22µH)</text>
         <path d="M170 40v46" ${W}/><polygon points="162,74 178,74 170,58" fill="#f06292" stroke="#f06292"/><line x1="162" y1="58" x2="178" y2="58" stroke="#f06292" stroke-width="2"/>
         ${GND(170, 86)}
         ${CAP(262, 40, 'Cout')}
         <path d="M308 40v18m-6 0h12v22h-12z" ${W}/><text x="325" y="72" fill="#94a3b8" font-size="9.5">R1</text>
         <path d="M308 80v14m-6 0h12v22h-12z" ${W}/><text x="325" y="108" fill="#94a3b8" font-size="9.5">R2</text>
         <path d="M308 116v6" ${W}/>${GND(308, 122)}
         <path d="M308 86H117V72" stroke="#2ee6a6" stroke-width="1.6" stroke-dasharray="4 3" fill="none"/>
         <text x="220" y="100" fill="#2ee6a6" font-size="9.5">FB 反馈线远离电感</text>
         <text x="312" y="30" fill="#2ee6a6" font-size="11" font-weight="700">5V/3.3V</text>`),
      S(`${PCB_BG}
         <rect x="28" y="24" width="164" height="72" rx="8" fill="none" stroke="#ef4444" stroke-width="2" stroke-dasharray="5 3"/>
         <text x="110" y="20" fill="#fca5a5" font-size="10" text-anchor="middle">高 di/dt 功率环路（面积越小越好！）</text>
         ${PAD(38, 42, 26, 34, 'Cin')}
         <rect x="74" y="36" width="46" height="44" rx="4" fill="#111827" stroke="#fbbf24" stroke-width="1.6"/>
         <text x="97" y="61" fill="#e2e8f0" font-size="10" text-anchor="middle">Buck</text>
         ${PAD(130, 38, 52, 42, 'L 电感')}
         ${PAD(198, 42, 28, 34, 'Cout')}
         <path d="M120 58h10" stroke="#fbbf24" stroke-width="6"/>
         <path d="M226 58h86v56H97V80" stroke="#2ee6a6" stroke-width="1.8" stroke-dasharray="4 2" fill="none"/>
         ${PAD(260, 102, 22, 16, 'R1')}${PAD(290, 102, 22, 16, 'R2')}
         <text x="180" y="135" fill="#86efac" font-size="10" text-anchor="middle">SW 铜皮短而粗 · FB 分压电阻远离电感与 SW 噪声源</text>`),
    ],
    boost: [
      S(`<text x="14" y="30" fill="#fbbf24" font-size="11" font-weight="700">3.7V 锂电</text>
         <path d="M16 42h44a7 7 0 0 1 13 0a7 7 0 0 1 13 0a7 7 0 0 1 13 0a7 7 0 0 1 13 0h66" ${PWR}/>
         <text x="86" y="26" fill="#fbbf24" font-size="10" text-anchor="middle">L 储能电感</text>
         <polygon points="178,32 178,52 198,42" fill="#f06292" stroke="#f06292"/><line x1="198" y1="32" x2="198" y2="52" stroke="#f06292" stroke-width="2.2"/>
         <path d="M198 42h144" ${PWR}/>
         <rect x="116" y="68" width="68" height="44" rx="5" fill="#182736" stroke="#fbbf24" stroke-width="2"/>
         <text x="150" y="94" fill="#e2e8f0" font-size="11" font-weight="700" text-anchor="middle">MT3608</text>
         <path d="M150 42v26" ${PWR}/><path d="M150 112v10" ${W}/>${GND(150, 122)}
         ${CAP(258, 42, '22µF')}
         <text x="294" y="30" fill="#2ee6a6" font-size="11" font-weight="700">5V / 12V OUT</text>`),
      S(`${PCB_BG}
         ${PAD(28, 44, 48, 42, 'L 电感')}
         <rect x="92" y="42" width="54" height="46" rx="4" fill="#111827" stroke="#fbbf24" stroke-width="1.6"/>
         <text x="119" y="68" fill="#e2e8f0" font-size="10" text-anchor="middle">Boost</text>
         ${PAD(162, 44, 42, 42, 'SS34')}
         ${PAD(222, 44, 34, 42, 'Cout')}
         <rect x="154" y="32" width="112" height="66" rx="6" fill="none" stroke="#ef4444" stroke-width="1.8" stroke-dasharray="4 3"/>
         <text x="180" y="132" fill="#86efac" font-size="10" text-anchor="middle">肖特基二极管 + 输出电容紧贴 SW 脚形成最小热环路</text>`),
    ],
    typec: [
      S(`<rect x="18" y="22" width="76" height="104" rx="6" fill="#182736" stroke="#cbd5e1" stroke-width="2"/>
         <text x="56" y="78" fill="#e2e8f0" font-size="12" font-weight="700" text-anchor="middle">USB-C 16P</text>
         <path d="M94 38h78m40 0h128" ${PWR}/><rect x="172" y="30" width="40" height="16" rx="2" fill="#14532d" stroke="#4ade80"/><text x="192" y="42" fill="#dcfce7" font-size="9" text-anchor="middle">PPTC</text>
         <text x="300" y="30" fill="#fbbf24" font-size="11" font-weight="700">VBUS 5V</text>
         <path d="M94 64h160" ${W}/><path d="M94 78h160" ${W}/><text x="262" y="75" fill="#38bdf8" font-size="10">D+ / D- (90Ω差分)</text>
         <path d="M94 100h50v22" ${W}/><rect x="132" y="106" width="24" height="10" fill="#1e293b" stroke="#fbbf24"/><text x="166" y="114" fill="#fbbf24" font-size="10">CC1: 5.1kΩ</text>
         <path d="M94 114h30v14" ${W}/><text x="242" y="114" fill="#fbbf24" font-size="10">CC2: 5.1kΩ（独立下拉！）</text>`),
      S(`${PCB_BG}
         <rect x="8" y="34" width="54" height="82" rx="4" fill="#94a3b8" stroke="#e2e8f0" stroke-width="1.6"/>
         <text x="35" y="79" fill="#0f172a" font-size="11" font-weight="700" text-anchor="middle">Type-C</text>
         <path d="M62 56h150" stroke="#38bdf8" stroke-width="2.5"/><path d="M62 64h150" stroke="#38bdf8" stroke-width="2.5"/>
         ${PAD(92, 46, 26, 28, 'ESD')}
         ${PAD(76, 94, 34, 16, '5.1k')}${PAD(116, 94, 34, 16, '5.1k')}
         <path d="M62 38h260" stroke="#fbbf24" stroke-width="4.5"/>
         ${PAD(150, 28, 36, 18, 'PPTC')}
         <text x="180" y="134" fill="#86efac" font-size="10" text-anchor="middle">ESD 放最入口 · D+/D- 90Ω 等长差分 · 外壳良好接地</text>`),
    ],
    pmos_rev: [
      S(`<text x="16" y="42" fill="#fbbf24" font-size="12" font-weight="700">VIN (+)</text>
         <path d="M18 52h110M218 52h124" ${PWR}/>
         <rect x="128" y="30" width="90" height="44" rx="6" fill="#182736" stroke="#2ee6a6" stroke-width="2"/>
         <text x="173" y="50" fill="#e2e8f0" font-size="11" font-weight="700" text-anchor="middle">P-MOSFET</text>
         <text x="173" y="64" fill="#94a3b8" font-size="9.5" text-anchor="middle">D 进 → S 出（反接截止）</text>
         <path d="M173 74v40" ${W}/><rect x="163" y="84" width="20" height="22" fill="#1e293b" stroke="#fbbf24"/><text x="190" y="99" fill="#fbbf24" font-size="10">10kΩ + 10V 稳压管</text>
         ${GND(173, 114)}
         <text x="296" y="42" fill="#2ee6a6" font-size="12" font-weight="700">VOUT (安全)</text>`),
      S(`${PCB_BG}
         <rect x="24" y="46" width="110" height="28" rx="3" fill="#fbbf24" fill-opacity="0.25" stroke="#fbbf24"/>
         <rect x="224" y="46" width="110" height="28" rx="3" fill="#22c55e" fill-opacity="0.25" stroke="#4ade80"/>
         <rect x="142" y="34" width="74" height="52" rx="4" fill="#111827" stroke="#2ee6a6" stroke-width="1.8"/>
         <text x="179" y="64" fill="#e2e8f0" font-size="11" font-weight="700" text-anchor="middle">AO3401</text>
         ${PAD(136, 98, 36, 18, '10k')}${PAD(186, 98, 40, 18, 'DZ10V')}
         <text x="180" y="135" fill="#86efac" font-size="10" text-anchor="middle">大电流直接铺宽铜皮 · 压降几乎为 0（远优于二极管）</text>`),
    ],
    tp4056: [
      S(`<text x="14" y="34" fill="#fbbf24" font-size="11" font-weight="700">USB 5V</text>
         <path d="M16 44h104M236 44h104" ${PWR}/>
         <rect x="120" y="20" width="116" height="62" rx="5" fill="#182736" stroke="#fbbf24" stroke-width="2"/>
         <text x="178" y="46" fill="#e2e8f0" font-size="12" font-weight="700" text-anchor="middle">TP4056 充电 IC</text>
         <text x="178" y="64" fill="#94a3b8" font-size="10" text-anchor="middle">4.2V CC/CV 1A</text>
         <path d="M150 82v28" ${W}/><text x="108" y="102" fill="#fbbf24" font-size="10">Rprog 1.2k</text>
         <path d="M206 82v28" ${W}/><text x="214" y="102" fill="#2ee6a6" font-size="10">红/绿状态灯</text>
         <text x="284" y="34" fill="#2ee6a6" font-size="11" font-weight="700">Li-ion 4.2V</text>`),
      S(`${PCB_BG}
         <rect x="130" y="30" width="100" height="64" rx="4" fill="#111827" stroke="#fbbf24" stroke-width="1.8"/>
         <rect x="150" y="44" width="60" height="36" rx="2" fill="#38bdf8" fill-opacity="0.22" stroke="#38bdf8"/>
         ${VIA(162, 54)}${VIA(180, 54)}${VIA(198, 54)}${VIA(162, 70)}${VIA(180, 70)}${VIA(198, 70)}
         ${PAD(44, 48, 36, 26, '10µF')}${PAD(280, 48, 44, 26, 'PH2.0')}
         <text x="180" y="132" fill="#86efac" font-size="10" text-anchor="middle">底部散热焊盘打满 6~9 颗过孔直通底层大面积 GND 散热！</text>`),
    ],
    stm32: [
      S(`<rect x="128" y="28" width="104" height="92" rx="6" fill="#182736" stroke="#2ee6a6" stroke-width="2"/>
         <text x="180" y="68" fill="#e2e8f0" font-size="12" font-weight="700" text-anchor="middle">STM32F103</text>
         <text x="180" y="86" fill="#94a3b8" font-size="10" text-anchor="middle">LQFP48 最小系统</text>
         <path d="M40 42h88" ${PWR}/><text x="24" y="36" fill="#fbbf24" font-size="10">3.3V + 4×100nF</text>
         <path d="M40 74h88" ${W}/><text x="20" y="68" fill="#38bdf8" font-size="10">8MHz 晶振 + 20pF</text>
         <path d="M40 106h88" ${W}/><text x="20" y="100" fill="#94a3b8" font-size="10">NRST 10k + 100nF</text>
         <path d="M232 52h94" ${W}/><text x="242" y="46" fill="#2ee6a6" font-size="10">SWD 4P 调试口</text>
         <path d="M232 96h94" ${W}/><text x="242" y="90" fill="#fbbf24" font-size="10">BOOT0 (10k 下拉)</text>`),
      S(`${PCB_BG}
         <rect x="142" y="36" width="76" height="76" rx="4" fill="#111827" stroke="#2ee6a6" stroke-width="1.8"/>
         <text x="180" y="78" fill="#e2e8f0" font-size="10" font-weight="700" text-anchor="middle">LQFP48</text>
         ${PAD(122, 34, 14, 10, 'C')}${PAD(224, 34, 14, 10, 'C')}${PAD(122, 102, 14, 10, 'C')}${PAD(224, 102, 14, 10, 'C')}
         <rect x="42" y="48" width="66" height="44" rx="4" fill="none" stroke="#38bdf8" stroke-dasharray="3 2"/>
         ${PAD(52, 58, 46, 24, '8MHz')}
         ${PAD(266, 46, 62, 24, 'SWD 4P')}
         <text x="180" y="136" fill="#86efac" font-size="10" text-anchor="middle">4 颗 100nF 紧贴四角 VDD · 晶振包地且下方不走线</text>`),
    ],
    esp32: [
      S(`<rect x="116" y="24" width="128" height="96" rx="6" fill="#182736" stroke="#38bdf8" stroke-width="2"/>
         <text x="180" y="66" fill="#e2e8f0" font-size="12" font-weight="700" text-anchor="middle">ESP32-S3-WROOM</text>
         <text x="180" y="84" fill="#94a3b8" font-size="10" text-anchor="middle">Wi-Fi / BLE / 原生 USB</text>
         <path d="M24 44h92" ${PWR}/><text x="18" y="38" fill="#fbbf24" font-size="10">3.3V (≥500mA)</text>
         <path d="M24 88h92" ${W}/><text x="18" y="82" fill="#2ee6a6" font-size="10">EN 10k + 1µF</text>
         <path d="M244 52h92" ${W}/><text x="252" y="46" fill="#38bdf8" font-size="10">IO19/20 USB</text>
         <path d="M244 96h92" ${W}/><text x="252" y="90" fill="#fbbf24" font-size="10">IO0 BOOT 键</text>`),
      S(`${PCB_BG}
         <rect x="262" y="14" width="84" height="106" rx="4" fill="#7f1d1d" fill-opacity="0.35" stroke="#ef4444" stroke-dasharray="4 3"/>
         <text x="304" y="64" fill="#fca5a5" font-size="11" font-weight="700" text-anchor="middle">天线净空区</text>
         <text x="304" y="80" fill="#fca5a5" font-size="9.5" text-anchor="middle">严禁铺铜/走线!</text>
         <rect x="148" y="24" width="114" height="86" rx="4" fill="#111827" stroke="#94a3b8" stroke-width="1.6"/>
         <text x="205" y="70" fill="#e2e8f0" font-size="11" font-weight="700" text-anchor="middle">ESP32 模组</text>
         ${PAD(68, 38, 42, 22, '22µF')}${PAD(68, 76, 42, 22, 'EN RC')}
         <text x="180" y="136" fill="#86efac" font-size="10" text-anchor="middle">PCB 天线探出板边或下方全层挖空 · 电源口放 22µF 抗射频突波</text>`),
    ],
    ch340: [
      S(`<rect x="18" y="34" width="60" height="72" rx="5" fill="#182736" stroke="#cbd5e1"/>
         <text x="48" y="74" fill="#e2e8f0" font-size="11" text-anchor="middle">USB</text>
         <path d="M78 56h42M78 82h42" ${W}/>
         <rect x="120" y="28" width="96" height="84" rx="5" fill="#182736" stroke="#38bdf8" stroke-width="2"/>
         <text x="168" y="64" fill="#e2e8f0" font-size="12" font-weight="700" text-anchor="middle">CH340C / N</text>
         <text x="168" y="82" fill="#94a3b8" font-size="9.5" text-anchor="middle">内置晶振 · 免起振</text>
         <path d="M216 52h124M216 86h124" ${W}/>
         <text x="234" y="45" fill="#2ee6a6" font-size="10">TXD ↔ RXD (交叉)</text>
         <text x="234" y="79" fill="#fbbf24" font-size="10">DTR/RTS → 双三极管自动下载</text>`),
      S(`${PCB_BG}
         ${PAD(20, 44, 42, 54, 'USB')}
         <path d="M62 64h46M62 74h46" stroke="#38bdf8" stroke-width="2.4"/>
         <rect x="108" y="38" width="84" height="64" rx="4" fill="#111827" stroke="#38bdf8" stroke-width="1.6"/>
         <text x="150" y="74" fill="#e2e8f0" font-size="11" text-anchor="middle">CH340C</text>
         ${PAD(216, 42, 34, 22, 'Q1')}${PAD(216, 76, 34, 22, 'Q2')}
         ${PAD(276, 54, 56, 32, 'MCU')}
         <text x="180" y="134" fill="#86efac" font-size="10" text-anchor="middle">V3 脚接 100nF 电容（5V 供电时）或直接接 3.3V</text>`),
    ],
    nmos_drv: [
      S(`<text x="16" y="76" fill="#38bdf8" font-size="11">MCU IO</text>
         <path d="M68 72h32" ${W}/><rect x="100" y="65" width="32" height="14" fill="#1e293b" stroke="#fbbf24"/><text x="116" y="59" fill="#fbbf24" font-size="9.5" text-anchor="middle">100Ω</text>
         <path d="M132 72h34M148 72v36" ${W}/><text x="116" y="102" fill="#94a3b8" font-size="9.5">10k 下拉</text>${GND(148, 108)}
         <rect x="166" y="52" width="66" height="44" rx="5" fill="#182736" stroke="#2ee6a6" stroke-width="2"/>
         <text x="199" y="78" fill="#e2e8f0" font-size="11" font-weight="700" text-anchor="middle">N-MOS</text>
         <path d="M199 96v14" ${W}/>${GND(199, 110)}
         <path d="M199 52V24h92v28" ${PWR}/>
         <rect x="256" y="20" width="76" height="32" rx="4" fill="#2e1065" stroke="#ba68c8"/>
         <text x="294" y="40" fill="#f3e8ff" font-size="10" text-anchor="middle">电机/继电器+续流管</text>`),
      S(`${PCB_BG}
         ${PAD(34, 56, 44, 26, 'MCU')}${PAD(96, 56, 36, 26, '100Ω')}
         <rect x="152" y="42" width="64" height="54" rx="4" fill="#111827" stroke="#2ee6a6" stroke-width="1.8"/>
         <text x="184" y="73" fill="#e2e8f0" font-size="10.5" font-weight="700" text-anchor="middle">NMOS</text>
         ${PAD(242, 34, 72, 26, '反向续流管')}
         ${PAD(242, 74, 72, 28, '负载端子')}
         <text x="180" y="134" fill="#86efac" font-size="10" text-anchor="middle">续流二极管紧贴感性负载 · 大电流走线尽量宽短</text>`),
    ],
  };
})();
