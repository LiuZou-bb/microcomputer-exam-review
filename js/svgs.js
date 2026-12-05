/**
 * 《微机原理与接口技术（第3版）》全书 15 幅高清内联 SVG 矢量图库
 * 全部使用语义 CSS 变量，自动适配亮色/暗色主题，零外部图片依赖
 */
(function (global) {
  'use strict';

  function defs(id) {
    return '<defs>' +
      '<marker id="arr-' + id + '" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">' +
        '<path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="var(--svg-stroke)"/>' +
      '</marker>' +
      '<marker id="arr-acc-' + id + '" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">' +
        '<path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="var(--svg-accent)"/>' +
      '</marker>' +
      '<marker id="arr-red-' + id + '" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">' +
        '<path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="var(--svg-danger)"/>' +
      '</marker>' +
    '</defs>';
  }

  var SVGS = {};

  /* 1. 补码模运算时钟原理图（4位模16） */
  SVGS['svg-twos-complement-clock'] = (function () {
    var nodes = '';
    var cx = 220, cy = 165, rOuter = 112, rInner = 82;
    for (var i = 0; i < 16; i++) {
      var ang = (-90 + i * 22.5) * Math.PI / 180;
      var ox = (cx + rOuter * Math.cos(ang)).toFixed(1);
      var oy = (cy + rOuter * Math.sin(ang)).toFixed(1);
      var ix = (cx + rInner * Math.cos(ang)).toFixed(1);
      var iy = (cy + rInner * Math.sin(ang)).toFixed(1);
      var signed = i <= 7 ? '+' + i : String(i - 16);
      if (i === 0) signed = '0';
      var col = i <= 7 ? 'var(--svg-primary)' : 'var(--svg-accent)';
      var bin = ('0000' + i.toString(2)).slice(-4);
      nodes += '<circle cx="' + ox + '" cy="' + oy + '" r="14" fill="var(--svg-box)" stroke="' + col + '" stroke-width="1.8"/>' +
        '<text x="' + ox + '" y="' + (parseFloat(oy) + 4) + '" text-anchor="middle" font-size="11" font-weight="700" fill="' + col + '">' + signed + '</text>' +
        '<text x="' + ix + '" y="' + (parseFloat(iy) + 3.5) + '" text-anchor="middle" font-size="9.5" font-family="monospace" fill="var(--svg-subtext)">' + bin + '</text>';
    }
    return '<svg viewBox="0 0 680 320" class="diagram-svg" role="img" aria-label="补码模运算时钟原理图">' +
      defs('c1') +
      '<circle cx="220" cy="165" r="112" fill="none" stroke="var(--svg-muted-stroke)" stroke-dasharray="4 3" stroke-width="1.5"/>' +
      '<line x1="220" y1="36" x2="220" y2="294" stroke="var(--svg-danger)" stroke-dasharray="5 4" stroke-width="1.4"/>' +
      nodes +
      '<text x="220" y="158" text-anchor="middle" font-size="13" font-weight="700" fill="var(--svg-text)">模 2⁴ = 16</text>' +
      '<text x="220" y="176" text-anchor="middle" font-size="11" fill="var(--svg-subtext)">溢出边界: +7 / -8</text>' +
      '<rect x="385" y="42" width="270" height="236" rx="10" fill="var(--svg-box)" stroke="var(--svg-stroke)" stroke-width="1.5"/>' +
      '<text x="405" y="70" font-size="14" font-weight="700" fill="var(--svg-primary)">补码本质：减法变加法</text>' +
      '<text x="405" y="98" font-size="12.5" fill="var(--svg-text)">• 右半圆 (0000~0111)：0 ~ +7</text>' +
      '<text x="405" y="122" font-size="12.5" fill="var(--svg-accent)">• 左半圆 (1000~1111)：-8 ~ -1</text>' +
      '<text x="405" y="150" font-size="12.5" font-weight="700" fill="var(--svg-text)">同余公式：[-x]补 ≡ 2ⁿ - x (mod 2ⁿ)</text>' +
      '<text x="405" y="176" font-size="12" fill="var(--svg-subtext)">例如 4 位机中：-3 ≡ 16 - 3 = 13 (1101B)</text>' +
      '<text x="405" y="198" font-size="12" fill="var(--svg-subtext)">逆时针拨 3 格 = 顺时针拨 13 格</text>' +
      '<rect x="405" y="216" width="230" height="44" rx="6" fill="var(--svg-box-warm)" stroke="var(--svg-accent)"/>' +
      '<text x="415" y="234" font-size="11.5" font-weight="700" fill="var(--svg-accent)">0 的补码唯一：0000B</text>' +
      '<text x="415" y="251" font-size="11.5" fill="var(--svg-text)">1000B 专用于表示 -8（8位为 -128）</text>' +
      '</svg>';
  })();

  /* 2. 8086 CPU 内部功能结构图（BIU 与 EU 并行流水线） */
  SVGS['svg-8086-biu-eu'] =
    '<svg viewBox="0 0 760 360" class="diagram-svg" role="img" aria-label="8086 CPU内部功能结构图">' +
      defs('biu') +
      /* 左侧 EU */
      '<rect x="20" y="20" width="320" height="320" rx="12" fill="var(--svg-box-alt)" stroke="var(--svg-primary)" stroke-width="2"/>' +
      '<text x="180" y="46" text-anchor="middle" font-size="15" font-weight="700" fill="var(--svg-primary)">执行部件 EU（专职译码与运算）</text>' +
      '<rect x="40" y="64" width="130" height="128" rx="6" fill="var(--svg-box)" stroke="var(--svg-stroke)"/>' +
      '<text x="105" y="84" text-anchor="middle" font-size="12.5" font-weight="700" fill="var(--svg-text)">通用寄存器组</text>' +
      '<text x="105" y="106" text-anchor="middle" font-size="11.5" font-family="monospace" fill="var(--svg-text)">AX (AH/AL) · BX</text>' +
      '<text x="105" y="126" text-anchor="middle" font-size="11.5" font-family="monospace" fill="var(--svg-text)">CX (CH/CL) · DX</text>' +
      '<text x="105" y="148" text-anchor="middle" font-size="11.5" font-family="monospace" fill="var(--svg-subtext)">SP · BP · SI · DI</text>' +
      '<text x="105" y="172" text-anchor="middle" font-size="10.5" fill="var(--svg-accent)">8 个 16 位寄存器</text>' +
      '<rect x="190" y="64" width="130" height="62" rx="6" fill="var(--svg-box)" stroke="var(--svg-stroke)"/>' +
      '<text x="255" y="88" text-anchor="middle" font-size="12.5" font-weight="700" fill="var(--svg-text)">EU 控制系统</text>' +
      '<text x="255" y="108" text-anchor="middle" font-size="11" fill="var(--svg-subtext)">指令译码与微操作</text>' +
      '<rect x="190" y="140" width="130" height="52" rx="6" fill="var(--svg-box-warm)" stroke="var(--svg-accent)"/>' +
      '<text x="255" y="162" text-anchor="middle" font-size="12.5" font-weight="700" fill="var(--svg-accent)">FLAGS (PSW)</text>' +
      '<text x="255" y="180" text-anchor="middle" font-size="10.5" fill="var(--svg-subtext)">6 状态 + 3 控制位</text>' +
      '<rect x="40" y="218" width="280" height="64" rx="8" fill="var(--svg-box)" stroke="var(--svg-primary)" stroke-width="1.8"/>' +
      '<text x="180" y="244" text-anchor="middle" font-size="14" font-weight="700" fill="var(--svg-primary)">16 位算术逻辑单元 ALU</text>' +
      '<text x="180" y="266" text-anchor="middle" font-size="11.5" fill="var(--svg-subtext)">配 16 位暂存器 · 完成加减/逻辑/移位</text>' +
      '<text x="180" y="316" text-anchor="middle" font-size="11.5" fill="var(--svg-danger)">EU 不直接连外部总线，访存须委托 BIU</text>' +
      /* 右侧 BIU */
      '<rect x="410" y="20" width="330" height="320" rx="12" fill="var(--svg-box-warm)" stroke="var(--svg-accent)" stroke-width="2"/>' +
      '<text x="575" y="46" text-anchor="middle" font-size="15" font-weight="700" fill="var(--svg-accent)">总线接口部件 BIU（专职取指与访存）</text>' +
      '<rect x="430" y="64" width="135" height="96" rx="6" fill="var(--svg-box)" stroke="var(--svg-stroke)"/>' +
      '<text x="497" y="84" text-anchor="middle" font-size="12.5" font-weight="700" fill="var(--svg-text)">段寄存器与 IP</text>' +
      '<text x="497" y="106" text-anchor="middle" font-size="11.5" font-family="monospace" fill="var(--svg-primary)">CS · DS · SS · ES</text>' +
      '<text x="497" y="128" text-anchor="middle" font-size="11.5" font-family="monospace" fill="var(--svg-danger)">IP (指令指针)</text>' +
      '<text x="497" y="148" text-anchor="middle" font-size="10.5" fill="var(--svg-subtext)">提供 16 位段基址</text>' +
      '<rect x="580" y="64" width="142" height="96" rx="6" fill="var(--svg-box)" stroke="var(--svg-accent)" stroke-width="1.6"/>' +
      '<text x="651" y="90" text-anchor="middle" font-size="12.5" font-weight="700" fill="var(--svg-accent)">20 位地址加法器</text>' +
      '<text x="651" y="114" text-anchor="middle" font-size="11" font-family="monospace" fill="var(--svg-text)">PA = 段×16 + 偏移</text>' +
      '<text x="651" y="138" text-anchor="middle" font-size="10.5" fill="var(--svg-subtext)">寻址 1MB 空间</text>' +
      '<rect x="430" y="178" width="292" height="58" rx="6" fill="var(--svg-box)" stroke="var(--svg-primary)" stroke-width="1.8"/>' +
      '<text x="576" y="198" text-anchor="middle" font-size="12.5" font-weight="700" fill="var(--svg-primary)">6 字节指令队列缓冲器（FIFO）</text>' +
      '<text x="576" y="220" text-anchor="middle" font-size="11" font-family="monospace" fill="var(--svg-subtext)">[ B1 | B2 | B3 | B4 | B5 | B6 ] 空≥2字节自动预取</text>' +
      '<rect x="430" y="252" width="292" height="44" rx="6" fill="var(--svg-box)" stroke="var(--svg-stroke)"/>' +
      '<text x="576" y="279" text-anchor="middle" font-size="12.5" font-weight="700" fill="var(--svg-text)">总线控制电路 ↔ 外部 20位AB / 16位DB / CB</text>' +
      '<text x="576" y="320" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--svg-success)">取指与执行重叠并行 → 极大提高总线利用率</text>' +
      /* 中间双向连线 */
      '<line x1="430" y1="205" x2="326" y2="96" stroke="var(--svg-primary)" stroke-width="2.4" marker-end="url(#arr-biu)"/>' +
      '<text x="375" y="128" text-anchor="middle" font-size="11" font-weight="700" fill="var(--svg-primary)">送指令</text>' +
      '<line x1="340" y1="250" x2="410" y2="250" stroke="var(--svg-accent)" stroke-width="2.4" marker-start="url(#arr-acc-biu)" marker-end="url(#arr-acc-biu)"/>' +
      '<text x="375" y="242" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--svg-accent)">数据/偏移</text>' +
    '</svg>';

  /* 3. 8086 通用数据寄存器 16 位拆高低 8 位示意图 */
  SVGS['svg-reg-split'] = (function () {
    var regs = [
      { n: 'AX', h: 'AH', l: 'AL', desc: '累加器：I/O（IN/OUT）、乘除法、十进制调整默认使用' },
      { n: 'BX', h: 'BH', l: 'BL', desc: '基址寄存器：唯一可作存储器间接/基址寻址的数据寄存器' },
      { n: 'CX', h: 'CH', l: 'CL', desc: '计数器：LOOP/串操作次数（CX）、移位次数>1（CL）' },
      { n: 'DX', h: 'DH', l: 'DL', desc: '数据寄存器：间址 I/O 端口号（>255）、32位乘除高16位' }
    ];
    var rows = '';
    for (var i = 0; i < regs.length; i++) {
      var y = 52 + i * 54;
      var r = regs[i];
      rows += '<text x="36" y="' + (y + 24) + '" font-size="14" font-weight="700" font-family="monospace" fill="var(--svg-primary)">' + r.n + '</text>' +
        '<rect x="78" y="' + y + '" width="128" height="36" rx="5" fill="var(--svg-box-alt)" stroke="var(--svg-primary)" stroke-width="1.6"/>' +
        '<text x="142" y="' + (y + 23) + '" text-anchor="middle" font-size="13" font-weight="700" font-family="monospace" fill="var(--svg-text)">' + r.h + ' (高8位)</text>' +
        '<rect x="206" y="' + y + '" width="128" height="36" rx="5" fill="var(--svg-box-warm)" stroke="var(--svg-accent)" stroke-width="1.6"/>' +
        '<text x="270" y="' + (y + 23) + '" text-anchor="middle" font-size="13" font-weight="700" font-family="monospace" fill="var(--svg-text)">' + r.l + ' (低8位)</text>' +
        '<text x="352" y="' + (y + 23) + '" font-size="12.5" fill="var(--svg-text)">' + r.desc + '</text>';
    }
    return '<svg viewBox="0 0 740 278" class="diagram-svg" role="img" aria-label="8086通用数据寄存器高低8位拆分示意图">' +
      '<text x="142" y="32" text-anchor="middle" font-size="12" font-family="monospace" fill="var(--svg-subtext)">bit 15 ~ bit 8</text>' +
      '<text x="270" y="32" text-anchor="middle" font-size="12" font-family="monospace" fill="var(--svg-subtext)">bit 7 ~ bit 0</text>' +
      '<text x="352" y="32" font-size="12" font-weight="700" fill="var(--svg-subtext)">专用隐含/默认功能</text>' +
      rows +
    '</svg>';
  })();

  /* 4. PSW 16 位标志寄存器位图（教材图 2.5） */
  SVGS['svg-flags-16'] = (function () {
    var bits = [
      { b: 15, n: '-', t: 'u' }, { b: 14, n: '-', t: 'u' }, { b: 13, n: '-', t: 'u' }, { b: 12, n: '-', t: 'u' },
      { b: 11, n: 'OF', t: 's' }, { b: 10, n: 'DF', t: 'c' }, { b: 9, n: 'IF', t: 'c' }, { b: 8, n: 'TF', t: 'c' },
      { b: 7, n: 'SF', t: 's' }, { b: 6, n: 'ZF', t: 's' }, { b: 5, n: '-', t: 'u' }, { b: 4, n: 'AF', t: 's' },
      { b: 3, n: '-', t: 'u' }, { b: 2, n: 'PF', t: 's' }, { b: 1, n: '-', t: 'u' }, { b: 0, n: 'CF', t: 's' }
    ];
    var cells = '';
    for (var i = 0; i < 16; i++) {
      var x = 20 + i * 45;
      var item = bits[i];
      var fill = item.t === 's' ? 'var(--svg-box-alt)' : (item.t === 'c' ? 'var(--svg-box-warm)' : 'var(--svg-bg)');
      var stroke = item.t === 's' ? 'var(--svg-primary)' : (item.t === 'c' ? 'var(--svg-accent)' : 'var(--svg-muted-stroke)');
      var txtCol = item.t === 's' ? 'var(--svg-primary)' : (item.t === 'c' ? 'var(--svg-accent)' : 'var(--svg-subtext)');
      cells += '<text x="' + (x + 22) + '" y="36" text-anchor="middle" font-size="10.5" font-family="monospace" fill="var(--svg-subtext)">D' + item.b + '</text>' +
        '<rect x="' + x + '" y="46" width="43" height="44" rx="4" fill="' + fill + '" stroke="' + stroke + '" stroke-width="1.6"/>' +
        '<text x="' + (x + 21.5) + '" y="73" text-anchor="middle" font-size="13" font-weight="700" font-family="monospace" fill="' + txtCol + '">' + item.n + '</text>';
    }
    return '<svg viewBox="0 0 760 198" class="diagram-svg" role="img" aria-label="8086标志寄存器16位位图">' +
      cells +
      '<rect x="20" y="110" width="350" height="72" rx="8" fill="var(--svg-box-alt)" stroke="var(--svg-primary)"/>' +
      '<text x="34" y="132" font-size="12.5" font-weight="700" fill="var(--svg-primary)">6 个状态标志（由 ALU 运算结果自动置位/复位）</text>' +
      '<text x="34" y="152" font-size="11.5" fill="var(--svg-text)">OF(溢出·带符号) · SF(符号) · ZF(零标志)</text>' +
      '<text x="34" y="170" font-size="11.5" fill="var(--svg-text)">AF(辅助进位·BCD) · PF(低8位偶校验) · CF(进/借位·无符号)</text>' +
      '<rect x="390" y="110" width="350" height="72" rx="8" fill="var(--svg-box-warm)" stroke="var(--svg-accent)"/>' +
      '<text x="404" y="132" font-size="12.5" font-weight="700" fill="var(--svg-accent)">3 个控制标志（由程序指令主动控制 CPU 行为）</text>' +
      '<text x="404" y="152" font-size="11.5" fill="var(--svg-text)">DF(方向：CLD=0增 / STD=1减)</text>' +
      '<text x="404" y="170" font-size="11.5" fill="var(--svg-text)">IF(中断允许：CLI=0关 / STI=1开) · TF(单步陷阱)</text>' +
    '</svg>';
  })();

  /* 5. 20 位物理地址左移 4 位叠加形成示意图 */
  SVGS['svg-pa-calc'] =
    '<svg viewBox="0 0 740 250" class="diagram-svg" role="img" aria-label="20位物理地址形成示意图">' +
      defs('pa') +
      '<text x="30" y="54" font-size="13" font-weight="700" fill="var(--svg-primary)">16 位段地址左移 4 位</text>' +
      '<text x="30" y="72" font-size="11.5" fill="var(--svg-subtext)">（十六进制末尾补 0H）</text>' +
      '<rect x="210" y="34" width="240" height="38" rx="4" fill="var(--svg-box-alt)" stroke="var(--svg-primary)" stroke-width="1.8"/>' +
      '<text x="330" y="58" text-anchor="middle" font-size="15" font-weight="700" font-family="monospace" fill="var(--svg-primary)">5   4   2   1</text>' +
      '<rect x="450" y="34" width="60" height="38" rx="4" fill="var(--svg-box-warm)" stroke="var(--svg-accent)" stroke-dasharray="4 2" stroke-width="1.8"/>' +
      '<text x="480" y="58" text-anchor="middle" font-size="15" font-weight="700" font-family="monospace" fill="var(--svg-accent)">0 H</text>' +
      '<text x="180" y="114" font-size="22" font-weight="800" fill="var(--svg-accent)">+</text>' +
      '<text x="30" y="112" font-size="13" font-weight="700" fill="var(--svg-text)">16 位偏移地址 (EA/IP)</text>' +
      '<rect x="270" y="90" width="240" height="38" rx="4" fill="var(--svg-box)" stroke="var(--svg-stroke)" stroke-width="1.8"/>' +
      '<text x="390" y="114" text-anchor="middle" font-size="15" font-weight="700" font-family="monospace" fill="var(--svg-text)">2   5   6   A H</text>' +
      '<line x1="195" y1="146" x2="525" y2="146" stroke="var(--svg-stroke)" stroke-width="2.2"/>' +
      '<text x="30" y="186" font-size="13.5" font-weight="700" fill="var(--svg-success)">20 位物理地址 (PA)</text>' +
      '<rect x="210" y="162" width="300" height="42" rx="6" fill="var(--svg-box-warm)" stroke="var(--svg-success)" stroke-width="2.2"/>' +
      '<text x="360" y="189" text-anchor="middle" font-size="17" font-weight="800" font-family="monospace" fill="var(--svg-success)">5   6   7   7   A H</text>' +
      '<rect x="545" y="42" width="175" height="160" rx="8" fill="var(--svg-box)" stroke="var(--svg-muted-stroke)"/>' +
      '<text x="560" y="70" font-size="12.5" font-weight="700" fill="var(--svg-primary)">核心换算口诀</text>' +
      '<text x="560" y="96" font-size="11.5" fill="var(--svg-text)">PA = 段基址×16 + 偏移</text>' +
      '<text x="560" y="120" font-size="11.5" fill="var(--svg-text)">• 每段最大：64 KB</text>' +
      '<text x="560" y="142" font-size="11.5" fill="var(--svg-text)">• 段起始须被 16 整除</text>' +
      '<text x="560" y="164" font-size="11.5" fill="var(--svg-danger)">• 同一物理地址可有</text>' +
      '<text x="560" y="184" font-size="11.5" fill="var(--svg-danger)">  多种逻辑地址表示！</text>' +
    '</svg>';

  /* 6. 小端序内存存储布局图（教材图 3.1） */
  SVGS['svg-little-endian'] =
    '<svg viewBox="0 0 720 265" class="diagram-svg" role="img" aria-label="小端序内存存储布局图">' +
      defs('le') +
      '<text x="36" y="34" font-size="14" font-weight="700" fill="var(--svg-primary)">双字数据定义：VAR3 DD 12345678H</text>' +
      /* 左侧 32位逻辑数据拆解 */
      '<rect x="36" y="70" width="66" height="44" fill="var(--svg-box-alt)" stroke="var(--svg-primary)" stroke-width="1.6"/>' +
      '<text x="69" y="97" text-anchor="middle" font-size="14" font-weight="700" font-family="monospace" fill="var(--svg-primary)">12H</text>' +
      '<text x="69" y="130" text-anchor="middle" font-size="11" fill="var(--svg-subtext)">最高字节</text>' +
      '<rect x="102" y="70" width="66" height="44" fill="var(--svg-box-alt)" stroke="var(--svg-primary)" stroke-width="1.6"/>' +
      '<text x="135" y="97" text-anchor="middle" font-size="14" font-weight="700" font-family="monospace" fill="var(--svg-primary)">34H</text>' +
      '<rect x="168" y="70" width="66" height="44" fill="var(--svg-box-warm)" stroke="var(--svg-accent)" stroke-width="1.6"/>' +
      '<text x="201" y="97" text-anchor="middle" font-size="14" font-weight="700" font-family="monospace" fill="var(--svg-accent)">56H</text>' +
      '<rect x="234" y="70" width="66" height="44" fill="var(--svg-box-warm)" stroke="var(--svg-accent)" stroke-width="2"/>' +
      '<text x="267" y="97" text-anchor="middle" font-size="14" font-weight="700" font-family="monospace" fill="var(--svg-accent)">78H</text>' +
      '<text x="267" y="130" text-anchor="middle" font-size="11" font-weight="700" fill="var(--svg-accent)">最低字节</text>' +
      '<rect x="36" y="160" width="264" height="72" rx="8" fill="var(--svg-box)" stroke="var(--svg-accent)"/>' +
      '<text x="50" y="186" font-size="13" font-weight="700" fill="var(--svg-accent)">小端序铁律（8086）</text>' +
      '<text x="50" y="208" font-size="12" fill="var(--svg-text)">低字节 → 存入低地址单元</text>' +
      '<text x="50" y="224" font-size="12" fill="var(--svg-text)">高字节 → 存入高地址单元</text>' +
      /* 右侧内存字节单元 */
      '<text x="415" y="34" font-size="12.5" font-weight="700" fill="var(--svg-subtext)">偏移地址</text>' +
      '<text x="545" y="34" text-anchor="middle" font-size="12.5" font-weight="700" fill="var(--svg-subtext)">内存单元 (1 Byte)</text>' +
      '<rect x="480" y="48" width="130" height="42" fill="var(--svg-box-warm)" stroke="var(--svg-accent)" stroke-width="2"/>' +
      '<text x="466" y="74" text-anchor="end" font-size="12" font-family="monospace" fill="var(--svg-accent)">BASE+0 (低)</text>' +
      '<text x="545" y="75" text-anchor="middle" font-size="15" font-weight="700" font-family="monospace" fill="var(--svg-accent)">78H</text>' +
      '<rect x="480" y="90" width="130" height="42" fill="var(--svg-box-warm)" stroke="var(--svg-accent)"/>' +
      '<text x="466" y="116" text-anchor="end" font-size="12" font-family="monospace" fill="var(--svg-subtext)">BASE+1</text>' +
      '<text x="545" y="117" text-anchor="middle" font-size="15" font-weight="700" font-family="monospace" fill="var(--svg-accent)">56H</text>' +
      '<rect x="480" y="132" width="130" height="42" fill="var(--svg-box-alt)" stroke="var(--svg-primary)"/>' +
      '<text x="466" y="158" text-anchor="end" font-size="12" font-family="monospace" fill="var(--svg-subtext)">BASE+2</text>' +
      '<text x="545" y="159" text-anchor="middle" font-size="15" font-weight="700" font-family="monospace" fill="var(--svg-primary)">34H</text>' +
      '<rect x="480" y="174" width="130" height="42" fill="var(--svg-box-alt)" stroke="var(--svg-primary)" stroke-width="1.8"/>' +
      '<text x="466" y="200" text-anchor="end" font-size="12" font-family="monospace" fill="var(--svg-primary)">BASE+3 (高)</text>' +
      '<text x="545" y="201" text-anchor="middle" font-size="15" font-weight="700" font-family="monospace" fill="var(--svg-primary)">12H</text>' +
      /* 地址递增箭头 */
      '<line x1="650" y1="54" x2="650" y2="212" stroke="var(--svg-stroke)" stroke-width="2" marker-end="url(#arr-le)"/>' +
      '<text x="662" y="136" font-size="12" fill="var(--svg-subtext)">高地址</text>' +
      /* 映射弧线 */
      '<path d="M 300 92 C 350 92, 355 68, 412 68" fill="none" stroke="var(--svg-accent)" stroke-width="1.8" stroke-dasharray="4 2" marker-end="url(#arr-acc-le)"/>' +
      '<text x="545" y="242" text-anchor="middle" font-size="11.5" fill="var(--svg-subtext)">低字 5678H 存 BASE+0~1 · 高字 1234H 存 BASE+2~3</text>' +
    '</svg>';

  /* 7. 堆栈高→低地址生长与【例 4.4】SP 变化过程图 */
  SVGS['svg-stack-push-pop'] =
    '<svg viewBox="0 0 760 285" class="diagram-svg" role="img" aria-label="堆栈高向低地址生长与SP变化过程图">' +
      defs('stk') +
      '<text x="380" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="var(--svg-primary)">8086 堆栈：由高地址向低地址生长（PUSH 先 SP-2 再存入；POP 先弹出再 SP+2）</text>' +
      /* 状态1 */
      '<text x="120" y="54" text-anchor="middle" font-size="12.5" font-weight="700" fill="var(--svg-text)">① 初始状态</text>' +
      '<rect x="70" y="66" width="110" height="34" fill="var(--svg-bg)" stroke="var(--svg-muted-stroke)"/>' +
      '<text x="62" y="88" text-anchor="end" font-size="11" font-family="monospace" fill="var(--svg-subtext)">009CH</text>' +
      '<rect x="70" y="100" width="110" height="34" fill="var(--svg-bg)" stroke="var(--svg-muted-stroke)"/>' +
      '<text x="62" y="122" text-anchor="end" font-size="11" font-family="monospace" fill="var(--svg-subtext)">009DH</text>' +
      '<rect x="70" y="134" width="110" height="34" fill="var(--svg-bg)" stroke="var(--svg-muted-stroke)"/>' +
      '<text x="62" y="156" text-anchor="end" font-size="11" font-family="monospace" fill="var(--svg-subtext)">009EH</text>' +
      '<rect x="70" y="168" width="110" height="34" fill="var(--svg-bg)" stroke="var(--svg-muted-stroke)"/>' +
      '<text x="62" y="190" text-anchor="end" font-size="11" font-family="monospace" fill="var(--svg-subtext)">009FH</text>' +
      '<rect x="70" y="202" width="110" height="34" fill="var(--svg-box-alt)" stroke="var(--svg-primary)" stroke-width="1.8"/>' +
      '<text x="62" y="224" text-anchor="end" font-size="11" font-weight="700" font-family="monospace" fill="var(--svg-primary)">00A0H</text>' +
      '<text x="125" y="224" text-anchor="middle" font-size="11.5" fill="var(--svg-primary)">栈底 (空)</text>' +
      '<line x1="214" y1="219" x2="184" y2="219" stroke="var(--svg-danger)" stroke-width="2" marker-end="url(#arr-red-stk)"/>' +
      '<text x="218" y="223" font-size="11.5" font-weight="700" fill="var(--svg-danger)">SP=00A0H</text>' +
      /* 状态2 */
      '<text x="380" y="54" text-anchor="middle" font-size="12.5" font-weight="700" fill="var(--svg-accent)">② PUSH AX（AX=1234H）</text>' +
      '<rect x="325" y="66" width="110" height="34" fill="var(--svg-bg)" stroke="var(--svg-muted-stroke)"/>' +
      '<rect x="325" y="100" width="110" height="34" fill="var(--svg-bg)" stroke="var(--svg-muted-stroke)"/>' +
      '<rect x="325" y="134" width="110" height="34" fill="var(--svg-box-warm)" stroke="var(--svg-accent)" stroke-width="1.8"/>' +
      '<text x="380" y="156" text-anchor="middle" font-size="13" font-weight="700" font-family="monospace" fill="var(--svg-accent)">AL=34H (低)</text>' +
      '<rect x="325" y="168" width="110" height="34" fill="var(--svg-box-warm)" stroke="var(--svg-accent)" stroke-width="1.8"/>' +
      '<text x="380" y="190" text-anchor="middle" font-size="13" font-weight="700" font-family="monospace" fill="var(--svg-accent)">AH=12H (高)</text>' +
      '<rect x="325" y="202" width="110" height="34" fill="var(--svg-box-alt)" stroke="var(--svg-muted-stroke)"/>' +
      '<line x1="468" y1="151" x2="438" y2="151" stroke="var(--svg-danger)" stroke-width="2" marker-end="url(#arr-red-stk)"/>' +
      '<text x="472" y="155" font-size="11.5" font-weight="700" fill="var(--svg-danger)">SP=009EH</text>' +
      /* 状态3 */
      '<text x="630" y="54" text-anchor="middle" font-size="12.5" font-weight="700" fill="var(--svg-success)">③ PUSH VAR1（5678H）</text>' +
      '<rect x="575" y="66" width="110" height="34" fill="var(--svg-box-alt)" stroke="var(--svg-success)" stroke-width="1.8"/>' +
      '<text x="630" y="88" text-anchor="middle" font-size="13" font-weight="700" font-family="monospace" fill="var(--svg-success)">78H (低)</text>' +
      '<rect x="575" y="100" width="110" height="34" fill="var(--svg-box-alt)" stroke="var(--svg-success)" stroke-width="1.8"/>' +
      '<text x="630" y="122" text-anchor="middle" font-size="13" font-weight="700" font-family="monospace" fill="var(--svg-success)">56H (高)</text>' +
      '<rect x="575" y="134" width="110" height="34" fill="var(--svg-box-warm)" stroke="var(--svg-accent)"/>' +
      '<text x="630" y="156" text-anchor="middle" font-size="12" font-family="monospace" fill="var(--svg-subtext)">34H</text>' +
      '<rect x="575" y="168" width="110" height="34" fill="var(--svg-box-warm)" stroke="var(--svg-accent)"/>' +
      '<text x="630" y="190" text-anchor="middle" font-size="12" font-family="monospace" fill="var(--svg-subtext)">12H</text>' +
      '<rect x="575" y="202" width="110" height="34" fill="var(--svg-box-alt)" stroke="var(--svg-muted-stroke)"/>' +
      '<text x="692" y="88" font-size="11.5" font-weight="700" fill="var(--svg-danger)">← SP=009CH</text>' +
      '<text x="380" y="266" text-anchor="middle" font-size="12" font-weight="700" fill="var(--svg-danger)">十六进制避坑：00A0H - 2 = 009EH（绝非 0098H！）；009EH - 2 = 009CH</text>' +
    '</svg>';

  /* 8. 教材第3版 P169 图 5.16：8086 最小方式系统三总线结构（严格还原 8284A×1 + 74LS373×3 + 74LS245×2） */
  SVGS['svg-fig5-16-bus'] = (function () {
    var ctrlPins = [
      { y: 142, name: 'TEST̄', dir: 'in' },
      { y: 162, name: 'HOLD', dir: 'in' },
      { y: 182, name: 'HLDA', dir: 'out' },
      { y: 202, name: 'NMI', dir: 'in' },
      { y: 222, name: 'INTR', dir: 'in' },
      { y: 242, name: 'INTĀ', dir: 'out' },
      { y: 262, name: 'M/IŌ', dir: 'out' },
      { y: 282, name: 'WR̄', dir: 'out' },
      { y: 302, name: 'RD̄', dir: 'out' }
    ];
    var ctrlLines = '';
    for (var i = 0; i < ctrlPins.length; i++) {
      var p = ctrlPins[i];
      ctrlLines += '<text x="218" y="' + (p.y + 4) + '" text-anchor="end" font-size="11" font-family="monospace" fill="var(--svg-text)">' + p.name + '</text>';
      if (p.dir === 'in') {
        ctrlLines += '<line x1="468" y1="' + p.y + '" x2="232" y2="' + p.y + '" stroke="var(--svg-stroke)" stroke-width="1.35" marker-end="url(#arr-f516)"/>';
      } else {
        ctrlLines += '<line x1="226" y1="' + p.y + '" x2="462" y2="' + p.y + '" stroke="var(--svg-stroke)" stroke-width="1.35" marker-end="url(#arr-f516)"/>';
      }
    }
    return '<svg viewBox="0 0 780 555" class="diagram-svg" role="img" aria-label="图5.16 8086最小方式系统总线结构">' +
      defs('f516') +
      '<text x="390" y="22" text-anchor="middle" font-size="14" font-weight="700" fill="var(--svg-primary)">【教材图 5.16】8086 最小方式系统三总线形成（8284A×1 + 74LS373×3 + 74LS245×2）</text>' +
      /* 顶部晶振 + 8284A */
      '<line x1="156" y1="36" x2="156" y2="52" stroke="var(--svg-stroke)" stroke-width="1.5"/>' +
      '<line x1="184" y1="36" x2="184" y2="52" stroke="var(--svg-stroke)" stroke-width="1.5"/>' +
      '<rect x="165" y="34" width="10" height="16" fill="var(--svg-box)" stroke="var(--svg-stroke)" stroke-width="1.4"/>' +
      '<line x1="162" y1="36" x2="162" y2="48" stroke="var(--svg-stroke)" stroke-width="1.4"/>' +
      '<line x1="178" y1="36" x2="178" y2="48" stroke="var(--svg-stroke)" stroke-width="1.4"/>' +
      '<rect x="128" y="52" width="84" height="40" rx="5" fill="var(--svg-box-warm)" stroke="var(--svg-accent)" stroke-width="1.8"/>' +
      '<text x="170" y="69" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--svg-accent)">时钟 8284A</text>' +
      '<text x="170" y="84" text-anchor="middle" font-size="10.5" fill="var(--svg-subtext)">（1 片）</text>' +
      /* READY 从 8284A 左侧进 8086，及从控制总线回 8284A */
      '<polyline points="128,72 44,72 44,148 64,148" fill="none" stroke="var(--svg-accent)" stroke-width="1.5" marker-end="url(#arr-acc-f516)"/>' +
      '<polyline points="469,107 469,66 218,66" fill="none" stroke="var(--svg-stroke)" stroke-width="1.35" marker-end="url(#arr-f516)"/>' +
      '<text x="352" y="61" text-anchor="middle" font-size="11" font-family="monospace" fill="var(--svg-text)">READY</text>' +
      /* CLK 与 RESET 输出至 8086 */
      '<line x1="196" y1="92" x2="196" y2="112" stroke="var(--svg-accent)" stroke-width="1.6" marker-end="url(#arr-acc-f516)"/>' +
      '<polyline points="212,82 254,82 254,122 232,122" fill="none" stroke="var(--svg-accent)" stroke-width="1.4" marker-end="url(#arr-acc-f516)"/>' +
      '<line x1="254" y1="122" x2="462" y2="122" stroke="var(--svg-accent)" stroke-width="1.4" marker-end="url(#arr-acc-f516)"/>' +
      '<circle cx="254" cy="122" r="2.8" fill="var(--svg-accent)"/>' +
      '<text x="218" y="126" text-anchor="end" font-size="11" font-family="monospace" fill="var(--svg-text)">RESET</text>' +
      /* +5V 接 MN/MX̄ */
      '<circle cx="102" cy="94" r="3.5" fill="var(--svg-danger)"/>' +
      '<text x="110" y="98" font-size="11.5" font-weight="700" fill="var(--svg-danger)">+5V</text>' +
      '<line x1="102" y1="98" x2="102" y2="112" stroke="var(--svg-danger)" stroke-width="1.6" marker-end="url(#arr-red-f516)"/>' +
      /* 8086 CPU 主体 */
      '<rect x="68" y="116" width="158" height="404" rx="6" fill="var(--svg-box-alt)" stroke="var(--svg-primary)" stroke-width="2.2"/>' +
      '<text x="102" y="133" text-anchor="middle" font-size="11" font-weight="700" font-family="monospace" fill="var(--svg-danger)">MN/MX̄</text>' +
      '<text x="169" y="142" text-anchor="middle" font-size="11" font-family="monospace" fill="var(--svg-text)">CLK</text>' +
      '<text x="76" y="152" font-size="10.5" font-family="monospace" fill="var(--svg-text)">READY</text>' +
      '<text x="134" y="328" text-anchor="middle" font-size="15" font-weight="800" fill="var(--svg-primary)">8086</text>' +
      '<text x="134" y="348" text-anchor="middle" font-size="13" font-weight="700" fill="var(--svg-primary)">CPU</text>' +
      '<text x="134" y="366" text-anchor="middle" font-size="10.5" fill="var(--svg-subtext)">（最小模式）</text>' +
      ctrlLines +
      /* 8086 地址/数据复用引脚标签 */
      '<text x="218" y="336" text-anchor="end" font-size="11" font-weight="700" font-family="monospace" fill="var(--svg-accent)">ALE</text>' +
      '<text x="218" y="356" text-anchor="end" font-size="11" font-family="monospace" fill="var(--svg-text)">BHĒ</text>' +
      '<text x="218" y="378" text-anchor="end" font-size="11" font-family="monospace" fill="var(--svg-text)">A19~A16</text>' +
      '<text x="218" y="404" text-anchor="end" font-size="11" font-weight="700" font-family="monospace" fill="var(--svg-primary)">AD15~AD0</text>' +
      '<text x="218" y="484" text-anchor="end" font-size="11" font-weight="700" font-family="monospace" fill="var(--svg-accent)">DT/R̄</text>' +
      '<text x="218" y="506" text-anchor="end" font-size="11" font-weight="700" font-family="monospace" fill="var(--svg-accent)">DEN̄</text>' +
      /* 3 片 74LS373 叠层锁存器 */
      '<rect x="306" y="316" width="100" height="88" rx="4" fill="var(--svg-bg)" stroke="var(--svg-muted-stroke)"/>' +
      '<rect x="300" y="321" width="100" height="88" rx="4" fill="var(--svg-bg)" stroke="var(--svg-muted-stroke)"/>' +
      '<rect x="294" y="326" width="100" height="88" rx="4" fill="var(--svg-box)" stroke="var(--svg-primary)" stroke-width="2"/>' +
      '<text x="304" y="340" font-size="10.5" font-weight="700" font-family="monospace" fill="var(--svg-accent)">G</text>' +
      '<text x="344" y="364" text-anchor="middle" font-size="12" font-weight="700" fill="var(--svg-primary)">锁存器</text>' +
      '<text x="344" y="382" text-anchor="middle" font-size="12.5" font-weight="800" font-family="monospace" fill="var(--svg-danger)">74LS373 ×3</text>' +
      '<text x="344" y="406" text-anchor="middle" font-size="10.5" font-family="monospace" fill="var(--svg-text)">OĒ</text>' +
      /* 74LS373 OĒ 接地 */
      '<line x1="344" y1="414" x2="344" y2="428" stroke="var(--svg-stroke)" stroke-width="1.6"/>' +
      '<line x1="328" y1="428" x2="360" y2="428" stroke="var(--svg-stroke)" stroke-width="2"/>' +
      '<line x1="334" y1="433" x2="354" y2="433" stroke="var(--svg-stroke)" stroke-width="1.5"/>' +
      '<text x="366" y="432" font-size="10" font-family="monospace" fill="var(--svg-subtext)">GND</text>' +
      /* ALE, BHĒ, A19~A16, AD15~AD0 连线到 74LS373 & 74LS245 */
      '<line x1="226" y1="333" x2="288" y2="333" stroke="var(--svg-accent)" stroke-width="1.8" marker-end="url(#arr-acc-f516)"/>' +
      '<line x1="226" y1="353" x2="288" y2="353" stroke="var(--svg-stroke)" stroke-width="1.5" marker-end="url(#arr-f516)"/>' +
      '<line x1="226" y1="375" x2="288" y2="375" stroke="var(--svg-primary)" stroke-width="3.2" marker-end="url(#arr-f516)"/>' +
      '<polyline points="231,400 256,400 256,462 288,462" fill="none" stroke="var(--svg-primary)" stroke-width="3.2" marker-start="url(#arr-f516)" marker-end="url(#arr-f516)"/>' +
      '<line x1="256" y1="400" x2="288" y2="400" stroke="var(--svg-primary)" stroke-width="3.2" marker-end="url(#arr-f516)"/>' +
      '<circle cx="256" cy="400" r="3.5" fill="var(--svg-primary)"/>' +
      /* 2 片 74LS245 叠层收发器 */
      '<rect x="300" y="442" width="100" height="76" rx="4" fill="var(--svg-bg)" stroke="var(--svg-muted-stroke)"/>' +
      '<rect x="294" y="447" width="100" height="76" rx="4" fill="var(--svg-box)" stroke="var(--svg-accent)" stroke-width="2"/>' +
      '<text x="349" y="466" text-anchor="middle" font-size="12" font-weight="700" fill="var(--svg-accent)">收发器</text>' +
      '<text x="354" y="488" text-anchor="middle" font-size="11" font-weight="800" font-family="monospace" fill="var(--svg-danger)">74LS245 ×2</text>' +
      '<text x="300" y="484" font-size="9" font-family="monospace" fill="var(--svg-text)">DIR</text>' +
      '<text x="302" y="506" font-size="10" font-family="monospace" fill="var(--svg-text)">OĒ</text>' +
      '<line x1="226" y1="481" x2="288" y2="481" stroke="var(--svg-accent)" stroke-width="1.8" marker-end="url(#arr-acc-f516)"/>' +
      '<line x1="226" y1="503" x2="288" y2="503" stroke="var(--svg-accent)" stroke-width="1.8" marker-end="url(#arr-acc-f516)"/>' +
      /* BHĒ 锁存后并入控制总线；括线仅用于汇总这些独立信号 */
      '<line x1="406" y1="334" x2="462" y2="334" stroke="var(--svg-stroke)" stroke-width="1.4" marker-end="url(#arr-f516)"/>' +
      '<text x="424" y="328" font-size="11" font-family="monospace" fill="var(--svg-text)">BHĒ</text>' +
      '<path d="M 468 96 Q 484 96 484 110 V 184 Q 484 200 498 200 Q 484 200 484 216 V 326 Q 484 342 468 342" fill="none" stroke="var(--svg-stroke)" stroke-width="1.5"/>' +
      /* 右侧三条宽总线箭头 */
      '<polygon points="498,200 526,180 526,192 612,192 612,180 640,200 612,220 612,208 526,208 526,220" fill="var(--svg-box-warm)" stroke="var(--svg-accent)" stroke-width="1.8"/>' +
      '<text x="569" y="204" text-anchor="middle" font-size="12.5" font-weight="700" fill="var(--svg-accent)">控制总线 CB</text>' +
      '<polygon points="406,364 612,364 612,352 644,374 612,396 612,384 406,384" fill="var(--svg-box-alt)" stroke="var(--svg-primary)" stroke-width="1.8"/>' +
      '<text x="518" y="378" text-anchor="middle" font-size="12.5" font-weight="700" fill="var(--svg-primary)">地址总线 A19~A0 (AB · 单向)</text>' +
      '<polygon points="406,485 432,466 432,476 612,476 612,466 644,485 612,504 612,494 432,494 432,504" fill="var(--svg-box)" stroke="var(--svg-success)" stroke-width="1.8"/>' +
      '<text x="524" y="489" text-anchor="middle" font-size="12.5" font-weight="700" fill="var(--svg-success)">数据总线 D15~D0 (DB · 双向)</text>' +
      /* 最右侧系统总线大括号 */
      '<path d="M 656 184 Q 676 184 676 206 L 676 322 Q 676 344 694 344 Q 676 344 676 366 L 676 482 Q 676 504 656 504" fill="none" stroke="var(--svg-stroke)" stroke-width="2"/>' +
      '<text x="734" y="348" text-anchor="middle" font-size="14" font-weight="800" fill="var(--svg-primary)">系统总线</text>' +
    '</svg>';
  })();

  /* 9. 4 种 I/O 控制方式 CPU 参与度与并行度对比图 */
  SVGS['svg-io-modes'] = (function () {
    var modes = [
      { title: '① 无条件传送', col: 'var(--svg-muted-stroke)', flow: 'CPU 直接 IN/OUT ↔ 外设（默认始终就绪）', eff: '硬件最简 · 仅适简单开关/LED' },
      { title: '② 程序查询传送', col: 'var(--svg-accent)', flow: 'CPU 读状态 → 未就绪则死循环等待 → 就绪才传数据', eff: 'CPU 原地踏步 · 串行利用率低' },
      { title: '③ I/O 中断方式', col: 'var(--svg-primary)', flow: 'CPU 干主程序 ∥ 外设准备 → 发 INTR → 进 ISR 传送', eff: 'CPU 与外设并行 · 经 CPU 中转' },
      { title: '④ DMA 直接存取', col: 'var(--svg-success)', flow: 'DMAC 接管总线 → 外设与内存直传（不经 CPU）', eff: '速度最快 · 适合磁盘/大批量' }
    ];
    var rows = '';
    for (var i = 0; i < modes.length; i++) {
      var y = 44 + i * 62;
      var m = modes[i];
      rows += '<rect x="24" y="' + y + '" width="142" height="48" rx="6" fill="var(--svg-box)" stroke="' + m.col + '" stroke-width="2"/>' +
        '<text x="95" y="' + (y + 29) + '" text-anchor="middle" font-size="13" font-weight="700" fill="' + m.col + '">' + m.title + '</text>' +
        '<line x1="166" y1="' + (y + 24) + '" x2="194" y2="' + (y + 24) + '" stroke="' + m.col + '" stroke-width="1.8" marker-end="url(#arr-io)"/>' +
        '<rect x="200" y="' + y + '" width="346" height="48" rx="6" fill="var(--svg-box-alt)" stroke="' + m.col + '"/>' +
        '<text x="373" y="' + (y + 29) + '" text-anchor="middle" font-size="12.2" fill="var(--svg-text)">' + m.flow + '</text>' +
        '<rect x="558" y="' + y + '" width="180" height="48" rx="6" fill="var(--svg-box-warm)" stroke="' + m.col + '"/>' +
        '<text x="648" y="' + (y + 29) + '" text-anchor="middle" font-size="11.8" font-weight="600" fill="var(--svg-text)">' + m.eff + '</text>';
    }
    return '<svg viewBox="0 0 760 315" class="diagram-svg" role="img" aria-label="4种IO控制方式对比图">' +
      defs('io') +
      '<text x="380" y="25" text-anchor="middle" font-size="14" font-weight="700" fill="var(--svg-primary)">4 种 I/O 数据传送控制方式演进（硬件复杂度 ↑ · CPU 并行效率 ↑）</text>' +
      rows +
      '<line x1="748" y1="54" x2="748" y2="278" stroke="var(--svg-success)" stroke-width="2.4" marker-end="url(#arr-io)"/>' +
      '<text x="380" y="302" text-anchor="middle" font-size="12" fill="var(--svg-subtext)">教材第3版 7.3 节（P217–P220）：①②③ 数据均经 CPU 寄存器中转，仅 ④ DMA 由硬件直传内存</text>' +
    '</svg>';
  })();

  /* 10. 8086 内部中断（5 类）与外部中断（2 类）分类树 */
  SVGS['svg-interrupt-tree'] =
    '<svg viewBox="0 0 760 310" class="diagram-svg" role="img" aria-label="8086中断系统分类树">' +
      defs('itr') +
      '<rect x="265" y="16" width="230" height="42" rx="8" fill="var(--svg-primary)" stroke="var(--svg-primary)"/>' +
      '<text x="380" y="42" text-anchor="middle" font-size="14.5" font-weight="700" fill="#FFFFFF">8086 中断系统（256 种类型）</text>' +
      '<polyline points="380,58 380,76 190,76 190,94" fill="none" stroke="var(--svg-stroke)" stroke-width="1.8" marker-end="url(#arr-itr)"/>' +
      '<polyline points="380,58 380,76 575,76 575,94" fill="none" stroke="var(--svg-stroke)" stroke-width="1.8" marker-end="url(#arr-itr)"/>' +
      /* 内部中断 */
      '<rect x="50" y="98" width="280" height="36" rx="6" fill="var(--svg-box-alt)" stroke="var(--svg-primary)" stroke-width="1.8"/>' +
      '<text x="190" y="121" text-anchor="middle" font-size="13.5" font-weight="700" fill="var(--svg-primary)">内部中断（不受 IF 屏蔽）</text>' +
      '<rect x="30" y="152" width="320" height="140" rx="8" fill="var(--svg-box)" stroke="var(--svg-primary)"/>' +
      '<text x="46" y="176" font-size="12.5" fill="var(--svg-text)">1. 除法错中断（类型号 0，除数为 0 或商溢出）</text>' +
      '<text x="46" y="200" font-size="12.5" fill="var(--svg-text)">2. 单步中断（类型号 1，TF = 1 触发调试）</text>' +
      '<text x="46" y="224" font-size="12.5" fill="var(--svg-text)">3. 断点中断（类型号 3，单字节指令 INT 3）</text>' +
      '<text x="46" y="248" font-size="12.5" fill="var(--svg-text)">4. 溢出中断（类型号 4，INTO 且 OF = 1）</text>' +
      '<text x="46" y="272" font-size="12.5" font-weight="700" fill="var(--svg-primary)">5. 指令中断 INT n（n = 0 ~ 255 任意类型）</text>' +
      /* 外部中断 */
      '<rect x="435" y="98" width="280" height="36" rx="6" fill="var(--svg-box-warm)" stroke="var(--svg-accent)" stroke-width="1.8"/>' +
      '<text x="575" y="121" text-anchor="middle" font-size="13.5" font-weight="700" fill="var(--svg-accent)">外部中断（硬件中断 · 来自外部引脚）</text>' +
      '<rect x="405" y="152" width="335" height="62" rx="8" fill="var(--svg-box)" stroke="var(--svg-danger)" stroke-width="1.6"/>' +
      '<text x="421" y="176" font-size="13" font-weight="700" fill="var(--svg-danger)">① 非屏蔽中断 NMI（固定类型号 2）</text>' +
      '<text x="421" y="198" font-size="12" fill="var(--svg-text)">上升沿触发 · 不受 IF 屏蔽 · 用于掉电/内存错</text>' +
      '<rect x="405" y="226" width="335" height="66" rx="8" fill="var(--svg-box)" stroke="var(--svg-accent)" stroke-width="1.6"/>' +
      '<text x="421" y="250" font-size="13" font-weight="700" fill="var(--svg-accent)">② 可屏蔽中断 INTR（高电平 · 受 IF 控制）</text>' +
      '<text x="421" y="272" font-size="12" fill="var(--svg-text)">IF=1 时响应 · 经 2 个 INTĀ 周期由 8259A 送类型号</text>' +
    '</svg>';

  /* 11. 8259A 内部结构与 IRR → IMR → PR → ISR → EOI 6 步闭环流程图 */
  SVGS['svg-8259a-flow'] =
    '<svg viewBox="0 0 760 280" class="diagram-svg" role="img" aria-label="8259A内部结构与中断处理流程">' +
      defs('p59') +
      '<text x="380" y="24" text-anchor="middle" font-size="14" font-weight="700" fill="var(--svg-primary)">8259A 的三个寄存器：记录请求、屏蔽请求、记录正在服务的中断</text>' +
      /* 外设 IR0~IR7 */
      '<rect x="18" y="64" width="84" height="106" rx="6" fill="var(--svg-box-warm)" stroke="var(--svg-accent)" stroke-width="1.8"/>' +
      '<text x="60" y="96" text-anchor="middle" font-size="13" font-weight="700" fill="var(--svg-accent)">外设请求</text>' +
      '<text x="60" y="120" text-anchor="middle" font-size="12" font-family="monospace" fill="var(--svg-text)">IR0 ~ IR7</text>' +
      '<text x="60" y="144" text-anchor="middle" font-size="10.5" fill="var(--svg-subtext)">8 级中断源</text>' +
      /* IRR */
      '<line x1="102" y1="117" x2="132" y2="117" stroke="var(--svg-stroke)" stroke-width="2" marker-end="url(#arr-p59)"/>' +
      '<rect x="138" y="64" width="110" height="106" rx="6" fill="var(--svg-box)" stroke="var(--svg-primary)" stroke-width="1.8"/>' +
      '<text x="193" y="92" text-anchor="middle" font-size="14" font-weight="800" font-family="monospace" fill="var(--svg-primary)">IRR</text>' +
      '<text x="193" y="114" text-anchor="middle" font-size="11.5" fill="var(--svg-text)">中断请求寄存器</text>' +
      '<text x="193" y="136" text-anchor="middle" font-size="10.5" fill="var(--svg-subtext)">① 锁存未响应请求</text>' +
      /* PR */
      '<line x1="248" y1="117" x2="278" y2="117" stroke="var(--svg-stroke)" stroke-width="2" marker-end="url(#arr-p59)"/>' +
      '<rect x="284" y="64" width="122" height="106" rx="6" fill="var(--svg-box-alt)" stroke="var(--svg-primary)" stroke-width="2"/>' +
      '<text x="345" y="92" text-anchor="middle" font-size="14" font-weight="800" font-family="monospace" fill="var(--svg-primary)">PR</text>' +
      '<text x="345" y="114" text-anchor="middle" font-size="11.5" fill="var(--svg-text)">优先权判别器</text>' +
      '<text x="345" y="136" text-anchor="middle" font-size="10.5" fill="var(--svg-subtext)">③ 选最高未屏蔽级</text>' +
      '<text x="345" y="154" text-anchor="middle" font-size="10.5" fill="var(--svg-subtext)">并与 ISR 比较嵌套</text>' +
      /* IMR 下方门控 */
      '<rect x="284" y="198" width="122" height="62" rx="6" fill="var(--svg-box-warm)" stroke="var(--svg-danger)" stroke-width="1.8"/>' +
      '<text x="345" y="216" text-anchor="middle" font-size="13.5" font-weight="800" font-family="monospace" fill="var(--svg-danger)">IMR</text>' +
      '<text x="345" y="234" text-anchor="middle" font-size="10.5" fill="var(--svg-text)">中断屏蔽寄存器</text>' +
      '<text x="345" y="250" text-anchor="middle" font-size="10.5" fill="var(--svg-text)">② 1=屏蔽 · 0=允许</text>' +
      '<line x1="345" y1="198" x2="345" y2="176" stroke="var(--svg-danger)" stroke-width="1.8" marker-end="url(#arr-red-p59)"/>' +
      /* ISR */
      '<rect x="442" y="64" width="116" height="106" rx="6" fill="var(--svg-box)" stroke="var(--svg-success)" stroke-width="1.8"/>' +
      '<text x="500" y="92" text-anchor="middle" font-size="14" font-weight="800" font-family="monospace" fill="var(--svg-success)">ISR</text>' +
      '<text x="500" y="114" text-anchor="middle" font-size="10.5" fill="var(--svg-text)">中断服务状态寄存器</text>' +
      '<text x="500" y="136" text-anchor="middle" font-size="10.5" fill="var(--svg-subtext)">④ 记正在服务的级</text>' +
      '<text x="500" y="154" text-anchor="middle" font-size="10.5" fill="var(--svg-danger)">⑥ 正常结束时清位</text>' +
      /* 8086 CPU */
      '<rect x="614" y="64" width="126" height="106" rx="8" fill="var(--svg-box-alt)" stroke="var(--svg-primary)" stroke-width="2"/>' +
      '<text x="677" y="102" text-anchor="middle" font-size="15" font-weight="800" fill="var(--svg-primary)">8086 CPU</text>' +
      '<text x="677" y="126" text-anchor="middle" font-size="11" fill="var(--svg-text)">⑤ 发 2 个 INTĀ</text>' +
      '<text x="677" y="146" text-anchor="middle" font-size="10.5" fill="var(--svg-subtext)">第2个取8位类型号</text>' +
      '<path d="M 345 64 V 48 H 677 V 60" fill="none" stroke="var(--svg-accent)" stroke-width="1.8" marker-end="url(#arr-acc-p59)"/>' +
      '<text x="510" y="43" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--svg-accent)">判优后向 CPU 发 INT 请求</text>' +
      '<line x1="614" y1="138" x2="564" y2="138" stroke="var(--svg-primary)" stroke-width="2" marker-end="url(#arr-p59)"/>' +
      '<text x="589" y="156" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--svg-primary)">←INTĀ</text>' +
      /* EOI 反馈线 */
      '<polyline points="677,170 677,230 500,230 500,176" fill="none" stroke="var(--svg-success)" stroke-dasharray="5 3" stroke-width="1.8" marker-end="url(#arr-p59)"/>' +
      '<text x="588" y="222" text-anchor="middle" font-size="11" font-weight="700" fill="var(--svg-success)">服务结束发 OCW2(EOI=20H)</text>' +
    '</svg>';

  /* 12. 32 位双字加法内存偏移与高低字进位示意（底部大题 1） */
  SVGS['svg-bq-32bit-add'] =
    '<svg viewBox="0 0 760 270" class="diagram-svg" role="img" aria-label="32位双字加法内存偏移与CF进位示意图">' +
      defs('b32') +
      '<text x="380" y="24" text-anchor="middle" font-size="14" font-weight="700" fill="var(--svg-primary)">32 位双字加法：低 16 位用 ADD 产生进位 CF → 高 16 位用 ADC 带进位相加</text>' +
      /* 被加数 A */
      '<text x="36" y="72" font-size="12.5" font-weight="700" fill="var(--svg-primary)">A (DVAR)</text>' +
      '<rect x="130" y="48" width="170" height="40" rx="5" fill="var(--svg-box-alt)" stroke="var(--svg-primary)" stroke-width="1.8"/>' +
      '<text x="215" y="73" text-anchor="middle" font-size="13" font-weight="700" font-family="monospace" fill="var(--svg-primary)">高字 [DVAR+2] (高16位)</text>' +
      '<rect x="316" y="48" width="170" height="40" rx="5" fill="var(--svg-box-warm)" stroke="var(--svg-accent)" stroke-width="1.8"/>' +
      '<text x="401" y="73" text-anchor="middle" font-size="13" font-weight="700" font-family="monospace" fill="var(--svg-accent)">低字 [DVAR+0] (低16位)</text>' +
      /* 加数 B */
      '<text x="36" y="130" font-size="12.5" font-weight="700" fill="var(--svg-text)">B (DVAR+4)</text>' +
      '<rect x="130" y="106" width="170" height="40" rx="5" fill="var(--svg-box-alt)" stroke="var(--svg-primary)" stroke-width="1.8"/>' +
      '<text x="215" y="131" text-anchor="middle" font-size="13" font-weight="700" font-family="monospace" fill="var(--svg-primary)">高字 [DVAR+6] (高16位)</text>' +
      '<rect x="316" y="106" width="170" height="40" rx="5" fill="var(--svg-box-warm)" stroke="var(--svg-accent)" stroke-width="1.8"/>' +
      '<text x="401" y="131" text-anchor="middle" font-size="13" font-weight="700" font-family="monospace" fill="var(--svg-accent)">低字 [DVAR+4] (低16位)</text>' +
      /* 运算符与 CF 进位桥 */
      '<line x1="120" y1="168" x2="500" y2="168" stroke="var(--svg-stroke)" stroke-width="2"/>' +
      '<rect x="278" y="154" width="60" height="28" rx="14" fill="var(--svg-danger)" stroke="var(--svg-danger)"/>' +
      '<text x="308" y="172" text-anchor="middle" font-size="12" font-weight="800" fill="#FFFFFF">← CF</text>' +
      /* 结果和 */
      '<text x="36" y="216" font-size="12.5" font-weight="700" fill="var(--svg-success)">和 (DVARC)</text>' +
      '<rect x="130" y="192" width="170" height="42" rx="5" fill="var(--svg-box)" stroke="var(--svg-success)" stroke-width="2"/>' +
      '<text x="215" y="218" text-anchor="middle" font-size="13" font-weight="700" font-family="monospace" fill="var(--svg-success)">高字 [DVARC+2] (ADC)</text>' +
      '<rect x="316" y="192" width="170" height="42" rx="5" fill="var(--svg-box)" stroke="var(--svg-success)" stroke-width="2"/>' +
      '<text x="401" y="218" text-anchor="middle" font-size="13" font-weight="700" font-family="monospace" fill="var(--svg-success)">低字 [DVARC+0] (ADD)</text>' +
      /* 右侧要点 */
      '<rect x="520" y="48" width="222" height="186" rx="8" fill="var(--svg-box)" stroke="var(--svg-stroke)"/>' +
      '<text x="536" y="72" font-size="13" font-weight="700" fill="var(--svg-primary)">关键编写铁律</text>' +
      '<text x="536" y="96" font-size="11.8" fill="var(--svg-text)">1. DD 定义的双字占 4 字节</text>' +
      '<text x="536" y="117" font-size="11.2" fill="var(--svg-text)">2. MASM 按双字变量名存/取字时</text>' +
      '<text x="550" y="134" font-size="11.2" fill="var(--svg-text)">须加 WORD PTR</text>' +
      '<text x="536" y="155" font-size="11.8" fill="var(--svg-text)">3. 低字先 ADD，生成 CF</text>' +
      '<text x="536" y="176" font-size="11.8" fill="var(--svg-danger)">4. 中间 MOV 不改 CF！</text>' +
      '<text x="536" y="197" font-size="11.8" fill="var(--svg-success)">5. 高字必须用 ADC 加 CF</text>' +
      '<text x="536" y="222" font-size="11" font-family="monospace" fill="var(--svg-subtext)">偏移：0/2 · 4/6 → 8/0AH</text>' +
    '</svg>';

  /* 13. 无符号数比较与交换条件转移流程图（底部大题 2：实验一任务 5） */
  SVGS['svg-exp1-task5-flow'] =
    '<svg viewBox="0 0 560 418" class="diagram-svg" role="img" aria-label="实验一任务5：比较两个16位无符号数，用DX交换，较大数留在AX，较小数留在BX">' +
      defs('t5') +
      '<text x="280" y="25" text-anchor="middle" font-size="16" font-weight="700" fill="var(--svg-primary)">实验一任务 5：比较两个 16 位无符号数</text>' +
      '<rect x="148" y="43" width="264" height="68" rx="8" fill="var(--svg-box-alt)" stroke="var(--svg-primary)" stroke-width="2"/>' +
      '<g text-anchor="middle" font-size="14" fill="var(--svg-text)">' +
        '<text x="280" y="70">MOV AX, VAR1（1234H）</text>' +
        '<text x="280" y="94">MOV BX, VAR2（9823H）</text>' +
      '</g>' +
      '<path d="M 280 111 V 130" stroke="var(--svg-stroke)" stroke-width="2" marker-end="url(#arr-t5)"/>' +
      '<polygon points="280,135 388,181 280,227 172,181" fill="var(--svg-box-warm)" stroke="var(--svg-accent)" stroke-width="2"/>' +
      '<text x="280" y="176" text-anchor="middle" font-size="15" font-weight="700" fill="var(--svg-text)">CMP AX, BX</text>' +
      '<text x="280" y="197" text-anchor="middle" font-size="14" fill="var(--svg-text)">CF = 1？</text>' +
      '<path d="M 172 181 H 112 V 245" fill="none" stroke="var(--svg-stroke)" stroke-width="2" marker-end="url(#arr-t5)"/>' +
      '<text x="102" y="217" text-anchor="end" font-size="14" fill="var(--svg-text)">否 · AX ≥ BX</text>' +
      '<rect x="30" y="250" width="164" height="46" rx="6" fill="var(--svg-box)" stroke="var(--svg-success)" stroke-width="2"/>' +
      '<text x="112" y="278" text-anchor="middle" font-size="15" fill="var(--svg-text)">JMP KS2</text>' +
      '<path d="M 388 181 H 448 V 245" fill="none" stroke="var(--svg-stroke)" stroke-width="2" marker-end="url(#arr-t5)"/>' +
      '<text x="458" y="213" font-size="14" fill="var(--svg-text)">是 · AX &lt; BX</text>' +
      '<text x="458" y="234" font-size="14" fill="var(--svg-text)">JB KS1</text>' +
      '<rect x="356" y="250" width="184" height="92" rx="6" fill="var(--svg-box)" stroke="var(--svg-accent)" stroke-width="2"/>' +
      '<g text-anchor="middle" font-size="14" fill="var(--svg-text)">' +
        '<text x="448" y="272" font-weight="700">KS1：借 DX 交换</text>' +
        '<text x="448" y="292">MOV DX, AX</text>' +
        '<text x="448" y="311">MOV AX, BX</text>' +
        '<text x="448" y="330">MOV BX, DX</text>' +
      '</g>' +
      '<path d="M 112 296 V 377 H 155" fill="none" stroke="var(--svg-stroke)" stroke-width="2" marker-end="url(#arr-t5)"/>' +
      '<path d="M 448 342 V 377 H 405" fill="none" stroke="var(--svg-stroke)" stroke-width="2" marker-end="url(#arr-t5)"/>' +
      '<rect x="160" y="354" width="240" height="46" rx="7" fill="var(--svg-box-alt)" stroke="var(--svg-primary)" stroke-width="2"/>' +
      '<text x="280" y="383" text-anchor="middle" font-size="14" font-weight="700" fill="var(--svg-text)">KS2：AX 留大数，BX 留小数</text>' +
    '</svg>';

  /* 14. 两片 8259A 级联连线图（图 8.13，PC/AT 主 20H/21H + 从 A0H/A1H） */
  SVGS['svg-8259a-cascade'] =
    '<svg viewBox="0 0 760 320" class="diagram-svg" role="img" aria-label="图8.13 两片8259A级联连线图">' +
      defs('cas') +
      '<text x="380" y="24" text-anchor="middle" font-size="14" font-weight="700" fill="var(--svg-primary)">【图 8.13】两片 8259A 级联系统（共管理 15 级硬件中断 · 从片 INT 接主片 IR2）</text>' +
      /* 8086 CPU */
      '<rect x="24" y="64" width="128" height="196" rx="8" fill="var(--svg-box-alt)" stroke="var(--svg-primary)" stroke-width="2"/>' +
      '<text x="88" y="138" text-anchor="middle" font-size="16" font-weight="800" fill="var(--svg-primary)">8086</text>' +
      '<text x="88" y="160" text-anchor="middle" font-size="14" font-weight="700" fill="var(--svg-primary)">CPU</text>' +
      '<text x="142" y="96" text-anchor="end" font-size="11" font-family="monospace" fill="var(--svg-accent)">INTR</text>' +
      '<text x="142" y="128" text-anchor="end" font-size="11" font-family="monospace" fill="var(--svg-primary)">INTĀ</text>' +
      '<text x="142" y="232" text-anchor="end" font-size="11" font-family="monospace" fill="var(--svg-text)">D7~D0</text>' +
      /* 主片 8259A */
      '<rect x="234" y="58" width="194" height="190" rx="8" fill="var(--svg-box)" stroke="var(--svg-primary)" stroke-width="2.2"/>' +
      '<text x="331" y="82" text-anchor="middle" font-size="13.5" font-weight="800" fill="var(--svg-primary)">主片 8259A（Master）</text>' +
      '<text x="331" y="102" text-anchor="middle" font-size="11.5" font-family="monospace" fill="var(--svg-subtext)">端口：20H / 21H</text>' +
      '<text x="331" y="122" text-anchor="middle" font-size="11.5" font-weight="700" font-family="monospace" fill="var(--svg-danger)">SP̄/EN̄ = +5V (高)</text>' +
      '<text x="331" y="144" text-anchor="middle" font-size="11" font-family="monospace" fill="var(--svg-text)">ICW3 = 04H (D2=1)</text>' +
      '<text x="331" y="164" text-anchor="middle" font-size="11" font-family="monospace" fill="var(--svg-text)">ICW2 = 08H (IRQ0~7)</text>' +
      '<text x="244" y="96" font-size="11" font-family="monospace" fill="var(--svg-accent)">INT</text>' +
      '<text x="244" y="128" font-size="11" font-family="monospace" fill="var(--svg-primary)">INTĀ</text>' +
      '<text x="418" y="196" text-anchor="end" font-size="11" font-weight="700" font-family="monospace" fill="var(--svg-danger)">IR2</text>' +
      '<text x="418" y="226" text-anchor="end" font-size="11" font-family="monospace" fill="var(--svg-primary)">CAS0~2 (出)</text>' +
      /* 从片 8259A */
      '<rect x="520" y="58" width="212" height="190" rx="8" fill="var(--svg-box-warm)" stroke="var(--svg-accent)" stroke-width="2.2"/>' +
      '<text x="626" y="82" text-anchor="middle" font-size="13.5" font-weight="800" fill="var(--svg-accent)">从片 8259A（Slave）</text>' +
      '<text x="626" y="102" text-anchor="middle" font-size="11.5" font-family="monospace" fill="var(--svg-subtext)">端口：A0H / A1H</text>' +
      '<text x="626" y="122" text-anchor="middle" font-size="11.5" font-weight="700" font-family="monospace" fill="var(--svg-danger)">SP̄/EN̄ = GND (低)</text>' +
      '<text x="626" y="144" text-anchor="middle" font-size="11" font-family="monospace" fill="var(--svg-text)">ICW3 = 02H (接主IR2)</text>' +
      '<text x="626" y="164" text-anchor="middle" font-size="11" font-family="monospace" fill="var(--svg-text)">ICW2 = 70H (IRQ8~15)</text>' +
      '<text x="530" y="196" font-size="11" font-weight="700" font-family="monospace" fill="var(--svg-danger)">INT</text>' +
      '<text x="530" y="226" font-size="11" font-family="monospace" fill="var(--svg-primary)">CAS0~2 (入)</text>' +
      /* CPU ↔ 主/从连线 */
      '<line x1="234" y1="92" x2="158" y2="92" stroke="var(--svg-accent)" stroke-width="2" marker-end="url(#arr-acc-cas)"/>' +
      '<line x1="152" y1="124" x2="228" y2="124" stroke="var(--svg-primary)" stroke-width="2" marker-end="url(#arr-cas)"/>' +
      '<polyline points="190,124 190,42 626,42 626,56" fill="none" stroke="var(--svg-primary)" stroke-width="1.6" stroke-dasharray="4 2" marker-end="url(#arr-cas)"/>' +
      '<text x="412" y="38" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--svg-primary)">INTĀ 同时发往主片与从片</text>' +
      /* 红线：从片 INT → 主片 IR2 */
      '<line x1="520" y1="192" x2="434" y2="192" stroke="var(--svg-danger)" stroke-width="2.6" marker-end="url(#arr-red-cas)"/>' +
      '<text x="476" y="184" text-anchor="middle" font-size="11" font-weight="800" fill="var(--svg-danger)">INT → IR2</text>' +
      /* CAS0~2 级联线 */
      '<line x1="428" y1="222" x2="514" y2="222" stroke="var(--svg-primary)" stroke-width="2.4" marker-end="url(#arr-cas)"/>' +
      '<text x="474" y="240" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--svg-primary)">CAS0~CAS2</text>' +
      /* 底部数据总线 */
      '<line x1="152" y1="278" x2="720" y2="278" stroke="var(--svg-stroke)" stroke-width="3"/>' +
      '<line x1="331" y1="248" x2="331" y2="278" stroke="var(--svg-stroke)" stroke-width="2"/>' +
      '<line x1="626" y1="248" x2="626" y2="278" stroke="var(--svg-stroke)" stroke-width="2"/>' +
      '<text x="440" y="300" text-anchor="middle" font-size="12" font-weight="700" fill="var(--svg-text)">共用数据总线 D7~D0（第 2 个 INTĀ 时由从片送上自己的中断类型号）</text>' +
    '</svg>';

  /* 15. 例 8.1：8259A 完全嵌套中断响应与优先级抢占过程 */
  SVGS['svg-ex8-1-nesting'] =
    '<svg viewBox="0 0 760 286" class="diagram-svg" role="img" aria-label="例8.1：主程序进入IR2，嵌套IR1，返回IR2，随后响应挂起的IR4，嵌套IR3，返回IR4，再回主程序">' +
      defs('nst') +
      '<text x="380" y="26" text-anchor="middle" font-size="16" font-weight="700" fill="var(--svg-primary)">例 8.1：8259A 完全嵌套响应时序</text>' +
      '<path d="M 108 67 H 719" fill="none" stroke="var(--svg-stroke)" stroke-width="1.5" marker-end="url(#arr-nst)"/>' +
      '<text x="729" y="72" font-size="12" fill="var(--svg-text)">时间</text>' +
      '<g font-size="14" font-weight="700" fill="var(--svg-text)">' +
        '<text x="18" y="110">主程序</text>' +
        '<text x="18" y="160">IR2 / IR4</text>' +
        '<text x="18" y="210">IR1 / IR3</text>' +
      '</g>' +
      '<path d="M 108 105 H 150 V 155 H 222 V 205 H 311 V 155 H 383 H 460 V 205 H 550 V 155 H 638 V 105 H 711" fill="none" stroke="var(--svg-primary)" stroke-width="3" marker-end="url(#arr-nst)"/>' +
      '<circle cx="383" cy="155" r="4" fill="var(--svg-accent)"/>' +
      '<g text-anchor="middle" font-size="12.5" fill="var(--svg-text)">' +
        '<text x="159" y="94">IR2、IR4 同时请求</text>' +
        '<text x="184" y="145">IR2 先响应</text>' +
        '<text x="264" y="195">IR1 嵌套</text>' +
        '<text x="350" y="145">IR2 续完</text>' +
        '<text x="420" y="145">IR4 响应</text>' +
        '<text x="503" y="195">IR3 嵌套</text>' +
        '<text x="594" y="145">IR4 续完</text>' +
        '<text x="682" y="94">继续主程序</text>' +
        '<text x="383" y="179">IR2 发 EOI，IR4 从挂起转为响应</text>' +
        '<text x="380" y="235">IR1、IR3 分别以 IRET 返回被打断的 IR2、IR4。</text>' +
        '<text x="380" y="258">各服务程序以 STI 开中断，更高优先级才可嵌套。</text>' +
      '</g>' +
    '</svg>';

  /* 兼容别名映射（确保 schema 与教学稿中全部图 ID 100% 命中） */
  SVGS['svg-8086-min-bus'] = SVGS['svg-fig5-16-bus'];
  SVGS['svg-io-modes-compare'] = SVGS['svg-io-modes'];
  SVGS['svg-8259a-internal'] = SVGS['svg-8259a-flow'];

  global.MICRO_SVGS = SVGS;
})(window);
