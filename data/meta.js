/* 元数据：类型、架构分组、厂商、系列说明
 * 新增型号：在任意 data/*.js 中调用 B({...})
 *   n 名称  v 厂商键(见 VENDORS)  f 系列  t 类型(见 TYPES)  a 内核架构  y 年份
 *   s 关键规格  d 简介  p 优势[]  u 官网链接(可省略，默认用厂商官网)  hot 新手推荐  q 搜索关键词(可省略)
 */
window.BOARDS = [];
window.VENDORS = {};
window.FAMILIES = {};
function B(o) { window.BOARDS.push(o); }
function V(key, o) { window.VENDORS[key] = o; }
function FAM(vendor, family, desc) { window.FAMILIES[vendor + '|' + family] = desc; }

window.TYPES = {
  mcu:    { order: 1, label: 'MCU 芯片 / 系列', color: '#4fc3f7', desc: '微控制器（单片机）芯片本身或芯片系列。CPU、Flash、RAM 和外设集成在一颗芯片里，是嵌入式硬件的核心。' },
  board:  { order: 2, label: 'MCU 开发板',      color: '#81c784', desc: '以 MCU 为核心、引出 IO 并带有下载 / 供电电路的开发板，例如 Arduino、Nucleo、Blue Pill。通常跑裸机或 RTOS。' },
  module: { order: 3, label: '无线 SoC / 模组', color: '#ffb74d', desc: '集成 Wi-Fi / 蓝牙 / Zigbee / LoRa 等射频的芯片或模组，物联网（IoT）项目的主力。' },
  soc:    { order: 4, label: '应用处理器 SoC',   color: '#90a4ae', desc: '可运行 Linux / Android 的应用处理器芯片（MPU），通常带 MMU、DDR 接口和显示 / 多媒体单元。' },
  sbc:    { order: 5, label: '单板计算机 SBC',   color: '#ba68c8', desc: '一块板子就是一台完整电脑，运行 Linux 等操作系统，例如树莓派、香橙派、BeagleBone。' },
  ai:     { order: 6, label: 'AI / 边缘计算',    color: '#f06292', desc: '带 NPU / GPU 等 AI 加速单元的芯片或开发套件，用于视觉识别、机器人、端侧大模型。' },
  fpga:   { order: 7, label: 'FPGA / CPLD',      color: '#ffd54f', desc: '现场可编程门阵列：用 Verilog / VHDL 描述硬件电路，“画”出你自己的数字芯片。数字 IC 设计的入门必经之路。' },
};

window.ARCH_GROUPS = [
  { re: /FPGA|CPLD/i, name: 'FPGA / 可编程逻辑', desc: '不是 CPU，而是可重构的逻辑阵列（LUT + 触发器 + 布线）。SoC FPGA 会额外集成 ARM / RISC-V 硬核。' },
  { re: /Cortex-A|Neoverse|Carmel|Denver/i, name: 'ARM Cortex-A（应用处理器）', desc: 'ARM 的高性能应用处理器内核，带 MMU，可运行 Linux / Android，手机、树莓派、Jetson 都用它。' },
  { re: /Cortex-M|STAR-MC/i, name: 'ARM Cortex-M（微控制器）', desc: '2004 年起的 ARM 微控制器内核家族：M0/M0+（低成本）、M3（主流）、M4/M7（带 DSP/FPU）、M23/M33/M55/M85（ARMv8-M，带 TrustZone）。当今 MCU 市场的绝对主流。' },
  { re: /Cortex-R/i, name: 'ARM Cortex-R（实时）', desc: '面向硬实时场景（汽车、硬盘控制器、基带）的 ARM 内核。' },
  { re: /ARM7|ARM9|ARM11|ARM926|ARM1176/i, name: 'ARM 经典（ARM7/9/11）', desc: 'Cortex 之前的经典 ARM 内核。ARM7TDMI 曾是 2000 年代最流行的 32 位嵌入式内核，ARM11 驱动了初代树莓派。' },
  { re: /RISC-V/i, name: 'RISC-V', desc: '2010 年诞生于加州大学伯克利分校的开源指令集。免授权费、可自由扩展，中国厂商（沁恒、兆易、平头哥、乐鑫等）大量采用，被视为继 x86、ARM 之后的第三大架构。' },
  { re: /x86|Atom|Quark|Celeron|Intel Core|Pentium/i, name: 'x86', desc: 'Intel / AMD 的 PC 架构。x86 开发板可以直接运行 Windows 和标准 Linux 发行版。' },
  { re: /Xtensa/i, name: 'Xtensa（乐鑫等）', desc: 'Tensilica（现属 Cadence）的可配置处理器内核。乐鑫 ESP8266 / ESP32 / ESP32-S3 的核心都是 Xtensa。' },
  { re: /AVR/i, name: 'AVR（8 位）', desc: '1996 年 Atmel 推出的 8 位 RISC 单片机架构，因 Arduino 而家喻户晓。2016 年 Atmel 被 Microchip 收购。' },
  { re: /PIC/i, name: 'PIC', desc: 'Microchip 的 PIC 单片机家族（8 位 PIC10/12/16/18、16 位 PIC24/dsPIC、32 位 PIC32），工业控制领域历史悠久。' },
  { re: /8051|MCS-51/i, name: '8051 / MCS-51', desc: '1980 年 Intel 发布的 8 位 MCS-51 架构。专利到期后被数十家厂商兼容，至今仍是国内高校单片机课程的第一课。' },
  { re: /MSP430/i, name: 'MSP430（16 位）', desc: 'TI 的 16 位超低功耗 MCU 架构，曾是电池供电设备和电子设计竞赛的常客。' },
  { re: /C28x|DSP|TMS320/i, name: 'DSP', desc: '数字信号处理器，擅长乘加运算，用于电机控制、电源、音频与通信。' },
];

window.ERA_INFO = {
  1970: '1970 年代：微处理器诞生（Intel 4004 / 8080），单片机概念出现，Intel 8048 将 CPU、ROM、RAM 集成到一颗芯片。',
  1980: '1980 年代：8 位单片机黄金时代。Intel 8051、Motorola 68HC11 统治工业控制；1985 年 Xilinx 发明 FPGA。',
  1990: '1990 年代：Flash 单片机普及，PIC、AVR 让业余爱好者也能反复烧录；BASIC Stamp 开启“爱好者开发板”。',
  2000: '2000 年代：ARM7 / Cortex-M3 让 32 位走向平民；Arduino（2005）掀起创客运动；STM32（2007）诞生；BeagleBoard 开启开源 SBC。',
  2010: '2010 年代：树莓派（2012）、ESP8266 / ESP32 让 Linux 和 Wi-Fi 变得廉价；国产 MCU 崛起；RISC-V 开源指令集出现。',
  2020: '2020 年代：芯片短缺推动国产替代；RISC-V 全面开花；边缘 AI（NPU、Jetson）、Wi-Fi 6 / Matter 成为新热点。',
};

window.REGION_INFO = {
  '中国大陆': '中国大陆厂商近十年飞速崛起：乐鑫凭 ESP32 席卷全球物联网，兆易、沁恒、先楫在 MCU 和 RISC-V 上快速追赶，香橙派、Radxa、矽速等让 SBC 和 AI 板卡价格大幅下降。',
  '中国台湾': '中国台湾地区拥有完整的半导体产业链，联发科、友晶、应广等在 SoC、FPGA 教学板与超低成本 MCU 上各有特色。',
  '美国': '美国是现代 MCU、FPGA 与开源硬件文化的发源地之一：Intel、TI、Microchip、Xilinx，以及 Adafruit、SparkFun 等创客公司。',
  '欧洲': '欧洲拥有 ST、NXP、Infineon、Nordic 等 MCU 巨头，汽车与工业电子实力雄厚，Arduino 也诞生于意大利。',
  '英国': '英国是 ARM 架构的故乡，也诞生了树莓派和 BBC micro:bit 这两大教育计算项目。',
  '日本': '日本的瑞萨（Renesas）曾是全球最大 MCU 厂商之一，在汽车电子领域举足轻重；索尼也推出过 Spresense。',
  '韩国': '韩国的 Hardkernel 以 ODROID 系列高性能 SBC 闻名。',
  '中国香港': '香港的 Pine64 以低价开源 Linux 设备（SBC、手机、笔记本）著称。',
  '其他': '其他国家与地区的厂商。',
};

/* ---------------- 厂商 ---------------- */
// MCU 厂商
V('ST',         { short: 'ST 意法半导体', name: '意法半导体 STMicroelectronics', region: '欧洲', founded: 1987, url: 'https://www.st.com', desc: '由意大利 SGS 与法国 Thomson 合并而成。2007 年推出的 STM32 系列凭借丰富的型号、完善的生态（CubeMX、HAL 库）成为全球最流行的 32 位 MCU 家族，在中国几乎是“单片机进阶”的代名词。' });
V('WeAct',      { short: 'WeAct Studio', name: 'WeAct Studio 微行工作室', region: '中国大陆', url: 'https://github.com/WeActStudio', desc: '国内知名的开源核心板设计团队，Black Pill（STM32F411）、STM32H7 核心板等深受爱好者欢迎，全部原理图开源。' });
V('GigaDevice', { short: '兆易创新 GigaDevice', name: '兆易创新 GigaDevice', region: '中国大陆', founded: 2005, url: 'https://www.gigadevice.com.cn', desc: '北京的存储与 MCU 厂商，NOR Flash 全球领先。GD32 系列是国产 32 位 MCU 的代表，与 STM32 引脚兼容，并率先推出 RISC-V 通用 MCU。' });
V('WCH',        { short: '沁恒 WCH', name: '南京沁恒微电子 WCH', region: '中国大陆', founded: 2004, url: 'https://www.wch.cn', desc: '因 USB 转串口芯片 CH340 名满天下。近年推出自研青稞 RISC-V 内核的 CH32V 系列，价格极低（CH32V003 约 1 毛钱），并集成 USB、以太网、蓝牙等接口。' });
V('Artery',     { short: '雅特力 Artery', name: '雅特力科技 Artery Technology', region: '中国大陆', founded: 2016, url: 'https://www.arterytek.com', desc: '国产高主频 Cortex-M4 MCU 厂商，AT32 系列以高主频、大容量、高性价比著称。' });
V('HPMicro',    { short: '先楫 HPMicro', name: '上海先楫半导体 HPMicro', region: '中国大陆', founded: 2020, url: 'https://www.hpmicro.com', desc: '专注高性能 RISC-V MCU，HPM6000 系列主频高达 800MHz 以上，面向工业控制、电机与显示。' });
V('STC',        { short: 'STC 宏晶', name: 'STC 宏晶科技（深圳）', region: '中国大陆', url: 'https://www.stcmcudata.com', desc: '国产 8051 单片机代表，串口即可下载程序，无需专用编程器，是无数中国电子工程师的“第一颗单片机”。' });
V('Padauk',     { short: '应广 Padauk', name: '应广科技 Padauk', region: '中国台湾', url: 'http://www.padauk.com.tw', desc: '以超低成本 OTP 单片机闻名，PMS150C 单价约 3 美分，常见于玩具、小家电。' });
V('Microchip',  { short: 'Microchip 微芯', name: '微芯科技 Microchip Technology', region: '美国', founded: 1989, url: 'https://www.microchip.com', desc: 'PIC 单片机的缔造者，2016 年收购 Atmel 后同时拥有 AVR 与 SAM（ARM）产品线，Arduino Uno 的 ATmega328P 就出自它家。也通过收购 Microsemi 拥有 PolarFire FPGA。' });
V('NXP',        { short: 'NXP 恩智浦', name: '恩智浦半导体 NXP Semiconductors', region: '欧洲', founded: 2006, url: 'https://www.nxp.com', desc: '由飞利浦半导体独立而来，2015 年合并飞思卡尔（Freescale，原摩托罗拉半导体）。产品覆盖 LPC、Kinetis、i.MX RT 跨界 MCU 与 i.MX 应用处理器，汽车电子全球领先。' });
V('TI',         { short: 'TI 德州仪器', name: '德州仪器 Texas Instruments', region: '美国', founded: 1930, url: 'https://www.ti.com', desc: '模拟与嵌入式处理巨头，发明了集成电路（1958，Jack Kilby）。MSP430、C2000、Sitara、SimpleLink 无线等系列以及廉价 LaunchPad 开发板深受欢迎。' });
V('Renesas',    { short: 'Renesas 瑞萨', name: '瑞萨电子 Renesas Electronics', region: '日本', founded: 2002, url: 'https://www.renesas.com', desc: '由日立、三菱、NEC 的半导体部门合并而成，曾长期是全球第一大 MCU 厂商，汽车 MCU 实力强劲。Arduino Uno R4 采用了瑞萨 RA4M1。' });
V('Infineon',   { short: 'Infineon 英飞凌', name: '英飞凌 Infineon Technologies', region: '欧洲', founded: 1999, url: 'https://www.infineon.com', desc: '德国半导体巨头，由西门子半导体独立。功率器件与汽车 MCU（AURIX）全球领先，2020 年收购赛普拉斯（Cypress）获得 PSoC 产品线。' });
V('SiLabs',     { short: 'Silicon Labs 芯科', name: '芯科科技 Silicon Labs', region: '美国', founded: 1996, url: 'https://www.silabs.com', desc: '物联网无线 SoC 专家，EFR32 系列在 Zigbee、Thread、Matter、蓝牙 Mesh 领域广泛应用。' });
V('Nordic',     { short: 'Nordic 北欧半导体', name: 'Nordic Semiconductor', region: '欧洲', founded: 1983, url: 'https://www.nordicsemi.com', desc: '挪威的低功耗蓝牙（BLE）霸主，nRF51/nRF52 系列是智能手环、无线键鼠、micro:bit 的心脏。' });
V('Espressif',  { short: '乐鑫 Espressif', name: '乐鑫信息科技 Espressif Systems', region: '中国大陆', founded: 2008, url: 'https://www.espressif.com', desc: '上海的物联网芯片公司。ESP8266 以几美元的价格把 Wi-Fi 带进创客世界，ESP32 系列更成为全球最流行的 Wi-Fi + 蓝牙 MCU，开源框架 ESP-IDF 生态完善。' });
V('AiThinker',  { short: '安信可 Ai-Thinker', name: '安信可科技 Ai-Thinker', region: '中国大陆', url: 'https://www.ai-thinker.com', desc: '深圳的无线模组厂商，ESP-01、ESP-12F、ESP32-CAM 等模组几乎人手一块。' });
V('Bouffalo',   { short: '博流 Bouffalo Lab', name: '博流智能 Bouffalo Lab', region: '中国大陆', founded: 2016, url: 'https://www.bouffalolab.com', desc: '南京的 RISC-V 无线 SoC 厂商，BL602 / BL616 / BL808 以低成本 Wi-Fi + BLE 方案著称。' });
V('HiSilicon',  { short: '华为 / 海思', name: '华为 · 海思半导体 HiSilicon', region: '中国大陆', founded: 2004, url: 'https://www.hisilicon.com', desc: '华为旗下芯片设计公司，安防摄像头 SoC 曾占全球大半份额。Hi3861 是 OpenHarmony 入门的热门芯片；昇腾（Ascend）系列面向 AI。' });

// 创客 / 开源硬件
V('Arduino',    { short: 'Arduino', name: 'Arduino', region: '欧洲', founded: 2005, url: 'https://www.arduino.cc', desc: '2005 年诞生于意大利伊夫雷亚交互设计学院，用极简的 IDE 和统一的板型让“不会电子的人也能做硬件”，开创了全球创客运动。2025 年被高通收购。' });
V('Adafruit',   { short: 'Adafruit', name: 'Adafruit Industries', region: '美国', founded: 2005, url: 'https://www.adafruit.com', desc: '纽约的开源硬件公司，由 Limor Fried 创立。Feather 板型规范和 CircuitPython 是它的两大贡献，教程质量极高。' });
V('SparkFun',   { short: 'SparkFun', name: 'SparkFun Electronics', region: '美国', founded: 2003, url: 'https://www.sparkfun.com', desc: '美国科罗拉多州的开源硬件零售与设计商，Qwiic 免焊接 I²C 生态的推动者。' });
V('PJRC',       { short: 'PJRC (Teensy)', name: 'PJRC（Paul Stoffregen）', region: '美国', url: 'https://www.pjrc.com', desc: 'Teensy 系列的设计者。Teensy 以小尺寸、高性能、出色的 USB 与音频库在音乐电子和高速控制领域备受推崇。' });
V('Seeed',      { short: 'Seeed 矽递', name: '矽递科技 Seeed Studio', region: '中国大陆', founded: 2008, url: 'https://www.seeedstudio.com', desc: '深圳的开源硬件公司，Grove 模块系统与拇指大小的 XIAO 系列开发板广受欢迎。' });
V('M5Stack',    { short: 'M5Stack', name: '明栈信息科技 M5Stack', region: '中国大陆', founded: 2017, url: 'https://m5stack.com', desc: '深圳的模块化 ESP32 开发套件厂商，带外壳、屏幕和电池的“积木式”设计让原型开发像搭乐高。2024 年被乐鑫控股。' });
V('Microbit',   { short: 'micro:bit', name: 'Micro:bit 教育基金会', region: '英国', founded: 2016, url: 'https://microbit.org', desc: '由 BBC 发起的教育计算项目，向英国学生免费发放上百万块，现已在全球 60 多个国家用于编程教育。' });
V('Wemos',      { short: 'WEMOS / LOLIN', name: 'WEMOS（LOLIN）', region: '中国大陆', url: 'https://www.wemos.cc', desc: '以 D1 mini 系列 ESP8266 / ESP32 迷你开发板闻名的国产品牌。' });
V('LilyGO',     { short: 'LilyGO', name: '芯元电子 LilyGO', region: '中国大陆', url: 'https://lilygo.cc', desc: '深圳的 ESP32 创意板卡厂商，T-Display、T-Deck 等带屏/键盘的板子很有特色。' });
V('Heltec',     { short: 'Heltec 汇通', name: '成都汇通 Heltec Automation', region: '中国大陆', url: 'https://heltec.org', desc: '以 ESP32 + LoRa 开发板闻名，Meshtastic 社区的常用硬件。' });
V('Parallax',   { short: 'Parallax', name: 'Parallax Inc.', region: '美国', founded: 1986, url: 'https://www.parallax.com', desc: '美国教育电子公司，1992 年的 BASIC Stamp 是现代爱好者开发板的鼻祖之一；还设计了独特的多核 Propeller 处理器。' });
V('Sony',       { short: 'Sony 索尼', name: '索尼半导体 Sony Semiconductor Solutions', region: '日本', url: 'https://developer.sony.com/spresense', desc: '索尼推出的 Spresense 开发板采用自家 GPS + 多核 MCU，面向音频与定位应用。' });
V('Particle',   { short: 'Particle', name: 'Particle Industries', region: '美国', founded: 2012, url: 'https://www.particle.io', desc: '物联网云平台 + 硬件公司，开发板自带云端 OTA 与设备管理。' });

// SBC / 处理器
V('RPi',        { short: '树莓派 Raspberry Pi', name: '树莓派基金会 / Raspberry Pi Ltd', region: '英国', founded: 2009, url: 'https://www.raspberrypi.com', desc: '英国剑桥的慈善基金会，2012 年以 35 美元的价格推出树莓派，让每个人都买得起一台 Linux 电脑。累计销量超过 6000 万台，2021 年起还自研了 RP2040 / RP2350 微控制器。' });
V('Beagle',     { short: 'BeagleBoard.org', name: 'BeagleBoard.org 基金会', region: '美国', founded: 2008, url: 'https://www.beagleboard.org', desc: '由 TI 工程师发起的非营利开源硬件组织，BeagleBoard（2008）比树莓派更早开启开源 ARM 单板机时代。' });
V('NVIDIA',     { short: 'NVIDIA 英伟达', name: '英伟达 NVIDIA', region: '美国', founded: 1993, url: 'https://developer.nvidia.com/embedded-computing', desc: 'GPU 与 AI 计算霸主。Jetson 系列把 CUDA 带进嵌入式与机器人领域，是边缘 AI 的事实标准。' });
V('Intel',      { short: 'Intel 英特尔', name: '英特尔 Intel', region: '美国', founded: 1968, url: 'https://www.intel.com', desc: '微处理器的发明者（4004，1971）。8048 / 8051 定义了单片机，后来也推出过 Galileo、Edison 等创客板。' });
V('Rockchip',   { short: '瑞芯微 Rockchip', name: '瑞芯微电子 Rockchip', region: '中国大陆', founded: 2001, url: 'https://www.rock-chips.com', desc: '福州的 SoC 厂商，RK3399、RK3588 等芯片是国产 ARM 单板机和边缘 AI 盒子的主力。' });
V('Allwinner',  { short: '全志 Allwinner', name: '全志科技 Allwinner', region: '中国大陆', founded: 2007, url: 'https://www.allwinnertech.com', desc: '珠海的 SoC 厂商，以平板与 OTT 盒子芯片起家，H3、H618 等芯片让几十元的 Linux 板成为可能，D1 是首批量产的 64 位 RISC-V Linux 芯片之一。' });
V('OrangePi',   { short: '香橙派 Orange Pi', name: '深圳迅龙软件 Orange Pi', region: '中国大陆', founded: 2014, url: 'http://www.orangepi.org', desc: '国内最大的开源单板机品牌之一，以高性价比著称，产品覆盖全志、瑞芯微、华为昇腾平台。' });
V('Radxa',      { short: 'Radxa 瑞莎', name: '瑞莎计算机 Radxa', region: '中国大陆', url: 'https://radxa.com', desc: '深圳的 SBC 厂商，ROCK 系列基于瑞芯微芯片，以文档和社区支持完善著称。' });
V('Hardkernel', { short: 'Hardkernel (ODROID)', name: 'Hardkernel', region: '韩国', founded: 2008, url: 'https://www.hardkernel.com', desc: '韩国厂商，ODROID 系列以高性能 ARM 与 x86 SBC 闻名。' });
V('Pine64',     { short: 'Pine64', name: 'Pine64', region: '中国香港', founded: 2015, url: 'https://pine64.org', desc: '以社区驱动、超低价开源设备（SBC、PinePhone 手机、Pinebook 笔记本）著称。' });
V('BananaPi',   { short: '香蕉派 Banana Pi', name: 'Banana Pi（SinoVoip）', region: '中国大陆', founded: 2014, url: 'https://www.banana-pi.org', desc: '深圳的开源硬件品牌，产品线覆盖路由器板、RISC-V 板与工控板。' });
V('MilkV',      { short: 'Milk-V', name: '深圳算能 Milk-V', region: '中国大陆', founded: 2023, url: 'https://milkv.io', desc: '专注 RISC-V 的开发板品牌，从几十元的 Duo 到 64 核 Pioneer 工作站，覆盖全谱系。' });
V('StarFive',   { short: '赛昉 StarFive', name: '赛昉科技 StarFive', region: '中国大陆', founded: 2018, url: 'https://www.starfivetech.com', desc: '国内 RISC-V CPU IP 与芯片公司，昉·星光 VisionFive 2 是首批面向大众的高性能 RISC-V Linux 板之一。' });
V('Sipeed',     { short: '矽速 Sipeed', name: '矽速科技 Sipeed', region: '中国大陆', founded: 2018, url: 'https://www.sipeed.com', desc: '深圳的开源硬件团队，以 RISC-V、FPGA（Tang 系列）和 AI 视觉（Maix 系列）板卡闻名，价格极具冲击力。' });
V('Canaan',     { short: '嘉楠 Kendryte', name: '嘉楠科技 Canaan · 勘智 Kendryte', region: '中国大陆', founded: 2013, url: 'https://www.kendryte.com', desc: '以矿机芯片起家，勘智（Kendryte）K210 是最早的 RISC-V + KPU AI 芯片之一。' });
V('SiFive',     { short: 'SiFive', name: 'SiFive', region: '美国', founded: 2015, url: 'https://www.sifive.com', desc: '由 RISC-V 发明者（伯克利 Krste Asanović 等）创立，发布了世界上第一款商用 RISC-V 开发板 HiFive1。' });
V('Luckfox',    { short: 'Luckfox 幸狐', name: '幸狐科技 Luckfox', region: '中国大陆', url: 'https://www.luckfox.com', desc: '基于瑞芯微 RV1103 / RV1106 的超低价 Linux 微型板卡厂商。' });
V('LattePanda', { short: 'LattePanda (DFRobot)', name: 'LattePanda（DFRobot）', region: '中国大陆', url: 'https://www.lattepanda.com', desc: 'DFRobot 推出的 x86 单板机系列，可直接运行完整 Windows，并集成 Arduino 协处理器。' });
V('Qualcomm',   { short: 'Qualcomm 高通', name: '高通 Qualcomm', region: '美国', founded: 1985, url: 'https://www.qualcomm.com', desc: '移动 SoC 巨头（骁龙）。推出过 96Boards 规范的 DragonBoard，2025 年收购了 Arduino。' });
V('MediaTek',   { short: 'MediaTek 联发科', name: '联发科技 MediaTek', region: '中国台湾', founded: 1997, url: 'https://www.mediatek.com', desc: '全球领先的移动与物联网 SoC 厂商，推出过 LinkIt 系列开发平台。' });

// FPGA
V('AMD',        { short: 'AMD (Xilinx)', name: 'AMD · 原赛灵思 Xilinx', region: '美国', founded: 1984, url: 'https://www.amd.com/en/products/adaptive-socs-and-fpgas.html', desc: 'Xilinx 于 1985 年发明了 FPGA，长期占据全球 FPGA 市场半壁江山，2022 年被 AMD 收购。Vivado 是主流开发工具。' });
V('Altera',     { short: 'Altera 阿尔特拉', name: 'Altera', region: '美国', founded: 1983, url: 'https://www.altera.com', desc: 'FPGA 第二巨头，2015 年被 Intel 收购，2025 年再次独立运营。Quartus 开发工具与 Cyclone 系列在国内高校普及度极高。' });
V('Lattice',    { short: 'Lattice 莱迪思', name: '莱迪思半导体 Lattice', region: '美国', founded: 1983, url: 'https://www.latticesemi.com', desc: '小型低功耗 FPGA 专家。iCE40 与 ECP5 因开源工具链（Yosys + nextpnr）成为开源 FPGA 社区的宠儿。' });
V('Gowin',      { short: '高云 Gowin', name: '广东高云半导体 Gowin', region: '中国大陆', founded: 2014, url: 'https://www.gowinsemi.com', desc: '国产 FPGA 厂商，GW1N / GW2A 系列通过矽速 Tang Nano 系列以极低价格走进爱好者手中。' });
V('Anlogic',    { short: '安路 Anlogic', name: '上海安路信息科技 Anlogic', region: '中国大陆', founded: 2011, url: 'https://www.anlogic.com', desc: '国产 FPGA 龙头之一，EG4、PH1 等系列覆盖低中端市场。' });
V('Digilent',   { short: 'Digilent', name: 'Digilent（NI 旗下）', region: '美国', founded: 2000, url: 'https://digilent.com', desc: '全球高校 FPGA 教学板第一品牌，Basys、Nexys、Arty、Zybo 系列被无数数字电路课程使用。' });
V('TUL',        { short: 'TUL', name: 'TUL Corporation', region: '中国台湾', url: 'https://www.tulembedded.com', desc: 'AMD/Xilinx 合作伙伴，PYNQ-Z2 是用 Python 玩 FPGA 的热门教学板。' });
V('Terasic',    { short: 'Terasic 友晶', name: '友晶科技 Terasic', region: '中国台湾', founded: 2002, url: 'https://www.terasic.com.tw', desc: 'Altera/Intel 官方合作伙伴，DE 系列（DE0-Nano、DE2-115、DE10-Nano）是高校 FPGA 实验室标配。' });

/* ---------------- 系列说明 ---------------- */
FAM('ST', 'STM32F1', '2007 年发布的初代 STM32，Cortex-M3 内核，72MHz。资料最多、教程最全，是国内学习 32 位单片机的“标准教材”。');
FAM('ST', 'STM32F4', '高性能 Cortex-M4F 系列（带 FPU 和 DSP 指令），84~180MHz，适合电机控制、音频、图形界面。');
FAM('ST', 'STM32H7', 'ST 性能最强的 MCU 系列，Cortex-M7 主频 480~600MHz，部分型号双核（M7 + M4）。');
FAM('ST', 'STM32 低功耗', 'L0 / L4 / U5 等系列，面向电池供电设备，待机电流可低至纳安级。');
FAM('ST', 'STM32 无线', 'WB（蓝牙/Zigbee/Thread）与 WL（LoRa）系列，把射频集成进 STM32。');
FAM('ST', 'STM32 主流 / 入门', 'F0 / G0 / C0 / G4 等主流与入门级系列，强调性价比。');
FAM('ST', 'STM32MP 微处理器', 'ST 的 Linux 级处理器，Cortex-A + Cortex-M 异构，适合工业 HMI。');
FAM('ST', '官方开发板', 'ST 官方的 Nucleo（Arduino 兼容 + 板载 ST-LINK）与 Discovery（带屏幕/传感器的演示板）。');
FAM('Espressif', 'ESP32 系列', 'ESP32 家族：经典 ESP32（双核 Xtensa）、S 系列（高性能 Xtensa）、C 系列（RISC-V 低成本）、H 系列（Thread/Zigbee）、P 系列（高性能无无线）。');
FAM('RPi', '树莓派 主线', '树莓派标准尺寸（信用卡大小）型号，从 2012 年的 1B 到 2023 年的 5。');
FAM('RPi', 'Pico / RP 系列', '树莓派自研 MCU 及开发板。RP2040 双核 M0+ 带独特的 PIO 可编程 IO；RP2350 升级为 M33 / RISC-V 双架构。');
FAM('NVIDIA', 'Jetson', 'NVIDIA 的嵌入式 AI 模组与开发套件，运行 JetPack（Ubuntu + CUDA + TensorRT）。');
FAM('Arduino', '经典 AVR 板', '基于 8 位 AVR 的 Arduino 经典板型，Arduino 世界的起点。');
FAM('Microchip', 'AVR', '原 Atmel AVR 8 位单片机，Arduino 的心脏。');
FAM('Microchip', 'PIC', 'Microchip 自家 PIC 单片机家族。');
FAM('NXP', 'Freescale 历史系列', '摩托罗拉 / 飞思卡尔时代的经典单片机，飞思卡尔智能车竞赛曾是国内高校最火的嵌入式竞赛。');
FAM('NXP', 'i.MX RT 跨界 MCU', '“跨界处理器”：应用处理器级的性能（600MHz~1GHz Cortex-M7）+ MCU 的易用性与实时性。');
