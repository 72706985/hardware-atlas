/* 基础电路与 PCB 设计图谱 · 元数据
 * 新增电路：在 pcb-data/*.js 中调用 P({...})
 *   n 名称  c 分类键(见 PCB_CATS)  sub 子类  tier 阶段(1/2/3)  volt 电压域(见 VOLTS)
 *   chip 核心芯片  art 图形键(见 PCB_ART)  s 一句话规格  formula 核心计算公式(可省略)
 *   d 原理解析  bom 关键物料[]  layout PCB布局黄金法则[]  pit 避坑指南[]
 *   q 立创开源/B站搜索关键词  u 参考文档链接  hot 必学基础
 */
window.PCBS = [];
function P(o) { window.PCBS.push(o); }

window.PCB_CATS = {
  power_reg:  { order: 1, label: '电源转换与稳压电路', color: '#fbbf24', desc: '任何开发板的“心脏”：包括线性稳压（LDO）、开关降压（Buck 压降电路）、开关升压（Boost）与 Type-C 取电。' },
  power_prot: { order: 2, label: '电源保护与电池管理', color: '#ff8a65', desc: '保护板子不被接反烧毁，以及实现锂电池安全充电、USB/电池无缝自动切换的核心电路。' },
  minsys:     { order: 3, label: '经典 MCU 最小系统板', color: '#2ee6a6', desc: '让一颗单片机真正“跑起来”所需的最小外围电路：电源去耦、晶振时钟、复位、启动配置与下载调试口。' },
  comm_dbg:   { order: 4, label: '下载调试与通信接口', color: '#38bdf8', desc: '连接电脑烧录程序（USB 转串口、一键自动下载）与工业现场通信（RS-485/CAN 防护）的经典电路。' },
  drive_io:   { order: 5, label: '负载驱动与基础外围', color: '#ba68c8', desc: '用弱电 MCU 引脚安全驱动电机、继电器、灯带，以及消除按键抖动和上电毛刺的常用外围电路。' },
};

window.PCB_TIERS = {
  1: { order: 1, label: '第 1 阶段 · 画第一块板必会', desc: '用嘉立创 EDA / KiCad 画人生第一块 STM32 或 ESP32 开发板时必须掌握的基础电路。' },
  2: { order: 2, label: '第 2 阶段 · 进阶完整产品', desc: '做便携电池设备、大电流宽压供电、工业通信或可靠驱动时的工程必备电路。' },
  3: { order: 3, label: '第 3 阶段 · 专业与高频优化', desc: '对电源效率、高速差分走线、射频天线净空与 EMC 防护有严格要求的设计。' },
};

window.PCB_VOLTS = {
  logic: { order: 1, label: '3.3V / 5V 逻辑电平', desc: '单片机核心供电与 USB 5V 供电域。' },
  wide:  { order: 2, label: '5V ~ 24V 宽压转换', desc: '适配器、开关电源、工业 24V 或多节锂电池降压供电域。' },
  batt:  { order: 3, label: '3.7V ~ 4.2V 锂电池域', desc: '单节锂电池充放电、升压与电源路径切换。' },
  sig:   { order: 4, label: '信号 / 调试 / 驱动域', desc: '串口、总线通信、IO 驱动与按键复位电路。' },
};
