/* 被动元件（电阻、电容、电感、磁珠）与保护/时钟元件 */

// ===== 电阻器 =====
C({
  n: '贴片厚膜电阻（0402 / 0603 / 0805）', q: '贴片电阻 0603', c: 'resistor', sub: '固定电阻', m: 'smd', app: 'signal', tier: 1, v: '国巨 / 厚声 / 威世', art: 'res_smd', sym: 'R', hot: 1,
  s: '精度 ±1% / ±5% · 功率 1/16W~1/4W · 阻值 0Ω~10MΩ',
  d: '现代 PCB 上数量最多的元器件。新手画板最常用 0603（好焊）和 0402（省空间）；丝印 103 表示 10×10³ = 10kΩ，0R0 零欧姆电阻常用于跳线、单点接地和预留调试。',
  p: ['成本极低，一盘几千颗只要几元', '体积小，寄生电感比插件小', '覆盖上下拉、限流、分压等 90% 场景'],
  pit: ['注意额定功率，0603 仅 0.1W，大电流分压容易烧焦', '0402 及以下没有丝印，贴错不易肉眼排查'],
  u: 'https://www.yageo.com/zh-CN/Product/Index/rchip/thick_film',
});
C({
  n: '色环金属膜电阻（直插 1/4W）', q: '色环电阻 金属膜', c: 'resistor', sub: '固定电阻', m: 'tht', app: 'signal', tier: 1, v: '国巨 / 厚声 / 威世', art: 'res_tht', sym: 'R', hot: 1,
  s: '精度 ±1%（五环蓝底）· 功率 1/4W ~ 2W',
  d: '面包板实验和电子竞赛的经典元件，通过色环读取阻值（棕红橙黄绿蓝紫灰白黑对应 1~9、0）。金属膜比碳膜温漂更小、噪声更低。',
  p: ['面包板直插免焊接，原型验证最快', '温漂小、稳定性优于碳膜电阻'],
  pit: ['五环电阻容易把首尾读反，建议用万用表复测'],
  u: 'https://baike.baidu.com/item/色环电阻',
});
C({
  n: '合金电流采样电阻（毫欧级）', q: '合金采样电阻 2512', c: 'resistor', sub: '特种与功率电阻', m: 'smd', app: 'power', tier: 2, v: '国巨 / 厚声 / 威世', art: 'res_smd', sym: 'R',
  s: '阻值 1mΩ~100mΩ · 封装 1206 / 2512 · 功率 1W~3W · 低 TCR',
  d: '串联在电源或电机回路中，把电流转化为微小压降供运放/ADC 采样（I = V/R），广泛用于快充、BMS 电池管理和无刷电调。',
  p: ['极低阻值与低温度系数（±50ppm/℃）', '承受大脉冲电流能力强'],
  pit: ['PCB 布线必须采用开尔文四线接法（Kelvin Sensing），避免焊盘铜皮电阻引入误差'],
  u: 'https://www.vishay.com/en/resistors/current-sensing/',
});
C({
  n: '水泥电阻 / 绕线功率电阻', q: '水泥电阻 5W', c: 'resistor', sub: '特种与功率电阻', m: 'tht', app: 'power', tier: 2, v: '国巨 / 厚声 / 威世', art: 'res_tht', sym: 'R',
  s: '功率 5W ~ 50W · 陶瓷外壳封装',
  d: '用陶瓷水泥包裹电阻丝制成，耐高温、防爆，用于电源假负载、刹车泄放电阻、功放发射极均流等大功率发热场合。',
  p: ['功率余量大，短时过载能力强', '阻燃绝缘外壳安全可靠'],
  pit: ['绕线结构存在较大寄生电感，不适合高频电路', '满载时表面温度极高，需留出散热间距'],
  u: 'https://baike.baidu.com/item/水泥电阻',
});
C({
  n: '精密薄膜电阻（0.1% / 低温漂）', q: '精密薄膜电阻 0.1%', c: 'resistor', sub: '固定电阻', m: 'smd', app: 'signal', tier: 3, v: '国巨 / 厚声 / 威世', art: 'res_smd', sym: 'R',
  s: '精度 ±0.1% / ±0.05% · 温漂 5~25ppm/℃',
  d: '采用真空溅射薄膜工艺，用于高精度运放增益设定、基准电压分压、电桥测量和仪表电路。',
  p: ['极低温漂与极低电流噪声', '长期阻值漂移极小'],
  pit: ['耐脉冲过载能力不如厚膜电阻，潮湿环境下注意防硫化/防潮'],
  u: 'https://www.vishay.com/en/resistors/thin-film/',
});
C({
  n: '电位器 / 可调电阻（3296 / WH148）', q: '电位器 3296 WH148', c: 'resistor', sub: '可变与敏感电阻', m: 'mixed', app: 'ui', tier: 1, v: '欧姆龙 / 宏发 / 阿尔卑斯', art: 'pot', sym: 'VR / RV', hot: 1,
  s: '阻值 1kΩ~1MΩ · 线性(B型)/指数(A型) · 多圈精密或旋钮式',
  d: '三脚可调分压器。3296 蓝色多圈精密电位器常用于电源模块调压；WH148 旋钮电位器用于音量调节、亮度调节和位置反馈。',
  p: ['直接实现连续模拟调节', '多圈型调节精度极高'],
  pit: ['碳膜滑动触点有寿命限制，长期使用可能接触不良产生沙沙声'],
  u: 'https://baike.baidu.com/item/电位器',
});
C({
  n: 'NTC 热敏电阻（测温 / 防浪涌）', q: 'NTC 热敏电阻 10K 3950', c: 'resistor', sub: '可变与敏感电阻', m: 'mixed', app: 'signal', tier: 2, v: 'TDK / 顺络 / 伍尔特', art: 'therm', sym: 'RT / NTC',
  s: '负温度系数 · 常见 10kΩ B=3950（测温）或 5D-9（功率限流）',
  d: '温度越高阻值越低。小体积 NTC 用于电池、3D 打印机喷头和环境测温；大圆片功率 NTC 串在市电输入端抑制开机浪涌电流。',
  p: ['灵敏度高、价格极低', '电池包标配测温器件'],
  pit: ['阻值-温度关系是非线性的，MCU 需用 Steinhart-Hart 公式或查表法换算'],
  u: 'https://www.tdk-electronics.tdk.com/en/ntc-thermistors',
});
C({
  n: '压敏电阻（MOV）', q: '压敏电阻 10D471K', c: 'resistor', sub: '可变与敏感电阻', m: 'tht', app: 'safe', tier: 2, v: 'Littelfuse / 君耀', art: 'therm', sym: 'RV / MOV',
  s: '压敏电压 18V~1000V · 通流容量数千安培',
  d: '平时呈高阻态，一旦遭遇雷击或电网高压浪涌，阻值瞬间骤降将浪涌泄放，是 AC220V 电源输入端的标准防雷卫士。',
  p: ['吸收高能量浪涌能力强', '响应速度达纳秒级'],
  pit: ['多次吸收浪涌后会老化漏电甚至起火，必须串联保险丝并紧贴热保护'],
  u: 'https://www.littelfuse.com/products/varistors.aspx',
});

// ===== 电容器 =====
C({
  n: '贴片多层陶瓷电容 MLCC（0402 / 0603 / 0805）', q: '贴片陶瓷电容 MLCC 100nF', c: 'capacitor', sub: '陶瓷电容', m: 'smd', app: 'power', tier: 1, v: '村田 / 三星 / 风华', art: 'cap_mlcc', sym: 'C', hot: 1,
  s: '容值 1pF~100µF · 介质 C0G/NP0（稳）、X7R/X5R（大容量）',
  d: '数字电路最核心的“去耦滤波”电容。每个 MCU 电源引脚旁放一颗 100nF（0.1µF）MLCC 是硬件工程师的铁律；晶振负载电容必须选温漂极低的 NP0/C0G。',
  p: ['无极性、ESR 极低、高频滤波极佳', '体积微小、寿命极长'],
  pit: ['X5R/X7R 存在严重的直流偏压效应：耐压 6.3V 的 10µF 电容加 5V 时实际容值可能只剩 3µF，建议耐压留 2 倍以上余量', '大封装 MLCC 怕 PCB 弯折裂纹导致短路'],
  u: 'https://www.murata.com/zh-cn/products/capacitor/ceramiccapacitor',
});
C({
  n: '铝电解电容（直插 / 贴片）', q: '铝电解电容 470uF 25V', c: 'capacitor', sub: '电解电容', m: 'mixed', app: 'power', tier: 1, v: '尼吉康 / 红宝石 / 艾华', art: 'cap_elec', sym: 'C / EC', hot: 1,
  s: '容值 1µF~10000µF · 耐压 6.3V~450V · 有极性',
  d: '电源储能与低频纹波滤波主力，单位价格能买到的电容量最大。外壳白色竖条（或直插短脚）一侧为负极。',
  p: ['大容量、高耐压、性价比无敌', '能吸收电机启停或电源插拔时的能量冲击'],
  pit: ['有正负极！接反或超耐压会鼓包甚至爆裂', '高温会大幅缩短电解液寿命（温度每降 10℃ 寿命翻倍）'],
  u: 'https://www.nichicon.co.jp/english/products/alm_mini/',
});
C({
  n: '固态铝电解电容（高分子聚合物）', q: '固态电容 470uF 16V', c: 'capacitor', sub: '电解电容', m: 'mixed', app: 'power', tier: 2, v: '尼吉康 / 红宝石 / 艾华', art: 'cap_elec', sym: 'C / EC',
  s: '超低 ESR（毫欧级）· 耐大纹波电流 · 不会爆浆',
  d: '用导电高分子聚合物替代传统液态电解液，常见于电脑主板 CPU 供电、显卡和大电流 DC-DC 输出端。',
  p: ['ESR 极低，滤波效果和耐纹波电流远超普通电解', '无电解液干涸问题，高温寿命长'],
  pit: ['耐压通常较低（多在 2.5V~35V），成本高于普通液态铝电解'],
  u: 'https://baike.baidu.com/item/固态电容',
});
C({
  n: '钽电容（黄钽 / 黑钽聚合物）', q: '贴片钽电容 10uF 16V', c: 'capacitor', sub: '电解电容', m: 'smd', app: 'power', tier: 2, v: '村田 / 三星 / 风华', art: 'cap_tant', sym: 'C / CT',
  s: '容值 1µF~470µF · A/B/C/D 型贴片封装 · 有极性',
  d: '体积小、容值稳、无直流偏压衰减，常用于 LDO 稳压输出和军工/工业板卡。注意：钽电容上的色带标示的是**正极**（与铝电解/二极管相反！）。',
  p: ['容值不随直流电压衰减，温度特性好', '同等体积比铝电解小得多'],
  pit: ['色带是正极！新手最容易焊反冒烟', '传统二氧化锰钽电容耐浪涌差，用于电源输入必须 50% 以上降额（如 5V 电路选 ≥16V）'],
  u: 'https://baike.baidu.com/item/钽电容',
});
C({
  n: '薄膜电容（CBB / 安规 X2 / Y2）', q: '安规电容 X2 CBB 薄膜电容', c: 'capacitor', sub: '薄膜与超级电容', m: 'tht', app: 'safe', tier: 2, v: 'TDK / 顺络 / 伍尔特', art: 'cap_film', sym: 'C / CX',
  s: '无极性 · 耐压 100V~1600V · 自愈特性',
  d: '以聚丙烯（CBB）或聚酯薄膜为介质。音频分频、阻容降压、电机启动用 CBB；市电 220V 电源的 EMI 滤波必须用通过安规认证的 X2（跨线）和 Y2（对地）电容。',
  p: ['高频损耗极低、无压电啸叫', '击穿后具备局部自愈能力，安全性高'],
  pit: ['体积较大，不适合高密度小型化板卡'],
  u: 'https://baike.baidu.com/item/薄膜电容器',
});
C({
  n: '超级电容（法拉电容 / EDLC）', q: '超级电容 5.5V 1F', c: 'capacitor', sub: '薄膜与超级电容', m: 'tht', app: 'power', tier: 2, v: '村田 / 三星 / 风华', art: 'cap_elec', sym: 'C / SC',
  s: '容值 0.1F ~ 3000F · 单体耐压 2.7V / 5.5V',
  d: '双电层电容，容量比普通电容大百万倍，充放电循环可达几十万次。常用于 RTC 时钟后备供电、掉电瞬间保存数据（如行车记录仪/电表）。',
  p: ['秒级快充、数十万次寿命、无锂电池起火风险', '低温性能远优于锂电池'],
  pit: ['单体耐压仅 2.7V，串联使用时必须加均压电路防止过压损坏', '自放电比电池快'],
  u: 'https://baike.baidu.com/item/超级电容器',
});

// ===== 电感与磁珠 =====
C({
  n: '一体成型屏蔽功率电感（CDRH / 0630）', q: '一体成型电感 4.7uH', c: 'inductor', sub: '功率电感', m: 'smd', app: 'power', tier: 1, v: 'TDK / 顺络 / 伍尔特', art: 'inductor', sym: 'L', hot: 1,
  s: '感值 0.47µH~100µH · 饱和电流 Isat 2A~30A · 磁屏蔽',
  d: 'Buck/Boost 开关电源（DC-DC）的核心储能器件。将线圈埋入金属磁粉中压制成型，漏磁极小，不会干扰旁边的敏感电路。',
  p: ['全磁屏蔽、EMI 极低、不啸叫', '相同体积下饱和电流大、温升低'],
  pit: ['选型一定要看饱和电流 Isat 和温升电流 Irms，且需留出峰值电流 1.3 倍以上余量，否则电感饱和会烧毁 DC-DC 芯片'],
  u: 'https://product.tdk.com/zh/products/inductor/inductor/smd/index.html',
});
C({
  n: '贴片高频叠层 / 绕线电感（0402 / 0603）', q: '贴片高频电感 0402', c: 'inductor', sub: '高频电感', m: 'smd', app: 'signal', tier: 3, v: '村田 / 三星 / 风华', art: 'inductor', sym: 'L',
  s: '感值 1nH~1µH · 高 Q 值 · 高自谐振频率 SRF',
  d: '用于 Wi-Fi / 蓝牙 / 4G 天线的 π 型阻抗匹配网络、射频偏置和 LC 滤波器。',
  p: ['体积微小、高频特性优异', '绕线型 Q 值极高、插损小'],
  pit: ['工作频率必须远低于自谐振频率（SRF），否则电感会变成电容'],
  u: 'https://www.murata.com/zh-cn/products/inductor',
});
C({
  n: '贴片磁珠（Ferrite Bead）', q: '贴片磁珠 0603 600R', c: 'inductor', sub: 'EMI 滤波', m: 'smd', app: 'power', tier: 1, v: 'TDK / 顺络 / 伍尔特', art: 'bead', sym: 'FB / L', hot: 1,
  s: '标称阻抗如 100Ω / 600Ω @ 100MHz · 额定电流 0.2A~6A',
  d: '外形酷似黑色贴片电阻，但本质是“高频噪声吸收器”：直流电阻极小，而在几十~几百 MHz 呈纯阻性，把高频噪声转化为微弱热量消耗掉。常用于模拟电源（AVDD）与数字电源（DVDD）隔离。',
  p: ['比普通电感更能真正消耗噪声而非反射噪声', '简单串联即可改善 EMC 辐射'],
  pit: ['不能当作功率电感给 DC-DC 储能', '直流电流过大时磁珠会磁饱和导致阻抗暴跌'],
  u: 'https://product.tdk.com/zh/products/emc/emc/beads/index.html',
});
C({
  n: '共模电感（CMC）', q: '共模电感 USB CAN', c: 'inductor', sub: 'EMI 滤波', m: 'mixed', app: 'comm', tier: 2, v: 'TDK / 顺络 / 伍尔特', art: 'cmc', sym: 'L / CMC',
  s: '双线绕制同一磁芯 · 电源型（mH级）或高速差分型（90Ω@100MHz）',
  d: '允许有用的差模信号/电源电流无阻通过，同时对两根线上的同向共模干扰呈现极高阻抗。广泛用于市电输入端、USB、CAN、RS-485 和以太网接口。',
  p: ['EMI 整改神器，显著降低传导与辐射发射'],
  pit: ['高速差分线（USB/HDMI）必须选专用的高频低插损共模电感，否则会毁掉眼图'],
  u: 'https://product.tdk.com/zh/products/emc/emc/cmf_cmc/index.html',
});

// ===== 保护与时钟元件 =====
C({
  n: '自恢复保险丝（PPTC）', q: '自恢复保险丝 1812 500mA', c: 'protect', sub: '过流保护', m: 'mixed', app: 'safe', tier: 1, v: 'Littelfuse / 君耀', art: 'fuse', sym: 'F / PTC', hot: 1,
  s: '保持电流 Ih 0.1A~5A · 触发电流 It ≈ 2×Ih · 断电自动恢复',
  d: '高分子正温度系数热敏电阻。发生短路过流时发热导致阻值飙升从而限流，排除故障冷却后自动恢复导通。几乎每块 USB 开发板的 5V 入口都有一颗（如 500mA PPTC）。',
  p: ['免更换，保护电脑 USB 口不被短路烧毁', '体积小、成本低'],
  pit: ['响应速度较慢（毫秒~秒级），且动作后仍有微小漏电流，高压强电必须用一次性熔断器'],
  u: 'https://www.littelfuse.com/products/resettable-ptcs.aspx',
});
C({
  n: 'TVS 瞬态电压抑制二极管 / ESD 阵列', q: 'TVS 二极管 SMBJ5.0A USBLC6', c: 'protect', sub: '过压与静电保护', m: 'smd', app: 'safe', tier: 1, v: 'Littelfuse / 君耀', art: 'tvs', sym: 'D / TVS', hot: 1,
  s: '单向/双向 · 钳位电压 · 高速口用超低结电容 ESD（<1pF）',
  d: '遭遇人体静电（8kV/15kV）或电源浪涌时在皮秒级导通，把电压钳位在安全值以内。电源口用 SMBJ/SMAJ 系列；USB/HDMI/以太网口用低电容 ESD 阵列（如 USBLC6-2SC6）。',
  p: ['皮秒级极速响应，芯片接口的救命稻草'],
  pit: ['PCB 布局必须放在接口最入口处（信号先过 TVS 再进芯片），且接地路径越短越粗越好'],
  u: 'https://www.littelfuse.com/products/tvs-diodes.aspx',
});
C({
  n: '无源石英晶振（3225 / HC-49S / 32.768kHz）', q: '无源晶振 8MHz 3225', c: 'protect', sub: '时钟器件', m: 'mixed', app: 'signal', tier: 1, v: '爱普生 / 晶科鑫', art: 'xtal', sym: 'Y / X', hot: 1,
  s: '常见频点 8MHz / 12MHz / 16MHz / 25MHz / 32.768kHz · 精度 ±10~30ppm',
  d: '利用石英压电效应为 MCU 提供精准主时钟或 RTC 实时时钟（32.768kHz = 2¹⁵ Hz，分频 15 次刚好 1 秒）。无源晶振需要配合两颗起振匹配电容（常见 12pF~22pF）使用。',
  p: ['价格便宜、功耗极低、精度远高于 MCU 内部 RC 振荡器'],
  pit: ['起振电容要按晶振规格书的负载电容 CL 计算，不能盲目全用 22pF', '晶振必须紧贴 MCU，下方尽量不要走高速信号线'],
  u: 'https://www.epsondevice.com/crystal/en/',
});
C({
  n: '有源晶振（时钟振荡器 OSC）', q: '有源晶振 50MHz 3225', c: 'protect', sub: '时钟器件', m: 'smd', app: 'signal', tier: 2, v: '爱普生 / 晶科鑫', art: 'xtal', sym: 'Y / XO',
  s: '4 脚（VCC/GND/OUT/EN）· 输出方波 · 温补 TCXO 可达 ±0.5ppm',
  d: '内部已集成石英晶片和振荡电路，通电即直接输出稳定方波，无需匹配电容，抗干扰能力强，常用于 FPGA、以太网 PHY、高速 ADC 和 GPS 模块。',
  p: ['无需调起振、抗干扰强、可一驱多'],
  pit: ['需要独立供电，功耗与价格高于无源晶振；注意输出电平（1.8V / 3.3V）匹配'],
  u: 'https://www.epsondevice.com/crystal/en/products/oscillator/',
});
