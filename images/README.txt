本地实物图存放说明
==================

1. 目录结构建议：
   - images/boards/      放开发板实物图（供 index.html 使用）
   - images/components/  放电子元器件实物图（供 components.html 使用）
   - images/pcb/         放真实 PCB / 模块参考图（供 pcb.html 使用）

2. 如何在数据里绑定图片？
   在对应的 data/*.js、comp-data/*.js 或 pcb-data/*.js 条目中增加一个 img 字段即可，例如：
   - 开发板：B({ n: 'STM32F103C8T6', ..., img: 'images/boards/stm32f103.jpg' });
   - 元器件：C({ n: '贴片多层陶瓷电容 MLCC...', ..., img: 'images/components/mlcc.jpg' });
   - 电路板：P({ n: 'AMS1117-3.3 线性稳压电路...', ..., img: 'images/pcb/ams1117.jpg' });

3. 图片体积压缩：
   放进来的原图如果太大（比如几 MB 的截图或照片），直接在 MCU 目录下右键用 PowerShell 运行：
     .\compress-images.ps1
   它会自动把 images/ 下所有超过 960px 宽的图片缩小并压缩为高画质小体积 JPG（通常 40~90KB），网页秒开。
