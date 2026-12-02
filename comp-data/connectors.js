/* 连接器（排针、JST、Molex、FPC、大电流/工业）与接线端子 */

// ===== 排针与排母 =====
C({
  n: '2.54mm 标准排针 / 排母（Pin Header）', q: '2.54mm 排针 排母', c: 'connector', sub: '排针与板对板', m: 'mixed', app: 'wiring', tier: 1, v: 'JST / Molex / TE', art: 'header', sym: 'J / P / H', hot: 1,
  s: '间距 2.54mm（0.1 英寸）· 额定电流 ~3A · 单排/双排/直针/弯针',
  d: '电子世界最通用的板级连接标准，面包板、Arduino、树莓派 GPIO 全部采用 2.54mm 间距。排针可掰断成任意位数，配合杜邦线或排母叠插。',
  p: ['几乎所有模块与面包板原生兼容', '价格极低、手工焊接零难度'],
  pit: ['没有防呆结构，插排母时容易错位一格烧毁模块', '不抗振动，量产产品建议改用带卡扣的 JST/Molex'],
  u: 'https://baike.baidu.com/item/排针',
});
C({
  n: '牛角座 / 简牛座（IDC 2.54mm / 1.27mm）', q: '牛角座 DC3 10P 20P', c: 'connector', sub: '排针与板对板', m: 'mixed', app: 'wiring', tier: 2, v: 'JST / Molex / TE', art: 'header', sym: 'J',
  s: '双排带防呆缺口 · 常见 10P / 14P / 20P · 配合灰排线',
  d: '四周带护墙和防反插缺口的双排排针，配合压接好的灰排线使用。ARM JTAG-20P 调试口、FPGA 下载口、点阵屏接口大量使用。',
  p: ['物理防呆、一插即连多达几十根信号线', '支持卡扣锁紧防松脱'],
  pit: ['灰排线压接顺序要注意 1 脚红边对齐，弯针/直针脚序容易画镜像'],
  u: 'https://baike.baidu.com/item/牛角连接器',
});

// ===== JST 线对板系列 =====
C({
  n: 'JST SH 1.0mm 连接器（STEMMA QT / Qwiic）', q: 'JST SH 1.0mm 4P', c: 'connector', sub: 'JST 线对板系列', m: 'smd', app: 'wiring', tier: 2, v: 'JST / Molex / TE', art: 'jst', sym: 'J',
  s: '间距 1.0mm · 1A / 50V · 超薄贴片',
  d: 'Adafruit STEMMA QT 和 SparkFun Qwiic 免焊 I²C 传感器生态的统一接口（4Pin：GND/3.3V/SDA/SCL），也常用于微型无人机飞控。',
  p: ['极致小巧、带防呆、传感器即插即用'],
  pit: ['端子极细，很难手工压线，建议直接买成品线束；用力拉线容易把贴片座从 PCB 连焊盘扯掉'],
  u: 'https://www.jst-mfg.com/product/index.php?series=231',
});
C({
  n: 'JST GH 1.25mm 连接器（带锁扣）', q: 'JST GH 1.25mm', c: 'connector', sub: 'JST 线对板系列', m: 'smd', app: 'wiring', tier: 2, v: 'JST / Molex / TE', art: 'jst', sym: 'J',
  s: '间距 1.25mm · 1A / 50V · 顶部按压式锁扣',
  d: '开源无人机飞控 Pixhawk 的全套标准接口！在 1.25mm 极小间距上自带可靠的机械锁扣，剧烈震动下也不会松脱。',
  p: ['体积小且自带防松锁扣，抗震动极强'],
  pit: ['市面上 1.25mm 还有 Molex Picoblade（国内俗称 MX1.25），两者互不兼容！下单务必看清型号'],
  u: 'https://www.jst-mfg.com/product/index.php?series=105',
});
C({
  n: 'JST PH 2.0mm 连接器（锂电池标配）', q: 'JST PH 2.0 2P 锂电池', c: 'connector', sub: 'JST 线对板系列', m: 'mixed', app: 'power', tier: 1, v: 'JST / Molex / TE', art: 'jst', sym: 'J / BAT', hot: 1,
  s: '间距 2.0mm · 2A / 100V · 2P~16P',
  d: '单节 3.7V 锂电池（18650/软包锂电）最常见的接口！几乎所有带充电功能的开发板（如 Adafruit Feather、ESP32 电池板）都用 PH 2.0 2P。',
  p: ['体积适中、防反插、2A 载流满足大部分低功耗锂电设备'],
  pit: ['不同厂家锂电池的 PH2.0 正负极线序竟然有相反的！插上开发板前务必肉眼核对红黑线和板子 +/- 丝印'],
  u: 'https://www.jst-mfg.com/product/index.php?series=199',
});
C({
  n: 'JST XH 2.5mm 连接器（最常用线对板）', q: 'JST XH 2.54 2.5mm', c: 'connector', sub: 'JST 线对板系列', m: 'tht', app: 'wiring', tier: 1, v: 'JST / Molex / TE', art: 'jst', sym: 'J', hot: 1,
  s: '间距 2.5mm（与 2.54mm 近似）· 3A / 250V · 直插牢固',
  d: '国内使用量最大的线对板连接器之一：3D 打印机主板、步进电机、散热风扇、多节锂电池平衡充口（2S~6S）全部是 XH2.54。',
  p: ['牢固防呆、压线简单、价格便宜、通用性极高'],
  pit: ['官方标准间距是 2.50mm，引脚多（如 10P 以上）时直接插 2.54mm 洞洞板会略微发紧'],
  u: 'https://www.jst-mfg.com/product/index.php?series=277',
});

// ===== FPC / B2B / 弹簧针 / 大电流 =====
C({
  n: 'FPC / FFC 软排线座（0.5mm / 1.0mm）', q: 'FPC 排线座 0.5mm 翻盖', c: 'connector', sub: '高密与特种连接器', m: 'smd', app: 'comm', tier: 2, v: 'JST / Molex / TE', art: 'fpc', sym: 'J / FPC',
  s: '间距 0.5mm / 1.0mm · 上接/下接 · 翻盖式/抽屉式',
  d: '连接屏幕（LCD/OLED）、摄像头（CSI）、笔记本键盘和超薄板间信号的专用插座，配合柔性扁平排线使用。',
  p: ['超薄、高引脚密度（40P 仅 2cm 宽）'],
  pit: ['务必分清“上接”（触点朝上）还是“下接”（触点朝下），以及同向/反向排线，弄反了屏不亮甚至短路'],
  u: 'https://www.molex.com/en-us/products/connectors/ffc-fpc-connectors',
});
C({
  n: 'XT30 / XT60 / XT90 动力电池连接器', q: 'XT60 XT30 航模插头', c: 'connector', sub: '大电流与工业连接器', m: 'panel', app: 'power', tier: 1, v: 'JST / Molex / TE', art: 'xt60', sym: 'J / PWR', hot: 1,
  s: '持续电流：XT30(30A) / XT60(60A) / XT90(90A) · 镀金香蕉头 + 防呆外壳',
  d: '机器人、无人机、航模、移动电源和直流大功率供电的事实标准。黄色耐高温尼龙外壳，一侧圆弧一侧切角实现绝对防反接，XT90-S 还带防打火电阻。',
  p: ['接触电阻极低、防反接、插拔手感扎实可靠'],
  pit: ['焊接时建议先公母对插再焊线，防止尼龙外壳受热软化导致铜针歪斜；电源端永远装母头防短路'],
  u: 'https://baike.baidu.com/item/XT60',
});
C({
  n: 'GX12 / GX16 航空插头与 M12 防水接头', q: 'GX16 航空插头 M12 防水连接器', c: 'connector', sub: '大电流与工业连接器', m: 'panel', app: 'wiring', tier: 2, v: 'JST / Molex / TE', art: 'sma', sym: 'J',
  s: '金属外壳 + 螺纹锁紧 · 2~8 芯 · M12 可达 IP67 防水',
  d: '机箱面板对外引出电源和信号的圆形金属连接器。GX16 常见于 DIY 电源、CNC 和客制化键盘线；M8/M12 是工业传感器与自动化设备的国际防水标准。',
  p: ['螺纹锁死绝不松脱、金属外壳屏蔽电磁干扰、M12 支持防水防尘'],
  pit: ['焊杯式航空头焊线后务必套热缩管绝缘，防止内部线芯受拉碰触短路'],
  u: 'https://baike.baidu.com/item/航空插头',
});
C({
  n: '弹簧顶针（Pogo Pin）', q: 'Pogo Pin 弹簧针 磁吸', c: 'connector', sub: '高密与特种连接器', m: 'mixed', app: 'wiring', tier: 2, v: 'JST / Molex / TE', art: 'header', sym: 'J / TP',
  s: '内部精密弹簧 · 寿命 1万~10万次 · 常配合测试治具或磁吸充电',
  d: '内部带弹簧的镀金伸缩针。既用于智能手表/耳机的磁吸充电触点，更是硬件量产测试架（烧录治具）压接 PCB 测试点（Test Point）的必备器件。',
  p: ['免插拔动作，一压即通，极大提升烧录与充电体验'],
  pit: ['单针载流通常 1~3A，大电流需多针并联，且 PCB 对应焊盘建议沉金（ENIG）防氧化'],
  u: 'https://baike.baidu.com/item/弹簧针',
});

// ===== 接线端子（Terminal Blocks） =====
C({
  n: 'PCB 螺钉接线端子（KF301 / 5.08mm 蓝绿端子）', q: 'KF301 接线端子 5.08mm', c: 'terminal', sub: 'PCB 接线端子', m: 'tht', app: 'wiring', tier: 1, v: '菲尼克斯 / WAGO / 康瑞', art: 'terminal', sym: 'J / TB / P', hot: 1,
  s: '间距 5.0/5.08mm · 额定 10A~16A 300V · 可拼接 2P/3P',
  d: '硬件板上最常见的蓝色/绿色螺丝端子！拧松螺丝、塞入剥好皮的导线、拧紧即可牢固通电，广泛用于电源输入、继电器输出、电机和工业控制板。',
  p: ['无需压线钳，一把螺丝刀就能随时改线', '承载电流大、机械强度高'],
  pit: ['多股软线拧入前建议套管型冷压端子（切忌直接给软线上锡，焊锡受压会蠕变松动引起发热打火）'],
  u: 'https://baike.baidu.com/item/接线端子',
});
C({
  n: '插拔式凤凰端子（KF2EDGK 3.81mm / 5.08mm）', q: '插拔式接线端子 凤凰端子 3.81mm', c: 'terminal', sub: 'PCB 接线端子', m: 'tht', app: 'wiring', tier: 1, v: '菲尼克斯 / WAGO / 康瑞', art: 'terminal', sym: 'J / TB', hot: 1,
  s: '公座焊板 + 母头螺钉压线可整体拔出 · 3.81mm(8A) / 5.08mm(15A)',
  d: '因德国 Phoenix Contact（菲尼克斯）普及而俗称“凤凰端子”。设备维护或更换电路板时，无需逐根拆螺丝，直接把整个绿色插头拔下来即可，工控与 PLC 标配。',
  p: ['兼具螺钉端子的易接线与连接器的快拆维护能力', '可选带耳朵螺丝锁紧防震'],
  pit: ['3.81mm 与 5.08mm 外观相似但间距不同，画封装和买配对插头时务必核对间距与弯直方向'],
  u: 'https://www.phoenixcontact.com/zh-cn/products/pcb-terminal-blocks-and-pcb-connectors',
});
C({
  n: '弹簧按压式 PCB 端子（KF141R / 免螺丝）', q: '弹簧接线端子 KF141R', c: 'terminal', sub: 'PCB 接线端子', m: 'tht', app: 'wiring', tier: 2, v: '菲尼克斯 / WAGO / 康瑞', art: 'terminal', sym: 'J / TB',
  s: '间距 2.54mm / 3.5mm / 5.08mm · 按下橙色按钮插线即锁紧',
  d: '无需螺丝刀，手指按下按柄插入导线松手即靠不锈钢弹片夹紧，抗震动性能甚至优于螺钉端子，常用于照明驱动、传感器测试板和自动化设备。',
  p: ['单手快速接线、永不因热胀冷缩松动'],
  pit: ['载流能力通常略低于同尺寸大螺钉端子，插拔细软线时需先按住按钮'],
  u: 'https://www.wago.com/cn/pcb-terminal-blocks',
});
C({
  n: 'WAGO 221 杠杆快接端子（接线神器）', q: 'WAGO 221 快接端子', c: 'terminal', sub: '线对线与导轨端子', m: 'panel', app: 'wiring', tier: 1, v: '菲尼克斯 / WAGO / 康瑞', art: 'wago', sym: 'TB', hot: 1,
  s: '额定 32A / 450V · 兼容 0.14~4mm² 软硬导线 · 透明外壳可测电',
  d: '电工与硬件实验室公认的“线对线连接神器”：扳起橙色手柄、插线、扣下即完成可靠连接，自带测试孔可直接插万用表笔。',
  p: ['3 秒完成安全接线，告别黑胶布，可反复拆装复用', '软线硬线混接无压力'],
  pit: ['市面仿品夹力与阻燃性参差不齐，大电流/市电请认准正品 WAGO'],
  u: 'https://www.wago.com/global/installation-terminal-blocks-and-connectors/221-series',
});
C({
  n: '冷压端子（OT 圆形 / UT 叉形 / 管型 VE）与 DIN 导轨端子', q: '冷压端子 VE 管型 OT 叉形 UK2.5B', c: 'terminal', sub: '线对线与导轨端子', m: 'panel', app: 'wiring', tier: 2, v: '菲尼克斯 / WAGO / 康瑞', art: 'terminal', sym: 'TB',
  s: '管型针状（入凤凰端子）、OT/UT（入开关电源螺丝）、UK2.5B（入电控柜 35mm 导轨）',
  d: '规范工业配线的核心配件：用压线钳把铜鼻子冷压在多股铜线上，防止散丝短路和虚接发热；配合 35mm DIN 导轨端子构建整洁的电控箱。',
  p: ['杜绝多股线飞丝短路，大幅提升大电流接线可靠性'],
  pit: ['必须使用对应规格的棘轮压线钳压紧，普通老虎钳压不牢容易虚接打火'],
  u: 'https://baike.baidu.com/item/冷压端子',
});
