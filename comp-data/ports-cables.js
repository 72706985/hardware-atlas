/* 连接线与线束、传输口与标准接口 */

// ===== 连接线与线束 =====
C({
  n: '杜邦线（DuPont 2.54mm 跳线）', q: '杜邦线 公对母 2.54mm', c: 'cable', sub: '原型与电子线', m: 'wire', app: 'wiring', tier: 1, v: 'USB-IF / 行业标准', art: 'cable', sym: 'W', hot: 1,
  s: '公对公 / 公对母 / 母对母 · 常见 10~30cm · 2.54mm 排针兼容',
  d: '每个硬件新手工具箱里的第一捆线！用于面包板、Arduino、STM32、传感器和下载器之间的免焊快速连线。',
  p: ['即插即用，搭原型电路最快', '彩色排线可撕开单根或多根并排使用'],
  pit: ['廉价杜邦线多为铜包铝且线径极细，电阻大、容易虚接，大电流供电（>500mA）或高速 SPI/I²C 时常导致莫名复位或通信失败'],
  u: 'https://baike.baidu.com/item/杜邦线',
});
C({
  n: '硅胶特软电子线（AWG12 ~ AWG26）', q: '硅胶线 16AWG 24AWG', c: 'cable', sub: '原型与电子线', m: 'wire', app: 'power', tier: 1, v: 'USB-IF / 行业标准', art: 'cable', sym: 'W', hot: 1,
  s: '耐温 -60℃~200℃ · 超细镀锡多股铜丝 · AWG 越小线越粗',
  d: '机器人、无人机、电池包和实验室电源线的首选导线！硅胶外皮极其柔软且烙铁烫不化，多股镀锡铜芯载流大、上锡快。记住 AWG 规律：24AWG 走信号（~2A）、18AWG 中电流（~10A）、14AWG 大电流（~25A）。',
  p: ['极其柔软耐弯折、耐高温不怕烙铁烫皮', '纯铜镀锡易焊接、电阻低'],
  pit: ['硅胶绝缘层较软，遇到锐利金属机箱边缘容易划破，需加护线环或蛇皮网'],
  u: 'https://baike.baidu.com/item/AWG',
});
C({
  n: '漆包线（0.1mm 飞线 / 绕制电感）', q: '漆包线 0.1mm 飞线', c: 'cable', sub: '原型与电子线', m: 'wire', app: 'wiring', tier: 2, v: 'USB-IF / 行业标准', art: 'cable', sym: 'W',
  s: '表面涂绝缘漆 · 直焊型（QA-1）烙铁高温直接去漆上锡',
  d: '硬件工程师画错 PCB 后的“后悔药”——飞线修板神器！0.1mm 细漆包线可以直接从 QFN/LQFP 细引脚飞线到目标焊盘；粗漆包线用于自绕电感和电机线圈。',
  p: ['极细不占空间、带绝缘漆不怕搭碰短路'],
  pit: ['修板买“聚氨酯直焊型（QA-1）”，350℃ 烙铁沾锡即可去漆；耐高温型需要用刀片刮漆非常麻烦'],
  u: 'https://baike.baidu.com/item/漆包线',
});
C({
  n: 'FFC / FPC 柔性扁平排线', q: 'FFC 软排线 0.5mm 同向', c: 'cable', sub: '排线与屏蔽线', m: 'wire', app: 'comm', tier: 2, v: 'USB-IF / 行业标准', art: 'fpc', sym: 'W',
  s: '间距 0.5mm / 1.0mm · A型同向（金属面同侧）/ B型反向（金属面异侧）',
  d: '配合 FPC 座使用，连接树莓派摄像头（CSI）、显示屏（DSI）和翻盖/滑盖设备内部板卡。',
  p: ['超薄可弯折、一次性并行传输数十路信号'],
  pit: ['购买时必须核对 4 个参数：引脚数（Pin）、间距（0.5/1.0mm）、长度、同向(A)/反向(B)'],
  u: 'https://baike.baidu.com/item/FFC排线',
});
C({
  n: '双绞线与屏蔽多芯线（RVVP / Cat6）', q: '屏蔽双绞线 RVVP RS485', c: 'cable', sub: '排线与屏蔽线', m: 'wire', app: 'comm', tier: 2, v: 'USB-IF / 行业标准', art: 'cable', sym: 'W',
  s: '两根差分线相互绞合 + 铝箔/铜网屏蔽层',
  d: 'RS-485、CAN 总线和以太网能够抗强干扰传输上百米的秘诀：双绞结构让外界电磁干扰均匀耦合到两根线上并在接收端相减抵消，屏蔽层进一步隔绝电场干扰。',
  p: ['极强抗电磁干扰能力，工业现场长距离通信必备'],
  pit: ['屏蔽层一般建议单端接地（低频）或两端经电容接地（高频），避免形成地环路'],
  u: 'https://baike.baidu.com/item/双绞线',
});
C({
  n: '同轴射频馈线（RG316 / 1.13mm / RG174）', q: '同轴电缆 RG316 1.13mm IPEX', c: 'cable', sub: '排线与屏蔽线', m: 'wire', app: 'comm', tier: 3, v: 'USB-IF / 行业标准', art: 'coax', sym: 'W',
  s: '特性阻抗 50Ω（通信/射频）或 75Ω（视频）· 中心导体+介质+屏蔽网',
  d: '传输 Wi-Fi、蓝牙、LoRa、GPS、4G 射频信号和示波器高频信号的专用线缆，严格维持 50Ω 特性阻抗以减少信号反射与损耗。',
  p: ['全屏蔽低损耗传输 GHz 级射频信号'],
  pit: ['射频线不能过度死折（会改变特性阻抗），且 50Ω 与 75Ω 系统不可混用'],
  u: 'https://baike.baidu.com/item/同轴电缆',
});

// ===== 传输口与标准接口 =====
C({
  n: 'USB Type-C 接口（6P / 16P / 24P）', q: 'USB Type-C 母座 16P 6P', c: 'port', sub: 'USB 接口家族', m: 'panel', app: 'comm', tier: 1, v: 'USB-IF / 行业标准', art: 'usbc', sym: 'J / USB', hot: 1,
  s: '正反盲插 · 6P(仅供电) / 16P(USB2.0+PD) / 24P(全功能 USB3/4+DP+240W)',
  d: '当代硬件设计绝对首选的接口！自己画板最常用 16P Type-C 母座：既好焊又能跑 USB 2.0 通信、串口下载和 PD 快充诱骗。',
  p: ['正反盲插体验极佳、一根线统一供电/数据/视频', 'PD 协议最高支持 48V 5A（240W）'],
  pit: ['做受电设备（Sink）时，CC1 和 CC2 引脚必须各自独立接一颗 5.1kΩ 下拉电阻到 GND，否则用双头 C-to-C 线插电脑或快充头根本不会输出 5V！'],
  u: 'https://www.usb.org/usb-type-c',
});
C({
  n: 'USB Type-A / Micro-USB / Mini-USB', q: 'USB Type-A Micro-USB 母座', c: 'port', sub: 'USB 接口家族', m: 'panel', app: 'comm', tier: 1, v: 'USB-IF / 行业标准', art: 'usba', sym: 'J / USB',
  s: 'USB 2.0（4 线：VBUS/D-/D+/GND）· USB 3.0（9 线蓝舌）',
  d: 'Type-A 至今仍是主机端（电脑、树莓派、充电头）的标配；Micro-USB 和 Mini-USB 曾统治旧代开发板（如老款 Arduino Nano、Blue Pill），新设计已全面向 Type-C 迁移。',
  p: ['存量设备极其庞大，Type-A 机械强度高'],
  pit: ['USB 2.0 的 D+/D- 是 90Ω 差分线，PCB 布线需等长紧耦合'],
  u: 'https://www.usb.org/',
});
C({
  n: 'RJ45 以太网口（8P8C / HR911105A）', q: 'RJ45 网口 HR911105A 带变压器', c: 'port', sub: '通信与网络口', m: 'panel', app: 'comm', tier: 2, v: 'USB-IF / 行业标准', art: 'rj45', sym: 'J / ETH',
  s: '百兆（4 线）或千兆（8 线）· 可选内置网络变压器（MagJack）与状态灯',
  d: '有线局域网与工业以太网标准接口，自带弹片锁扣防脱落。画 STM32/ESP32 以太网板时，直接选内置网络变压器的 RJ45（如汉仁 HR911105A）能省大量面积。',
  p: ['稳定可靠、传输距离达 100 米、支持 PoE 网线供电'],
  pit: ['网络变压器下方 PCB 区域应挖空所有铜皮以保证 1500V 电气隔离与抗干扰'],
  u: 'https://baike.baidu.com/item/RJ45',
});
C({
  n: 'RS-485 / CAN 工业总线接口', q: 'RS485 CAN 总线 接口', c: 'port', sub: '通信与网络口', m: 'panel', app: 'comm', tier: 2, v: 'USB-IF / 行业标准', art: 'terminal', sym: 'J / BUS',
  s: '两线差分（A/B 或 CANH/CANL）· 抗干扰强 · 距离可达 1200 米',
  d: '工业自动化（Modbus-RTU 跑在 RS-485 上）与汽车/机器人（CAN 总线）的两大王者。物理座子多采用 3.81mm 凤凰端子、DB9 或 XT30(2+2)。',
  p: ['支持多设备手拉手挂接、抗强电磁干扰、远距离传输'],
  pit: ['总线最远的两端必须各接一颗 120Ω 终端匹配电阻消除信号反射', '必须加 TVS 防雷击静电，工业现场建议加隔离收发器'],
  u: 'https://baike.baidu.com/item/RS-485',
});
C({
  n: 'SWD / JTAG 调试下载口（ARM 10P / 4P）', q: 'SWD 调试接口 1.27mm 10P', c: 'port', sub: '通信与网络口', m: 'mixed', app: 'comm', tier: 1, v: 'USB-IF / 行业标准', art: 'header', sym: 'J / SWD', hot: 1,
  s: 'SWD 仅需 4 线（VCC/SWDIO/SWCLK/GND）· 常见 2.54mm 4P 或 1.27mm 10P',
  d: '给 STM32、GD32、nRF52 等 ARM MCU 烧录程序和单步硬件调试的生命线。相比传统 20 针 JTAG，SWD 只需两根信号线就能完成全功能在线仿真。',
  p: ['支持断点单步调试与实时看内存，排错效率比串口打印高十倍'],
  pit: ['画自己的 MCU 板子时千万别忘留 SWD 接口或测试点，并把 NRST 一并引出方便救砖'],
  u: 'https://developer.arm.com/documentation/101761/1-0/Debug-and-trace-interface/Serial-Wire-Debug-signals',
});
C({
  n: 'HDMI / DisplayPort 音视频接口', q: 'HDMI 母座 19P', c: 'port', sub: '音视频与显示口', m: 'panel', app: 'comm', tier: 2, v: 'USB-IF / 行业标准', art: 'hdmi', sym: 'J / HDMI',
  s: 'HDMI 19 针（标准 / Mini / Micro）· 4 组高速 TMDS 差分对',
  d: '树莓派、FPGA 开发板和多媒体主板的标配高清视频+音频输出口。',
  p: ['一线传输高清音视频，显示器普及度最高'],
  pit: ['属于 GHz 级高速信号，PCB 需做 100Ω 差分阻抗控制、组内等长，并放超低电容（<0.5pF）ESD 保护阵列'],
  u: 'https://www.hdmi.org/',
});
C({
  n: '3.5mm TRS / TRRS 音频插座（PJ-320A）', q: '3.5mm 音频母座 PJ-320A', c: 'port', sub: '音视频与显示口', m: 'panel', app: 'signal', tier: 2, v: 'USB-IF / 行业标准', art: 'dcjack', sym: 'J / AUDIO',
  s: '3 段 TRS（立体声）或 4 段 TRRS（带麦克风）· 自带插入检测开关',
  d: '最经典的模拟耳机与麦克风接口，内部常带常闭弹片用于检测耳机是否插入从而自动切换扬声器。',
  p: ['模拟音频通用标准、成本低'],
  pit: ['4 段 TRRS 存在美标 CTIA（最常用）与国标 OMTP 两种地线/麦序定义，画板务必核对'],
  u: 'https://baike.baidu.com/item/3.5mm耳机接口',
});
C({
  n: 'SMA / IPEX（U.FL）射频天线接口', q: 'SMA 母座 IPEX 1代 天线座', c: 'port', sub: '射频、存储与电源口', m: 'panel', app: 'comm', tier: 2, v: 'USB-IF / 行业标准', art: 'sma', sym: 'J / ANT',
  s: '50Ω 阻抗 · SMA（外置胶棒天线，螺纹锁紧）/ IPEX（板内迷你按扣）',
  d: '无线模块外接天线的两大主角。ESP32/Wi-Fi/LoRa 模组板上常用几毫米大的 IPEX 一代座，通过馈线转接到机箱外壳上的 SMA 座拧上外置天线。',
  p: ['保证 50Ω 阻抗连续，显著提升无线通信距离'],
  pit: ['Wi-Fi 路由器常用反极性 RP-SMA（公母针芯互换），买天线时一定看清是“内螺内针”还是“内螺内孔”', 'IPEX 座子非常脆弱，插拔寿命通常仅约 30 次'],
  u: 'https://baike.baidu.com/item/SMA接头',
});
C({
  n: 'DC 圆形电源插座（DC-005 5.5×2.1mm）', q: 'DC-005 电源插座 5.5x2.1', c: 'port', sub: '射频、存储与电源口', m: 'panel', app: 'power', tier: 1, v: 'USB-IF / 行业标准', art: 'dcjack', sym: 'J / DC', hot: 1,
  s: '外径 5.5mm × 内针 2.1mm（或 2.5mm）· 典型 12V/24V 3A~5A · 内正外负',
  d: '路由器、Arduino Uno、监控摄像头和桌面电源适配器最常见的圆口直流供电座，3 号脚还可用于检测外部电源插入并自动断开内部电池。',
  p: ['通用适配器随手可得，插拔耐用'],
  pit: ['5.5×2.1 与 5.5×2.5 外观几乎一样但内针粗细不同，混插容易接触不良；绝大多数为“内正外负”，但仍有极少数仪器反极性，板端建议加防反接'],
  u: 'https://baike.baidu.com/item/DC电源插座',
});
C({
  n: 'MicroSD（TF）自弹式卡座', q: 'TF 卡座 自弹式 MicroSD', c: 'port', sub: '射频、存储与电源口', m: 'smd', app: 'comm', tier: 2, v: 'USB-IF / 行业标准', art: 'fpc', sym: 'J / SD',
  s: '支持 SPI 模式（4 线，MCU 易用）或 SDIO 4-bit 高速模式',
  d: '嵌入式系统扩展 GB 级大容量存储（日志、音频、字库、树莓派系统盘）最便宜的方案。常用按压自弹式（Push-Push）和掀盖式。',
  p: ['几块钱实现几十 GB 可插拔存储，SPI 模式任何单片机都能驱动'],
  pit: ['数据线（CMD/DAT）需加 10kΩ~47kΩ 上拉电阻，卡座电源口务必放 10µF+100nF 滤波电容防读写瞬间掉电'],
  u: 'https://www.sdcard.org/',
});
