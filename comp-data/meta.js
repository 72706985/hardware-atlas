/* 电子元器件图谱 · 元数据
 * 新增元器件：在 comp-data/*.js 中调用 C({...})
 *   n 名称  c 大类键(见 CATS)  sub 子类  m 封装/安装(见 MOUNTS)  app 应用场景(见 APPS)
 *   tier 学习阶段(1基础/2进阶/3专业)  v 代表厂商  art 图形键(见 COMP_ART)
 *   sym 常见位号(如 R / C / L / J)  s 关键参数/规格  d 简介
 *   p 选型优势[]  pit 常见坑点[]  u 权威官网/百科链接  q 搜索关键词(用于立创/DigiKey/识图)  hot 新手必知
 */
window.COMPS = [];
function C(o) { window.COMPS.push(o); }

window.CATS = {
  resistor:  { order: 1, label: '电阻器',         color: '#4fc3f7', desc: '限制电流、分压、采样与匹配阻抗的基础被动元件。硬件电路中数量最多，按工艺分为厚膜、薄膜、合金、绕线及敏感电阻。' },
  capacitor: { order: 2, label: '电容器',         color: '#2ee6a6', desc: '储存电荷、去耦滤波、隔直通交与定时。从 0402 陶瓷电容到法拉级超级电容，选型重点看容值、耐压、介质与 ESR。' },
  inductor:  { order: 3, label: '电感与磁珠',     color: '#ffd54f', desc: '储存磁场能量、阻高频通低频。DC-DC 电源靠功率电感储能，信号线靠磁珠与共模电感抑制 EMI 噪声。' },
  semi:      { order: 4, label: '半导体与基础 IC', color: '#f06292', desc: '二极管、三极管、MOSFET、电源芯片（LDO/DC-DC）、运放与逻辑芯片——构成电路的开关、放大与稳压核心。' },
  protect:   { order: 5, label: '保护与时钟元件', color: '#ff8a65', desc: '保护电路免受过流、静电（ESD）、浪涌损坏的防线，以及为 MCU 提供精准心跳的晶振与振荡器。' },
  connector: { order: 6, label: '连接器',         color: '#ba68c8', desc: '实现板对板、线对板可插拔连接的接口器件：排针、JST、Molex、FPC、XT60、航空插头等。' },
  terminal:  { order: 7, label: '接线端子',       color: '#81c784', desc: '无需焊接即可把导线牢固压接到 PCB 或导轨的接线部件：螺钉端子、凤凰端子、WAGO 快接、冷压端子等。' },
  cable:     { order: 8, label: '连接线与线束',   color: '#4dd0e1', desc: '承载电流与信号的导体：杜邦线、硅胶线、排线、双绞线、屏蔽线与同轴馈线，选型核心看线规（AWG）与屏蔽。' },
  port:      { order: 9, label: '传输口与标准接口', color: '#ffb74d', desc: '设备对外通信、供电、显示与调试的标准化接口：USB-C、RJ45、HDMI、RS-485、SMA、SWD、SD 卡座等。' },
  electro:   { order: 10, label: '机电与人机元件', color: '#90a4ae', desc: '实现人机交互、机械通断与声学输出的器件：轻触按键、拨码开关、旋转编码器、继电器、蜂鸣器等。' },
};

window.MOUNTS = {
  smd:   { order: 1, label: '贴片（SMD / SMT）', desc: '表面贴装器件，焊接在 PCB 表面焊盘上，体积小、适合自动化贴片机量产，是现代电子产品的主流。' },
  tht:   { order: 2, label: '直插（THT / DIP）', desc: '通孔插装器件，引脚穿过 PCB 钻孔焊接，机械强度高、方便面包板原型验证与大功率散热。' },
  mixed: { order: 3, label: '贴片 / 直插通用',   desc: '同时拥有贴片与直插版本，根据空间、电流或手工焊接需求灵活选用。' },
  panel: { order: 4, label: '板边 / 面板 / 线端', desc: '安装在 PCB 边缘、机箱面板或导线端部的连接器、接线端子与标准接口。' },
  wire:  { order: 5, label: '线缆与线束',         desc: '用于板间、设备间或机箱内部走线的各种导线与成品线缆。' },
};

window.APPS = {
  power:  { order: 1, label: '电源与滤波',   desc: '供电转换、储能、退耦滤波与大电流传输。' },
  signal: { order: 2, label: '信号与模拟',   desc: '分压、采样、放大、定时、时钟与高频射频处理。' },
  comm:   { order: 3, label: '数据与通信',   desc: '有线高速通信、总线接口、音视频传输与天线连接。' },
  wiring: { order: 4, label: '互连与布线',   desc: '板对板、线对板、机箱内部及工业现场的电气连接。' },
  safe:   { order: 5, label: '保护与隔离',   desc: '防反接、防静电（ESD）、防浪涌、过流保护与电气隔离。' },
  ui:     { order: 6, label: '控制与人机',   desc: '开关控制、用户输入、状态指示与声光反馈。' },
};

window.TIERS = {
  1: { order: 1, label: '第 1 阶段 · 新手必知', desc: '画第一块 PCB、搭第一个面包板电路就一定会用到的核心元器件。' },
  2: { order: 2, label: '第 2 阶段 · 工程进阶', desc: '做完整产品、通信接口、电源设计与可靠接线时高频使用的器件。' },
  3: { order: 3, label: '第 3 阶段 · 专业/高速/工控', desc: '高速信号、射频、工业现场、大功率或精密模拟电路专用器件。' },
};

window.VENDOR_INFO = {
  '国巨 / 厚声 / 威世': { desc: 'Yageo（国巨）、UniOhm（厚声）、Vishay（威世）是全球最主流的电阻厂商，覆盖消费级到精密车规级。', url: 'https://www.yageo.com' },
  '村田 / 三星 / 风华': { desc: 'Murata（村田）、Samsung（三星电机）、风华高科是贴片陶瓷电容（MLCC）和电感的核心供应商。', url: 'https://www.murata.com' },
  'TDK / 顺络 / 伍尔特': { desc: 'TDK、Sunlord（顺络电子）、Würth Elektronik（伍尔特）在功率电感、磁珠与 EMC 滤波器领域实力雄厚。', url: 'https://www.tdk.com' },
  '尼吉康 / 红宝石 / 艾华': { desc: 'Nichicon（尼吉康）、Rubycon（红宝石）、AiSHi（艾华）是著名的铝电解与固态电容厂商。', url: 'https://www.nichicon.co.jp' },
  'TI / ADI / 圣邦微': { desc: '德州仪器（TI）、亚德诺（ADI）与国产圣邦微（SGMICRO）主导电源管理、运放与模拟 IC 市场。', url: 'https://www.ti.com' },
  '英飞凌 / 安森美 / 长电': { desc: 'Infineon、onsemi、Nexperia 与国产长电/扬杰覆盖二极管、三极管、MOSFET 与 IGBT 分立器件。', url: 'https://www.infineon.com' },
  'Littelfuse / 君耀': { desc: 'Littelfuse（力特）、Bourns 与国产君耀在保险丝、TVS、压敏电阻等电路保护领域处于领先。', url: 'https://www.littelfuse.com' },
  '爱普生 / 晶科鑫': { desc: 'Epson（爱普生）、TXC（晶技）与国产晶科鑫（YXC）是主流晶振与时钟器件厂商。', url: 'https://www.epsondevice.com' },
  'JST / Molex / TE': { desc: '日本压着端子（JST）、莫仕（Molex）与泰科电子（TE Connectivity）定义了全球绝大多数线对板/板对板连接器标准。', url: 'https://www.jst-mfg.com' },
  '菲尼克斯 / WAGO / 康瑞': { desc: 'Phoenix Contact（菲尼克斯）、WAGO（万可）与国产康瑞/高松是工业接线端子的标杆。', url: 'https://www.phoenixcontact.com' },
  'USB-IF / 行业标准': { desc: '由 USB-IF、HDMI Forum、IEEE、IEC 等国际标准组织定义的通用物理接口与线缆规范。', url: 'https://www.usb.org' },
  '欧姆龙 / 宏发 / 阿尔卑斯': { desc: 'Omron（欧姆龙）、宏发（Hongfa）、Alps Alpine 在轻触开关、编码器与继电器领域广受认可。', url: 'https://www.omron.com' },
};
