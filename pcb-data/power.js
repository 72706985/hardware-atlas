/* 电源转换、稳压、压降、升压与电源保护电路 */

// ===== 电源稳压与压降 =====
P({
  n: 'AMS1117-3.3 线性稳压电路（5V → 3.3V 经典 LDO）', c: 'power_reg', sub: '线性稳压（LDO）', tier: 1, volt: 'logic', chip: 'AMS1117-3.3', art: 'ldo', hot: 1,
  s: '输入 4.5V~12V → 输出 3.3V · 最大电流 1A · 外围仅 2~4 颗电容',
  formula: '发热功率 P = (Vin - Vout) × Iout   |   例：5V 转 3.3V @ 500mA → 发热 0.85W',
  d: '每个硬件新手画第一块板最先接触的稳压电路。通过内部调整管“消耗多余电压”来获得极其纯净的 3.3V 输出，纹波极低，几乎零调试难度。',
  bom: ['AMS1117-3.3（SOT-223）', '输入电容 10µF + 100nF（0603）', '输出电容 22µF 钽/MLCC + 100nF', '电源指示灯 LED + 1kΩ 限流电阻'],
  layout: ['输入/输出滤波电容必须紧贴 VIN 和 VOUT 引脚，先过电容再进芯片', 'SOT-223 顶部大焊盘（VOUT）向外铺大面积铜皮帮助散热', '输入与输出走线宽度建议 ≥25mil（0.6mm），尽量短直'],
  pit: ['压差高达 1.1V，不能用单节 3.7V 锂电池降 3.3V（电量稍降就跌压）', '12V 直接转 3.3V 且电流 >200mA 时芯片会烫手甚至热保护，大压差请换 Buck 降压', '静态电流约 5mA，不适合干电池/休眠低功耗项目'],
  q: 'AMS1117 3.3V 电源电路', u: 'https://so.szlcsc.com/global.html?k=AMS1117-3.3',
});
P({
  n: 'ME6211 / XC6206 低功耗 LDO（锂电池 → 3.3V）', c: 'power_reg', sub: '线性稳压（LDO）', tier: 1, volt: 'batt', chip: 'ME6211C33', art: 'ldo', hot: 1,
  s: '超低压差 ~100mV · 静态电流仅 40µA（XC6206 仅 1µA）· SOT-23-5 带 EN 使能',
  formula: '最低输入电压 Vin_min = Vout + Vdropout ≈ 3.3V + 0.15V = 3.45V',
  d: '专为单节锂电池（3.7V~4.2V）或便携低功耗设备优化的 LDO。体积只有米粒大小（SOT-23），极低静态电流让电池待机时间从几天延长到几个月。',
  bom: ['ME6211C33M5G（500mA）或 RT9013', '输入/输出 1µF~10µF MLCC（0603）', 'EN 脚上拉 10kΩ 到 VIN（常开）或接 MCU 控制'],
  layout: ['1µF/10µF 陶瓷电容紧贴引脚放置，GND 引脚就近打过孔接地', 'EN 使能脚不用时不可悬空，需直接连 VIN 或经 10kΩ 上拉'],
  pit: ['最大耐压通常只有 6V~6.5V，绝不能接 12V 适配器，一插就冒烟！'],
  q: 'ME6211 LDO 3.3V', u: 'https://so.szlcsc.com/global.html?k=ME6211C33',
});
P({
  n: 'MP1584 / TPS5430 开关降压电路（12V/24V → 5V/3.3V Buck）', c: 'power_reg', sub: '开关降压（Buck 压降）', tier: 1, volt: 'wide', chip: 'MP1584 / TPS5430', art: 'buck', hot: 1,
  s: '宽压输入 4.5V~28V（TPS5430 达 36V）· 输出 3A · 转换效率 85%~93%',
  formula: 'Vout = Vref × (1 + R1 / R2)   |   例：MP1584 Vref=0.8V，R1=52.5k, R2=10k → 5.0V',
  d: '最经典的非同步 Buck 压降电路！把 12V/24V 电源适配器或 3S~6S 锂电池高效降压为 5V/3.3V，发热极小，几乎是所有机器人、工控板和车载设备的标准电源方案。',
  bom: ['MP1584EN 或 TPS5430DDAR', '屏蔽功率电感 4.7µH~22µH（Isat ≥ 4.5A）', '肖特基续流二极管 SS34 / B540C', '输入/输出 22µF 低 ESR 电容 + 100nF', '1% 精密分压电阻 R1 / R2'],
  layout: ['核心铁律：输入电容 Cin → 芯片 VIN/SW → 肖特基二极管 → GND 组成的“高 di/dt 功率环路”面积必须缩到最小', 'SW 节点铜皮要短而粗，不要拉长充当发射天线', 'FB 反馈走线从输出电容后端取样，且远离电感和 SW 节点，防止干扰导致输出电压抖动'],
  pit: ['续流二极管必须选肖特基（如 SS34），绝不能用普通 1N4007', '电感饱和电流 Isat 留足余量，否则满载时电感饱和直接烧芯片'],
  q: 'TPS5430 Buck 降压电路', u: 'https://www.ti.com.cn/product/cn/TPS5430',
});
P({
  n: 'SY8089 / RY9120 同步降压电路（5V → 3.3V 2A 高效压降）', c: 'power_reg', sub: '开关降压（Buck 压降）', tier: 2, volt: 'logic', chip: 'SY8089AAAC', art: 'buck',
  s: '输入 2.7V~5.5V · 输出 2A · 内置同步 MOS 免外接二极管 · 效率高达 95%',
  formula: 'Vout = 0.6V × (1 + R1 / R2)   |   R1=45k, R2=10k → 3.3V',
  d: '替代 AMS1117 的现代高效方案！因为内部集成了上下两颗 MOSFET（同步整流），不再需要外部肖特基二极管，一颗 SOT-23-5 芯片 + 2.2µH 小电感就能轻松输出 2A 给 ESP32/树莓派外设供电且几乎不发热。',
  bom: ['SY8089AAAC（SOT-23-5）', '2.2µH 屏蔽功率电感（如 0420，Isat ≥ 3A）', '输入 10µF + 输出 22µF MLCC', '反馈电阻 R1/R2 + 前馈电容 22pF'],
  layout: ['输入 10µF 电容紧贴芯片 IN 和 GND 引脚（距离 <2mm）', '电感紧贴 LX/SW 脚，底部尽量不要走敏感模拟信号线'],
  pit: ['输入耐压上限仅 5.5V~6V，仅限 USB 5V 或单节锂电降压使用'],
  q: 'SY8089 降压电路', u: 'https://so.szlcsc.com/global.html?k=SY8089',
});
P({
  n: 'MT3608 开关升压电路（3.7V 锂电 → 5V / 12V Boost）', c: 'power_reg', sub: '开关升压（Boost）', tier: 2, volt: 'batt', chip: 'MT3608', art: 'boost',
  s: '输入 2V~24V → 输出最高 28V · 开关频率 1.2MHz · 效率 ~93%',
  formula: 'Vout = 0.6V × (1 + R1 / R2)   |   注意：输入电流 Iin ≈ Iout × (Vout / Vin) / 0.85',
  d: '把单节 3.7V 锂电池或 5V USB 升压到 5V/9V/12V（驱动 5V 传感器、舵机、风扇或运放）最便宜实用的经典升压电路。',
  bom: ['MT3608（SOT-23-6）', '4.7µH~22µH 功率电感（Isat ≥ 3A）', '肖特基二极管 SS34', '输入/输出 22µF MLCC', '反馈分压电阻 R1 / R2'],
  layout: ['肖特基二极管和输出电容 Cout 必须紧贴 SW 脚与芯片 GND，形成最小输出热环路', '升压电路输入电流远大于输出电流，输入侧走线要比输出侧更粗'],
  pit: ['传统 Boost 拓扑在芯片关闭（EN=0）时，输入电压仍会通过电感和二极管直通到输出端，无法彻底断电', '满载输出 12V 1A 时输入 3.7V 侧电流超过 3.8A，必须选大饱和电流电感'],
  q: 'MT3608 升压电路', u: 'https://so.szlcsc.com/global.html?k=MT3608',
});
P({
  n: 'Type-C 16P 5V 取电与 CC 5.1kΩ 下拉电路', c: 'power_reg', sub: '接口取电与滤波', tier: 1, volt: 'logic', chip: 'USB-C 16P', art: 'typec', hot: 1,
  s: '支持正反盲插 + USB 2.0 通信 + C-to-C 线材 5V 供电',
  formula: 'Sink（受电端）协议规范：CC1 独立 5.1kΩ 到 GND，CC2 独立 5.1kΩ 到 GND',
  d: '现代开发板替代 Micro-USB 的标准入口。通过 16P Type-C 母座同时获取 5V 电源与 USB 2.0 差分信号，并串联自恢复保险丝（PPTC）和 ESD 阵列保护电脑主板。',
  bom: ['USB Type-C 16P 沉板/贴片母座', '2 颗 5.1kΩ 电阻（0402/0603）', '500mA~1A 自恢复保险丝 PPTC', 'USBLC6-2SC6 低电容 ESD 保护芯片'],
  layout: ['母座放在 PCB 边缘，4 个金属固定壳脚可靠焊接接地', 'ESD 芯片放在母座和主控芯片之间，尽量紧贴母座引脚', 'D+ 和 D- 走 90Ω 差分对、严格等长、下方保持完整参考地平面'],
  pit: ['千万不要把 CC1 和 CC2 短接后共用一颗 5.1kΩ 电阻！带 E-Marker 的快充线插上会拒绝供电，必须各自独立一颗 5.1kΩ'],
  q: 'Type-C 16P 原理图 5.1k', u: 'https://www.usb.org/usb-type-c',
});

// ===== 电源保护与电池管理 =====
P({
  n: 'PMOS 无损防反接电路（AO3401 / SI2301）', c: 'power_prot', sub: '电源保护电路', tier: 1, volt: 'wide', chip: 'AO3401 / IRF9540', art: 'pmos_rev', hot: 1,
  s: '极低导通压降（几十毫伏）· 彻底告别二极管 0.7V 压降发热',
  formula: '正向接入：寄生二极管先导通 → Vgs = -Vin → PMOS 彻底导通（压降 I×Rds(on)）；反接：Vgs > 0 截止',
  d: '把电源正极接在 P 沟道 MOSFET 的漏极（D）、负载接源极（S）、栅极（G）经 10kΩ 下拉到地。正向供电时 MOS 完全导通损耗极小，电源接反瞬间彻底关断保护后级电路。',
  bom: ['P-MOSFET（如 AO3401 30V 4A 或大电流 DPAK PMOS）', '10kΩ 栅极下拉电阻', '（若输入 >12V）10V 稳压二极管 + 100kΩ 限流电阻保护 Vgs'],
  layout: ['D 极和 S 极走大电流宽铜皮，避免细走线增大压降'],
  pit: ['注意 MOS 管接法是“D 进 S 出”（与常规高端开关相反），靠体二极管方向阻断反接', '输入电压超过 MOS 最大 Vgs（常见 ±12V/±20V）时，必须加稳压管钳位栅源电压，否则击穿栅极'],
  q: 'PMOS 防反接电路', u: 'https://baike.baidu.com/item/MOSFET',
});
P({
  n: 'TP4056 单节锂电池 1A 线性充电电路', c: 'power_prot', sub: '锂电池充电与路径管理', tier: 1, volt: 'batt', chip: 'TP4056', art: 'tp4056', hot: 1,
  s: 'USB 5V 输入 → 4.2V 恒流/恒压（CC/CV）充电 · 支持双色指示灯',
  formula: '充电电流 I_bat = 1200 / R_prog   |   例：1.2kΩ → 1000mA，2.4kΩ → 500mA',
  d: '创客和便携硬件中最普及的单节锂电池充电方案，外围只需几颗电阻电容和两颗状态 LED（红灯充电中、绿/蓝灯充满），可配合 DW01A 组成过充过放保护。',
  bom: ['TP4056（ESOP-8 带底部散热焊盘）', 'Rprog 电流设定电阻（如 1.2kΩ / 2kΩ）', '输入/输出 10µF 电容', '红/绿 LED + 1kΩ 限流电阻', 'JST PH 2.0 2P 锂电池座'],
  layout: ['ESOP-8 底部散热焊盘必须焊牢，并打 6~9 颗 0.3mm 散热过孔直通底层大面积 GND 铜皮', '10µF 电容紧贴 VCC 和 BAT 脚'],
  pit: ['切忌用 TP4056 一边满载带系统大负载一边给电池充电（会导致充电截止判断失灵、一直浮充损电池），边充边用需加 PMOS+肖特基电源路径切换电路', '电池容量的充电电流一般不超过 0.5C~1C（例如 500mAh 电池请设 ≤500mA）'],
  q: 'TP4056 充电电路 PCB', u: 'https://so.szlcsc.com/global.html?k=TP4056',
});
P({
  n: 'USB 与锂电池无缝自动切换电路（PMOS + 肖特基）', c: 'power_prot', sub: '锂电池充电与路径管理', tier: 2, volt: 'batt', chip: 'AO3401 + SS34', art: 'pmos_rev',
  s: '插 USB 时自动断开电池直供系统、拔掉 USB 毫秒级切回电池供电',
  formula: '插 USB：VBUS=5V → PMOS 栅极高电平截止，USB 经肖特基供电；拔 USB：栅极下拉为 0V → PMOS 导通由电池供电',
  d: '解决便携开发板“边充电边工作”痛点的经典 3 元器件路径管理电路！仅用 1 颗 PMOS + 1 颗肖特基二极管 + 1 颗 10kΩ 电阻就能实现无缝切换。',
  bom: ['P-MOSFET（AO3401 / SI2301）', '肖特基二极管（SS34 / 1N5819）', '10kΩ 下拉电阻（接 VBUS 与 GND 之间）'],
  layout: ['PMOS、肖特基与后级大电容紧靠摆放，降低切换瞬间电压跌落'],
  pit: ['后级供电节点建议放 ≥22µF 电容，防止拔插 USB 切换瞬间 MCU 掉电复位'],
  q: 'USB 锂电池自动切换电路 PMOS', u: 'https://so.szlcsc.com/global.html?k=AO3401',
});
