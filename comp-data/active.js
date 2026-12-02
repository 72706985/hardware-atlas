/* 半导体分立器件、基础电源/模拟/逻辑 IC、机电与人机元件 */

// ===== 二极管 =====
C({
  n: '普通整流二极管（1N4007 / M7）', q: '1N4007 M7 二极管', c: 'semi', sub: '二极管', m: 'mixed', app: 'power', tier: 1, v: '英飞凌 / 安森美 / 长电', art: 'diode', sym: 'D', hot: 1,
  s: '1A / 1000V · 正向压降 Vf ≈ 0.7V · 低频工频整流',
  d: '最经典的硅整流二极管（直插叫 1N4007，贴片 SMA 封装叫 M7）。用于 AC 整流、电源防反接和低频继电器续流。外壳灰/白色环一端为阴极（负极）。',
  p: ['耐压高达 1000V，价格仅几分钱'],
  pit: ['反向恢复时间慢（微秒级），严禁用于高频开关电源（DC-DC）续流'],
  u: 'https://www.onsemi.com/products/discrete-power-modules/rectifiers',
});
C({
  n: '肖特基二极管（SS34 / 1N5819 / BAT54）', q: '肖特基二极管 SS34 1N5819', c: 'semi', sub: '二极管', m: 'mixed', app: 'power', tier: 1, v: '英飞凌 / 安森美 / 长电', art: 'diode', sym: 'D', hot: 1,
  s: '低正向压降 0.2V~0.45V · 极快开关速度 · 耐压通常 20V~100V',
  d: '金属-半导体结二极管，导通压降几乎只有普通硅管的一半，发热更少、开关极快，是 DC-DC 续流、USB/电池双电源自动切换（OR-ing）和防反接的主力。',
  p: ['低压降省电、纳秒级开关速度'],
  pit: ['反向漏电流比普通硅管大，高温下漏电更明显，不适合微安级超低功耗电池防反接（改用 PMOS）'],
  u: 'https://baike.baidu.com/item/肖特基二极管',
});
C({
  n: '开关二极管（1N4148）', q: '1N4148 二极管', c: 'semi', sub: '二极管', m: 'mixed', app: 'signal', tier: 1, v: '英飞凌 / 安森美 / 长电', art: 'diode', sym: 'D',
  s: '100V / 150~300mA · 反向恢复时间仅 4ns',
  d: '机械键盘矩阵防鬼键（NKRO）的标配二极管！也用于高频小信号检波、钳位和逻辑“或”电路。',
  p: ['开关速度极快、体积小巧（SOD-123 / 玻璃封装）'],
  pit: ['载流能力小，不能用于大电流电源整流'],
  u: 'https://baike.baidu.com/item/1N4148',
});
C({
  n: '发光二极管 LED（0603 / 直插 / WS2812B）', q: '贴片 LED 0603 WS2812B', c: 'semi', sub: '二极管', m: 'mixed', app: 'ui', tier: 1, v: '英飞凌 / 安森美 / 长电', art: 'led', sym: 'LED / D', hot: 1,
  s: '正向压降 Vf：红黄 ~2.0V，蓝绿白 ~3.0V · 常规电流 2~20mA',
  d: '电路板上的“状态语言”。普通 LED 必须串联限流电阻（R = (VCC - Vf) / I）；WS2812B 等内置驱动芯片的智能 RGB 灯珠可用单根 IO 串联控制几百颗全彩灯。',
  p: ['直观显示供电、通信与运行状态', 'WS2812B 一根线玩转炫彩灯光'],
  pit: ['绝不能不加限流电阻直接接电源，否则瞬间烧毁', '贴片 LED 背面通常有绿色 T 字或三角箭头指向负极'],
  u: 'https://baike.baidu.com/item/发光二极管',
});
C({
  n: '光电耦合器（PC817 / EL817）', q: '光耦 PC817', c: 'semi', sub: '二极管', m: 'mixed', app: 'safe', tier: 2, v: '英飞凌 / 安森美 / 长电', art: 'ic', sym: 'U / OP',
  s: '隔离耐压 3750V~5000Vrms · 内部 LED + 光敏三极管',
  d: '“以光传电”的隔离器件，输入与输出之间没有电气连接。广泛用于开关电源反馈、PLC 工业输入隔离、强弱电继电器驱动隔离。',
  p: ['阻断地环路干扰与高压窜入，保护 MCU 安全'],
  pit: ['普通 PC817 带宽仅几十 kHz，高速通信（UART/SPI/CAN）需改用高速光耦（6N137）或数字隔离器（ISO77xx）'],
  u: 'https://baike.baidu.com/item/光电耦合器',
});

// ===== 晶体管与功率器件 =====
C({
  n: '双极三极管 BJT（S8050 / S8550 / 2N2222）', q: '三极管 S8050 SOT-23', c: 'semi', sub: '晶体管', m: 'mixed', app: 'signal', tier: 1, v: '英飞凌 / 安森美 / 长电', art: 'bjt', sym: 'Q', hot: 1,
  s: 'NPN（如 S8050/MMBT3904）与 PNP（如 S8550）· 电流控制型',
  d: '经典的电流放大与小功率开关器件，用 MCU 几毫安的基极电流即可控制几百毫安的蜂鸣器、继电器线圈或 LED 阵列。',
  p: ['价格极低、线性放大特性好', '导通门槛固定（Vbe ≈ 0.7V），适合低电压逻辑'],
  pit: ['基极必须串限流电阻（常见 1k~10kΩ），否则可能烧毁 MCU 引脚或三极管'],
  u: 'https://baike.baidu.com/item/双极型晶体管',
});
C({
  n: 'N 沟道功率 MOSFET（AO3400 / IRLZ44N）', q: 'MOSFET AO3400 IRLZ44N', c: 'semi', sub: '晶体管', m: 'mixed', app: 'power', tier: 1, v: '英飞凌 / 安森美 / 长电', art: 'mosfet', sym: 'Q / M', hot: 1,
  s: '电压控制型 · 导通电阻 Rds(on) 低至几毫欧 · 常见低端开关',
  d: '现代电力电子的绝对核心。小电流用 SOT-23 的 AO3400（30V 5.8A，3.3V MCU 可直接驱动）；大电流电机/加热棒用 TO-220 或 DFN 封装的逻辑电平 MOS。',
  p: ['驱动几乎不消耗静态电流，导通压降远低于三极管', '开关速度快，适合 PWM 调速调光'],
  pit: ['务必核对 Vgs(th) 和 3.3V 下的 Rds(on)，普通 10V 驱动 MOS 直接接 3.3V IO 会半导通发烫烧毁', '栅极建议串 10~100Ω 电阻并加 10kΩ 下拉电阻防悬空误导通'],
  u: 'https://www.infineon.com/cms/en/product/power/mosfet/',
});
C({
  n: 'P 沟道 MOSFET（AO3401 / SI2301）', q: 'PMOS AO3401 防反接', c: 'semi', sub: '晶体管', m: 'smd', app: 'power', tier: 2, v: '英飞凌 / 安森美 / 长电', art: 'mosfet', sym: 'Q / M',
  s: '栅极低电平导通 · 专长高端电源开关与无损防反接',
  d: '在电源正极侧做通断控制（高端开关）最方便的器件，也常用来搭建压降几乎为零的“防反接电路”，比肖特基二极管更省电。',
  p: ['无需升压自举即可控制电源正极通断', '防反接损耗极低'],
  pit: ['高压场景（如 >20V）要注意限制 Vgs 不超过最大耐压（常加稳压管钳位）'],
  u: 'https://baike.baidu.com/item/MOSFET',
});

// ===== 基础电源 / 模拟 / 逻辑 IC =====
C({
  n: '线性稳压器 LDO（AMS1117 / ME6211 / TPS7A）', q: 'LDO AMS1117-3.3 ME6211', c: 'semi', sub: '电源芯片', m: 'smd', app: 'power', tier: 1, v: 'TI / ADI / 圣邦微', art: 'ic', sym: 'U', hot: 1,
  s: '输入 5V → 输出 3.3V · 外围仅需 2 颗电容 · 超低纹波',
  d: '把较高直流电压平稳降为 3.3V/1.8V 的最简单方案。AMS1117 便宜经典但压差大（1.1V）且静态电流高；电池供电项目推荐静态电流仅微安级的 ME6211 / XC6206 / RT9013。',
  p: ['电路极其简单、输出纹波极低，适合给模拟/射频芯片供电'],
  pit: ['效率 = Vout/Vin，压差大+电流大时会严重发热（P = (Vin-Vout)×I），12V 转 3.3V 大电流请改用 Buck DC-DC'],
  u: 'https://www.ti.com/power-management/linear-regulators-ldo/overview.html',
});
C({
  n: '降压开关稳压器 Buck DC-DC（MP1584 / TPS5430 / SY8089）', q: 'Buck DC-DC 降压芯片 TPS5430', c: 'semi', sub: '电源芯片', m: 'smd', app: 'power', tier: 1, v: 'TI / ADI / 圣邦微', art: 'ic', sym: 'U', hot: 1,
  s: '效率 85%~96% · 配合功率电感与续流二极管/同步 MOS',
  d: '通过高频开关+电感储能实现高效降压，12V/24V 转 5V/3.3V 且电流超过 300mA 时的不二之选，大幅降低发热和电池消耗。',
  p: ['转换效率极高，支持大压差与大电流输出'],
  pit: ['PCB 布局很关键：输入电容、电感和续流回路形成的功率环路面积必须最小化，反馈线远离电感'],
  u: 'https://www.ti.com/power-management/non-isolated-dc-dc-switching-regulators/step-down-buck/overview.html',
});
C({
  n: '通用运算放大器（LM358 / OPA2333 / TP1542）', q: '运算放大器 LM358', c: 'semi', sub: '模拟与逻辑 IC', m: 'mixed', app: 'signal', tier: 1, v: 'TI / ADI / 圣邦微', art: 'opamp', sym: 'U', hot: 1,
  s: '双运放 SOP-8 / DIP-8 · 虚短虚断 · 放大/跟随/滤波/电流采样',
  d: '模拟电路的灵魂！通过不同电阻电容反馈网络实现同相放大、差分放大、电压跟随器和有源滤波。LM358 最便宜入门，精密采样请选轨到轨（Rail-to-Rail）、低失调运放（如 OPA2333）。',
  p: ['构建一切模拟信号调理电路的基石'],
  pit: ['LM358 不是轨到轨输出，5V 单电源供电时最高只能输出约 3.5V'],
  u: 'https://www.ti.com/amplifier-circuit/op-amps/overview.html',
});
C({
  n: '移位寄存器与逻辑芯片（74HC595 / 74HC04 / TXS0108E）', q: '74HC595 移位寄存器', c: 'semi', sub: '模拟与逻辑 IC', m: 'mixed', app: 'signal', tier: 2, v: 'TI / ADI / 圣邦微', art: 'ic', sym: 'U',
  s: '74HC 系列 CMOS 逻辑 · 3 根 IO 扩展 8~64 路输出',
  d: '74HC595 是最常用的 IO 扩展芯片（3 根线驱动多位数码管/点阵）；74HC165 扩展输入；TXS0108E / 74LVC4245 用于 3.3V 与 5V 之间的双向电平转换。',
  p: ['几毛钱解决 MCU 引脚不够或电平不匹配问题'],
  pit: ['CMOS 逻辑芯片未使用的输入脚绝不能悬空，必须接高或接地，否则功耗暴增甚至振荡'],
  u: 'https://www.ti.com/logic-voltage-translation/overview.html',
});

// ===== 机电与人机元件 =====
C({
  n: '轻触按键开关（6×6mm 插件 / 3×4mm 贴片）', q: '轻触开关 6x6 贴片按键', c: 'electro', sub: '开关与输入', m: 'mixed', app: 'ui', tier: 1, v: '欧姆龙 / 宏发 / 阿尔卑斯', art: 'sw', sym: 'SW / KEY', hot: 1,
  s: '常开微动 · 4 脚（两两内部导通）· 寿命 5万~50万次',
  d: '复位键（RESET）、启动键（BOOT）和用户按键标配。按下时内部金属弹片接通电路，松手自动弹回。',
  p: ['体积小、手感清脆、成本极低'],
  pit: ['4 脚开关容易把常通的两脚焊错方向，最保险的方法是接对角线两脚', '机械触点按下有 5~20ms 抖动，软件或硬件需做消抖'],
  u: 'https://components.omron.com/cn-zh/products/switches',
});
C({
  n: '旋转编码器（EC11）', q: 'EC11 旋转编码器', c: 'electro', sub: '开关与输入', m: 'tht', app: 'ui', tier: 2, v: '欧姆龙 / 宏发 / 阿尔卑斯', art: 'pot', sym: 'ENC / SW',
  s: 'A/B 两相正交脉冲 + 下按确认键 · 360° 无限旋转',
  d: '示波器、3D 打印机和智能旋钮的标配人机器件。通过检测 A/B 两相信号的相位先后判断顺时针还是逆时针旋转。',
  p: ['无限旋转、数字信号无老化漂移、集成按压确认'],
  pit: ['A/B 引脚需要上拉电阻并加 10nF~100nF 滤波电容消除触点抖动'],
  u: 'https://tech.alpsalpine.com/e/products/category/encorder/',
});
C({
  n: '电磁继电器（SRD-05VDC-SL-C）', q: '5V 继电器 SRD-05VDC', c: 'electro', sub: '继电器与声光', m: 'tht', app: 'ui', tier: 1, v: '欧姆龙 / 宏发 / 阿尔卑斯', art: 'relay', sym: 'K / RLY', hot: 1,
  s: '线圈 5V/12V · 触点 10A 250VAC · 常开(NO)/常闭(NC)/公共(COM)',
  d: '用弱电（MCU 5V）安全控制强电（AC220V 灯泡、水泵、电机）的经典开关，动作时发出清脆“咔哒”声，自带物理电气隔离。',
  p: ['交直流负载通吃、触点导通电阻极小、天然电气隔离'],
  pit: ['线圈两端必须并联反向续流二极管（如 1N4148/1N4007），否则断电瞬间反电动势会直接击穿驱动三极管', '不能用 MCU 引脚直接驱动，需加三极管或光耦'],
  u: 'https://www.hongfa.com/',
});
C({
  n: '蜂鸣器（有源 / 无源）', q: '有源蜂鸣器 无源蜂鸣器', c: 'electro', sub: '继电器与声光', m: 'mixed', app: 'ui', tier: 1, v: '欧姆龙 / 宏发 / 阿尔卑斯', art: 'sw', sym: 'BZ / LS',
  s: '有源（通直流即响）· 无源（需 2~4kHz PWM 方波驱动，可奏乐）',
  d: '设备开机提示、报警和按键反馈的声学元件。有源蜂鸣器内部带振荡源，通电就叫；无源蜂鸣器相当于微型喇叭，给不同频率 PWM 可播放音乐。',
  p: ['简单高效的声音反馈，体积小'],
  pit: ['电磁式蜂鸣器同样是感性负载，用三极管驱动时建议并联续流二极管'],
  u: 'https://baike.baidu.com/item/蜂鸣器',
});
