/* 经典 MCU 最小系统板 PCB 设计 */

P({
  n: 'STM32F103C8T6 最小系统板（Blue Pill 经典架构）', c: 'minsys', sub: 'ARM Cortex-M 最小系统', tier: 1, volt: 'logic', chip: 'STM32F103C8T6', art: 'stm32', hot: 1,
  s: 'LQFP48 · 3.3V 去耦矩阵 + 8MHz/32.768kHz 双晶振 + NRST + BOOT0 + SWD',
  formula: '起振匹配电容计算：C1 = C2 ≈ 2 × (CL - Cstray)，常见 8MHz CL=12~20pF 配 18~22pF',
  d: '电子工程师画第一块 32 位单片机 PCB 的“毕业设计”。掌握了这 5 大模块（电源滤波、时钟晶振、RC 复位、BOOT 启动配置、SWD 调试口），几乎所有 STM32/GD32 系列都能触类旁通。',
  bom: ['STM32F103C8T6（LQFP48）', '4 颗 100nF + 1 颗 4.7µF 电源去耦电容', '8MHz 无源晶振（3225）+ 2 颗 20pF C0G 电容', 'NRST 复位：10kΩ 上拉 + 100nF 电容 + 轻触按键', 'BOOT0：10kΩ 下拉电阻 + 跳线帽/拨码开关', 'SWD 4P 排针（3V3/SWDIO/SWCLK/GND）'],
  layout: ['每组 VDD/VSS 引脚旁都紧贴一颗 100nF（0402/0603）去耦电容，回流路径最短', '8MHz 晶振紧贴 PD0/PD1，走线短而对称，四周打接地过孔包地，晶振正下方禁止走任何信号线', 'VDDA 模拟电源建议经一颗 600Ω 磁珠与 3.3V 主电源隔离，提高 ADC 采样精度'],
  pit: ['千万别把 BOOT0 悬空！悬空会导致上电随机进不了主程序，必须接 10kΩ 下拉到 GND', 'VBAT 引脚不用纽扣电池时必须接到 3.3V，不能悬空', 'USB D+ 需接一颗 1.5kΩ 上拉电阻到 3.3V，电脑才能识别 USB 设备'],
  q: 'STM32F103C8T6 最小系统板 PCB', u: 'https://www.st.com/en/microcontrollers-microprocessors/stm32f103c8.html',
});
P({
  n: 'ESP32-S3 最小系统板（Wi-Fi + 蓝牙 + 原生 USB）', c: 'minsys', sub: '无线 IoT 最小系统', tier: 1, volt: 'logic', chip: 'ESP32-S3-WROOM-1', art: 'esp32', hot: 1,
  s: '模组级极简外围 · 3.3V(≥500mA) + EN 延时复位 + IO0 烧录 + 原生 USB',
  formula: 'EN 上电延时复位：10kΩ 上拉 + 1µF 电容到 GND（保证供电稳定后再释放复位）',
  d: '直接选用认证好的 ESP32-S3-WROOM 模组画最小系统板，免去射频匹配调试，而且内置原生 USB（GPIO19/20），连 CH340 串口芯片都能省掉，一根 Type-C 线直接下载和调试！',
  bom: ['ESP32-S3-WROOM-1 模组', '3.3V 电源（推荐 ≥500mA LDO 如 ME6217 或 SY8089 Buck）', '电源入口 22µF + 100nF 电容（抑制 Wi-Fi 发射瞬间 400mA 电流尖峰）', 'EN 脚：10kΩ 上拉 + 1µF 电容 + RESET 键', 'GPIO0：BOOT 下载按键', 'Type-C 16P 直连 IO19(D-) / IO20(D+)'],
  layout: ['最关键法则：模组顶部的 PCB 天线区域必须伸出主板边缘，或在主板对应区域全层挖空（禁止铺铜、禁止走线、禁止放金属件）！', '22µF 大电容紧贴模组 3V3 脚，防止开启 Wi-Fi 瞬间欠压重启（Brownout）', '模组底部 GND 散热焊盘打过孔阵列连接底层地平面'],
  pit: ['3.3V 电源如果用 250mA 小 LDO，一开 Wi-Fi 就无限重启！必须保证 ≥500mA 持续输出', 'EN 脚的 1µF 电容不能省，否则冷启动可能无法正常跑起来', 'Strapping 引脚（GPIO0/3/45/46）外接外设时注意不要破坏上电默认电平'],
  q: 'ESP32-S3 最小系统板 PCB', u: 'https://docs.espressif.com/projects/esp-hardware-design-guidelines/zh_CN/latest/esp32s3/index.html',
});
P({
  n: 'RP2040（树莓派 Pico）最小系统板', c: 'minsys', sub: 'ARM Cortex-M 最小系统', tier: 2, volt: 'logic', chip: 'RP2040', art: 'stm32',
  s: 'QFN-56 · 外挂 W25Q128 QSPI Flash + 12MHz 晶振 + USB 27Ω 匹配电阻',
  formula: 'USB 串阻匹配：D+ 与 D- 各自串联一颗 27Ω（±1%）电阻紧贴芯片引脚',
  d: '树莓派官方提供了极其详尽的《Hardware Design with RP2040》中文/英文画板指南，是学习 QFN 封装、外挂 QSPI Flash 和 4 层/2 层板规范布局的绝佳范本。',
  bom: ['RP2040（QFN-56）', 'W25Q128JVSIQ（16MB QSPI Flash）', '12MHz 晶振 + 2 颗匹配电容 + 1kΩ 串联阻尼电阻', '2 颗 27Ω USB 匹配电阻', '多颗 100nF + 1µF 去耦电容（含片内 1.1V 核压滤波）', 'BOOTSEL 按键（接 Flash CS 脚经 1kΩ 下拉进 U 盘烧录模式）'],
  layout: ['QSPI Flash 紧贴 RP2040 对应引脚，6 根 QSPI 线尽量短且避免换层', 'QFN-56 底部大 GND 焊盘必须打 9 颗过孔接地并兼顾散热', '1.1V 核压输出（VREG_VOUT）就近放 1µF 电容并星型连到 DVDD'],
  pit: ['RP2040 内部没有 Flash，忘记焊外部 QSPI Flash 芯片会直接变砖', 'USB D+/D- 忘记串 27Ω 电阻可能导致电脑无法识别设备'],
  q: 'RP2040 最小系统板 PCB', u: 'https://datasheets.raspberrypi.com/rp2040/hardware-design-with-rp2040.pdf',
});
P({
  n: 'CH32V003 超极简 RISC-V 最小系统板', c: 'minsys', sub: 'RISC-V 最小系统', tier: 1, volt: 'logic', chip: 'CH32V003F4P6', art: 'stm32', hot: 1,
  s: '支持 3.3V/5V 宽压直供 · 内置 48MHz RC 免晶振 · 仅需 1 根 SWIO 线调试',
  formula: '整板 BOM 成本 < ¥1.5：1 颗芯片 + 2 颗 100nF 电容 + 1 排排针',
  d: '世界上最容易画、最便宜的 32 位最小系统板之一！不需要外部晶振，不需要 LDO（可直接 5V 供电），只需要 1 根信号线（PD1/SWIO）配合 WCH-LinkE 就能烧录调试。',
  bom: ['CH32V003F4P6（TSSOP20）或 CH32V003J4M6（SOP8）', '100nF + 1µF 电源去耦电容', '3P 调试口（VCC / SWIO / GND）'],
  layout: ['去耦电容紧贴 VDD/VSS 引脚，几分钟即可在双面板上完成布局'],
  pit: ['不要在程序里轻易把 PD1（SWIO）复用成普通 GPIO，否则下次烧录需要用 WCH-LinkE 全片擦除才能救砖'],
  q: 'CH32V003 最小系统板 PCB', u: 'https://www.wch.cn/products/CH32V003.html',
});
P({
  n: 'STC8H / STC89C52 51 单片机最小系统', c: 'minsys', sub: '8051 经典最小系统', tier: 1, volt: 'logic', chip: 'STC8H8K64U / STC89C52', art: 'stm32',
  s: '5V 供电 · 串口冷启动下载（STC8H8K64U 支持原生 USB 免串口芯片下载）',
  formula: '经典 51 高电平复位：10µF 电容接 VCC + 10kΩ 电阻接地（现代 STC8H 可免外部复位和晶振）',
  d: '国内高校单片机实验板和电赛基础板的经典结构。老款 STC89C52 需要 11.0592MHz 晶振 + 上电复位；新款 STC8H8K64U 内部集成高精度时钟和硬件 USB，外围只需两颗电容。',
  bom: ['STC8H8K64U（LQFP32/48）或 STC89C52RC（DIP40）', '电源滤波 10µF + 100nF', '（STC89C52 需）11.0592MHz 晶振 + 30pF×2 + 10µF/10kΩ 复位电路'],
  layout: ['传统 51 的 P0 口为开漏输出，需外接 10kΩ 排阻上拉才能输出高电平'],
  pit: ['传统 51 用串口下载时，若 TX/RX 与串口芯片直连，冷启动断电时串口芯片 TX 会通过 MCU 保护二极管倒灌供电导致冷启动失败——需在 RXD 串一颗肖特基二极管防倒灌'],
  q: 'STC8H 最小系统板 PCB', u: 'https://www.stcmcudata.com/',
});
