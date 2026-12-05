/**
 * 页面底部大题与程序设计题数据
 * 严格遵循 docs/content-schema.md 第四节契约与 content/big-questions.md 核实稿
 */
(function (global) {
  'use strict';
  if (!global.MICRO_REVIEW_DATA) {
    global.MICRO_REVIEW_DATA = {};
  }
  if (!Array.isArray(global.MICRO_REVIEW_DATA.bigQuestions)) {
    global.MICRO_REVIEW_DATA.bigQuestions = [];
  }

  // ==================== 大题 1：bq-01（实验一·任务4：32 位二进制数加法程序）====================
  global.MICRO_REVIEW_DATA.bigQuestions.push({
    id: 'bq-01',
    recitePoints: [
      "先用 `ADD` 加低字，再用 `ADC` 把 `CF` 带入高字。原题结果为 `DDCCCBBBH`。"
    ],
    tag: '实验一·任务4',
    priority: '重中之重',
    relatedChapter: 'ch04',
    title: '实验一任务 4：32 位二进制数加法程序（DVAR → DVARC）',
    sourceRef: '实验一汇编语言上机过程和Debug常用调.ppt — Slide 7 ~ Slide 10',
    problemStatement: '4、设在 DVAR 开始的连续 8 字节中分别存放着两个数 A 和 B（每个数为 32 位），求 C = A + B，并将结果 C 放到 DVARC 开始的内存中。编写程序实现以上功能，设 A = 45567789H，B = 98765432H。',
    ideaSteps: [
      '8086 是 16 位 CPU，通用寄存器一次最多算 16 位，因此 32 位双字（DD）相加必须拆成“低 16 位 + 高 16 位”两步完成。',
      '明确小端序内存分布（DI 指向 DVAR 首址 0000H）：[DI] 存 A 低 16 位（7789H），2[DI] 存 A 高 16 位（4556H），4[DI] 存 B 低 16 位（5432H），6[DI] 存 B 高 16 位（9876H）。',
      '第一步算低 16 位：使用不带进位加法 ADD，将 B 低字与 A 低字相加，结果写入 DVARC 低字单元，同时低字向高字的进位保存在标志位 CF 中。',
      '第二步算高 16 位：必须使用带进位加法 ADC，将 B 高字、A 高字与低字送来的 CF 一并相加，结果写入 DVARC+2 高字单元。'
    ],
    diagramId: 'svg-bq-32bit-add',
    calculations: [
      {
        title: '第一步：低 16 位 ADD 逐位十六进制演算（5432H + 7789H）',
        steps: [
          '个位：2 + 9 = 11 = BH（无进位）',
          '十位：3 + 8 = 11 = BH（无进位）',
          '百位：4 + 7 = 11 = BH（无进位）',
          '千位：5 + 7 = 12 = CH（无进位 → 进位标志 CF = 0）',
          '小端写入 DVARC（0008H~0009H）：低字节 BBH 存 0008H，高字节 CBH 存 0009H'
        ],
        result: '低 16 位和 = CBBBH，CF = 0'
      },
      {
        title: '第二步：高 16 位 ADC 逐位十六进制演算（9876H + 4556H + CF）',
        steps: [
          '个位：6 + 6 + CF(0) = 12 = CH（无进位）',
          '十位：7 + 5 = 12 = CH（无进位）',
          '百位：8 + 5 = 13 = DH（无进位）',
          '千位：9 + 4 = 13 = DH（无进位 → CF = 0）',
          '小端写入 DVARC+2（000AH~000BH）：低字节 CCH 存 000AH，高字节 DDH 存 000BH'
        ],
        result: '高 16 位和 = DDCCH，最终 32 位和 C = DDCCCBBBH（Slide 10 内存 0710:0008 起依次为 BB CB CC DD）'
      },
      {
        title: '小端序（Little-Endian）内存偏移地址全表对照（DI = 0000H）',
        steps: [
          '0000H~0001H（[DI] / DVAR）：字节 89H, 77H → A 低 16 位 7789H',
          '0002H~0003H（2[DI] / DVAR+2）：字节 56H, 45H → A 高 16 位 4556H',
          '0004H~0005H（4[DI] / DVAR+4）：字节 32H, 54H → B 低 16 位 5432H',
          '0006H~0007H（6[DI] / DVAR+6）：字节 76H, 98H → B 高 16 位 9876H',
          '0008H~0009H（DVARC）：写入 BBH, CBH → C 低 16 位 CBBBH；000AH~000BH（DVARC+2）：写入 CCH, DDH → C 高 16 位 DDCCH'
        ],
        result: '每 1 个字（16 位）占 2 字节，双字（32 位）占 4 字节，始终遵循“低字节存低地址”'
      }
    ],
    codeVariants: [
      {
        variantId: 'ppt-original',
        label: 'PPT 原版核心代码（Slide 8–9，必背）',
        language: 'asm',
        note: '实验一 PPT Slide 8–9 在 emu8086 模板内填写的原版核心代码，清晰展示基址变址偏移 [DI]、2[DI]、4[DI]、6[DI] 的用法。',
        lines: [
          { code: 'DVAR     DD   45567789H, 98765432H', comment: '数据段定义双字数组：A 占 DVAR+0~3，B 占 DVAR+4~7' },
          { code: 'DVARC    DD   ?', comment: '预留 4 字节未初始化双字空间，用于存放 32 位结果 C' },
          { code: '    LEA  DI, DVAR', comment: '取变量 DVAR 的偏移地址送入 DI（DI = 0000H）', highlight: true },
          { code: '    MOV  AX, 4[DI]', comment: '取 B 的低 16 位（5432H）送入 AX' },
          { code: '    ADD  AX, [DI]', comment: '低字相加：AX ← B低16位 + A低16位（5432H+7789H=CBBBH），同时刷新进位标志 CF', highlight: true },
          { code: '    MOV  DVARC, AX', comment: '将低 16 位和（CBBBH）存入 DVARC 低字单元（0008H~0009H）' },
          { code: '    MOV  AX, 6[DI]', comment: '取 B 的高 16 位（9876H）送入 AX' },
          { code: '    ADC  AX, 2[DI]', comment: '高字带进位加：AX ← B高16位 + A高16位 + CF（=DDCCH）', highlight: true },
          { code: '    MOV  DVARC+2, AX', comment: '将高 16 位和（DDCCH）存入 DVARC+2 高字单元（000AH~000BH）' }
        ]
      },
      {
        variantId: 'full-masm',
        label: '考场手写完整汇编程序框架（MASM / emu8086 满分模板）',
        language: 'asm',
        note: '在严格 MASM 语法下，DVARC 为 DD（32 位）而 AX 为 16 位，故补加 WORD PTR 消除类型不匹配，考场按此完整段框架默写无懈可击。',
        lines: [
          { code: 'DATA SEGMENT', comment: '定义数据段开始' },
          { code: '    DVAR   DD 45567789H, 98765432H', comment: '存放 32 位数 A 和 B（共占连续 8 字节）' },
          { code: '    DVARC  DD ?', comment: '预留 4 字节存放 32 位运算结果 C' },
          { code: 'DATA ENDS', comment: '数据段定义结束' },
          { code: 'CODE SEGMENT', comment: '定义代码段开始' },
          { code: '    ASSUME CS:CODE, DS:DATA', comment: '告知汇编器段寄存器 CS、DS 与逻辑段的对应关系' },
          { code: 'START:', comment: '程序执行入口标号' },
          { code: '    MOV AX, DATA', comment: '将数据段段基址先装入通用寄存器 AX' },
          { code: '    MOV DS, AX', comment: '初始化数据段寄存器 DS（8086 不允许直接 MOV DS, DATA）', highlight: true },
          { code: '    LEA DI, DVAR', comment: 'DI 指向数据区 DVAR 首偏移地址' },
          { code: '    MOV AX, 4[DI]', comment: '取 B 的低 16 位到 AX' },
          { code: '    ADD AX, [DI]', comment: '低 16 位不带进位相加，结果留 AX，进位保存至 CF', highlight: true },
          { code: '    MOV WORD PTR DVARC, AX', comment: '存低 16 位和到 DVARC（加 WORD PTR 满足严格 MASM 类型检查）', highlight: true },
          { code: '    MOV AX, 6[DI]', comment: '取 B 的高 16 位到 AX' },
          { code: '    ADC AX, 2[DI]', comment: '高 16 位带进位相加（自动加上低字加法产生的 CF）', highlight: true },
          { code: '    MOV WORD PTR DVARC+2, AX', comment: '存高 16 位和到 DVARC+2（偏移加 2 字节）' },
          { code: '    MOV AH, 4CH', comment: '设置 DOS 4CH 号程序终止功能号' },
          { code: '    INT 21H', comment: '调用 DOS 中断安全结束程序并返回操作系统' },
          { code: 'CODE ENDS', comment: '代码段定义结束' },
          { code: '    END START', comment: '汇编结束伪指令，并指定程序启动入口为 START' }
        ]
      }
    ],
    pitfalls: [
      '高 16 位相加必须用 ADC，绝不能误写成 ADD，否则低字向高字的进位 CF 会被丢弃（本题虽恰巧 CF=0，但更换数据立即算错且扣步骤分）。',
      '严格 MASM 汇编器中，DVARC 用 DD 定义（双字类型）而 AX 是 16 位字寄存器，直接写 MOV DVARC, AX 会报类型不匹配错误，考场写完整框架时应加 WORD PTR。',
      '数据段寄存器 DS 不能用立即数或段名直接赋值，必须通过 MOV AX, DATA / MOV DS, AX 两句完成初始化。',
      '牢记小端序偏移：A 低字在 [DI]、高字在 2[DI]，B 低字在 4[DI]、高字在 6[DI]，结果低字存 DVARC、高字存 DVARC+2，切勿高低字偏移写反。'
    ],
    memorizeTips: [
      '口诀：“低字 ADD 高字 ADC，双字步进 0-2-4-6，存回 DVARC 再 +2，严格 MASM 加 WORD PTR”。',
      '考场骨架：DATA 段定义 DVAR/DVARC → CODE 段初始化 DS → LEA DI, DVAR → 4[DI] ADD [DI] 存低字 → 6[DI] ADC 2[DI] 存高字 → 4CH/INT 21H 退出。'
    ]
  });

  // ==================== 大题 2：bq-02（实验一·任务5：两个无符号数比较大小程序）====================
  global.MICRO_REVIEW_DATA.bigQuestions.push({
    id: 'bq-02',
    recitePoints: [
      "`CMP AX, BX` 后，`JB KS1` 在 `AX < BX` 时跳去借 `DX` 交换。其余情况 `JMP KS2`。较大值留 `AX`，较小值留 `BX`。"
    ],
    tag: '实验一·任务5',
    priority: '重中之重',
    relatedChapter: 'ch04',
    title: '实验一任务 5：两个无符号数比较大小程序（大数入 AX，小数入 BX）',
    sourceRef: '实验一汇编语言上机过程和Debug常用调.ppt — Slide 11 ~ Slide 13',
    problemStatement: '5、设两个变量（无符号数）分别为 var1 和 var2，其中 var1 的内容为 1234H，var2 的内容为 9823H，使用比较指令比较两个数的大小，并把大数放在 AX 中，小数放在 BX 中。',
    ideaSteps: [
      '在数据段定义两个 16 位字变量 VAR1 = 1234H、VAR2 = 9823H，代码段中先分别装入 AX 和 BX。',
      '执行 CMP AX, BX：本质是计算 (AX) - (BX) 并刷新 CF、ZF、SF、OF 等标志位，但绝不修改 AX 和 BX 的原值。',
      '因题目明确是无符号数，必须采用无符号条件跳转 JB（Below，低于，CF=1 时转移）判断 AX 是否小于 BX，严禁误用有符号跳转 JL。',
      '若 AX < BX（CF=1），跳转到 KS1，借助中间寄存器 DX 完成三步交换（DX←AX, AX←BX, BX←DX）；若 AX ≥ BX，则顺序执行 JMP KS2 绕过交换段直接结束。'
    ],
    diagramId: 'svg-exp1-task5-flow',
    calculations: [
      {
        title: '情形一：代入原题数值步进推演（VAR1 = 1234H, VAR2 = 9823H）',
        steps: [
          'MOV AX, VAR1 → AX = 1234H（无符号十进制 4660）；MOV BX, VAR2 → BX = 9823H（无符号十进制 38947）',
          'CMP AX, BX → 计算 1234H - 9823H = 7A11H，向高位产生借位 → CF = 1，ZF = 0（AX、BX 值不变）',
          'JB KS1 → 检测 CF = 1 成立，程序跳转至标号 KS1',
          'KS1 交换段：MOV DX, AX（DX=1234H）→ MOV AX, BX（AX=9823H）→ MOV BX, DX（BX=1234H）'
        ],
        result: '最终结果：AX = 9823H（大数），BX = 1234H（小数）'
      },
      {
        title: '情形二：反向检验步进推演（假设 VAR1 = 9823H, VAR2 = 1234H）',
        steps: [
          'MOV AX, VAR1 → AX = 9823H；MOV BX, VAR2 → BX = 1234H',
          'CMP AX, BX → 计算 9823H - 1234H = 85EFH，无借位 → CF = 0，ZF = 0',
          'JB KS1 → CF = 0 不成立，顺序执行下一句 JMP KS2，跳过 KS1 交换段',
          '到达 KS2 时 AX、BX 保持原值不动'
        ],
        result: '最终结果：AX = 9823H（大数），BX = 1234H（小数），双向逻辑完备'
      },
      {
        title: '无符号数 4 条核心比较跳转指令速查（Above / Below 系）',
        steps: [
          'JA（高于，Above）：CF = 0 且 ZF = 0 时转移（AX > BX）',
          'JAE（高于等于）：CF = 0 时转移（AX ≥ BX）',
          'JB（低于，Below）：CF = 1 时转移（AX < BX）——本题 PPT 原版采用',
          'JBE（低于等于）：CF = 1 或 ZF = 1 时转移（AX ≤ BX）'
        ],
        result: '记忆规律：无符号比大小认准 A/B（看 CF/ZF），有符号比大小才用 G/L（看 SF/OF/ZF）'
      }
    ],
    codeVariants: [
      {
        variantId: 'ppt-original',
        label: 'PPT 原版核心代码（Slide 12–13，必背）',
        language: 'asm',
        note: '实验一 PPT Slide 12–13 原版核心写法，期末考试强烈建议直接默写此 CMP / JB / JMP / 三步交换标准结构。',
        lines: [
          { code: '    VAR1  DW  1234H', comment: '数据段定义无符号 16 位字变量 VAR1 = 1234H' },
          { code: '    VAR2  DW  9823H', comment: '数据段定义无符号 16 位字变量 VAR2 = 9823H' },
          { code: '    MOV  AX, VAR1', comment: '将 VAR1（1234H）装入寄存器 AX' },
          { code: '    MOV  BX, VAR2', comment: '将 VAR2（9823H）装入寄存器 BX' },
          { code: '    CMP  AX, BX', comment: '比较 AX 与 BX（执行 AX - BX 并更新标志位，不改变原值）', highlight: true },
          { code: '    JB   KS1', comment: '若无符号数 AX < BX（即 CF = 1），跳转至 KS1 执行交换', highlight: true },
          { code: '    JMP  KS2', comment: '否则（AX ≥ BX），无条件跳转至 KS2 绕过交换段直接结束', highlight: true },
          { code: 'KS1:', comment: '交换分支标号（当 AX < BX 时执行）' },
          { code: '    MOV  DX, AX', comment: '将原 AX（小数）暂存到中间寄存器 DX' },
          { code: '    MOV  AX, BX', comment: '将原 BX（大数）送入 AX' },
          { code: '    MOV  BX, DX', comment: '将暂存的 DX（小数）送入 BX，完成两数交换' },
          { code: 'KS2:', comment: '程序汇合结束标号（此时大数在 AX，小数在 BX）' }
        ]
      },
      {
        variantId: 'full-masm',
        label: '考场手写完整汇编程序框架（满分规范版）',
        language: 'asm',
        note: '补全 DATA/CODE 段声明、DS 初始化与 DOS 4CH 返回，兼容 MASM 与 emu8086。',
        lines: [
          { code: 'DATA SEGMENT', comment: '定义数据段开始' },
          { code: '    VAR1 DW 1234H', comment: '定义无符号字变量 VAR1 = 1234H' },
          { code: '    VAR2 DW 9823H', comment: '定义无符号字变量 VAR2 = 9823H' },
          { code: 'DATA ENDS', comment: '数据段结束' },
          { code: 'CODE SEGMENT', comment: '定义代码段开始' },
          { code: '    ASSUME CS:CODE, DS:DATA', comment: '指明 CS 对应 CODE 段，DS 对应 DATA 段' },
          { code: 'START:', comment: '程序执行入口标号' },
          { code: '    MOV AX, DATA', comment: '将数据段段地址先送入 AX' },
          { code: '    MOV DS, AX', comment: '完成数据段寄存器 DS 初始化' },
          { code: '    MOV AX, VAR1', comment: 'AX ← VAR1（1234H）' },
          { code: '    MOV BX, VAR2', comment: 'BX ← VAR2（9823H）' },
          { code: '    CMP AX, BX', comment: '比较 AX 与 BX，仅根据差值刷新标志位', highlight: true },
          { code: '    JB  KS1', comment: '若 AX < BX（无符号低于，CF=1），转 KS1 交换两数', highlight: true },
          { code: '    JMP KS2', comment: '若 AX ≥ BX，跳过交换段直达结束标号 KS2', highlight: true },
          { code: 'KS1:', comment: '需要交换时的分支入口' },
          { code: '    MOV DX, AX', comment: '三步交换第 1 步：DX 暂存原 AX' },
          { code: '    MOV AX, BX', comment: '三步交换第 2 步：AX 接收大数 BX' },
          { code: '    MOV BX, DX', comment: '三步交换第 3 步：BX 接收小数 DX' },
          { code: 'KS2:', comment: '结束标号，此时 AX 存大数、BX 存小数' },
          { code: '    MOV AH, 4CH', comment: '调用 DOS 4CH 号功能准备退出程序' },
          { code: '    INT 21H', comment: '触发 DOS 软中断安全返回操作系统' },
          { code: 'CODE ENDS', comment: '代码段结束' },
          { code: '    END START', comment: '汇编结束，指定程序启动入口为 START' }
        ]
      }
    ],
    pitfalls: [
      '严禁把 JB 误写成有符号比较指令 JL！9823H 最高位为 1，按有符号补码看是负数（-26589），用 JL 会错判 1234H > 9823H。',
      'JB KS1 后面的 JMP KS2 绝对不能漏写！若漏掉 JMP KS2，当 AX ≥ BX 不跳转时仍会顺序掉进 KS1 把两数错误交换。',
      '逻辑上 JB KS1 / JMP KS2 等价于一条 JAE KS2，三步交换也可用 XCHG AX, BX，但考场优先默写 PPT 原版，与阅卷参考答案 100% 对齐。'
    ],
    memorizeTips: [
      '口诀：“无符号比大小，CMP 后跟 JB；小就跳 KS1 用 DX 三步换，不小就 JMP KS2 直接撤”。',
      '易混口诀：“无符号 A/B（Above/Below），有符号 G/L（Greater/Less）”。'
    ]
  });

  // ==================== 大题 3：bq-03（第4章 PPT 例 4.6-3：循环传送字符遇 '#' 结束）====================
  global.MICRO_REVIEW_DATA.bigQuestions.push({
    id: 'bq-03',
    recitePoints: [
      "`CX=100`，先判首字节。复制后比较下一字节，`LOOPNE` 先减 `CX`，仅在 `CX≠0` 且 `ZF=0` 时继续。`'#'` 不复制。"
    ],
    tag: '第4章 PPT 例4.6-3',
    priority: '重中之重',
    relatedChapter: 'ch04',
    title: '【例 4.6-3】循环传送 100 字节数据，遇 \'#\' 结束传送',
    sourceRef: '第四章 汇编语言指令与程序设计.pptx — Slide 172（4.6.2 循环指令，程序 4.6-3；对应教材第 3 版 4.5.1 P87–P88）',
    problemStatement: '例 4.6-3 将数据段中 SRC 处开始存放的 100 个字节的数据传送至 DEN 开始的连续内存区域存储，如果传送过程中遇到 \'#\' 时结束传送。',
    ideaSteps: [
      '初始化三件套：LEA SI, SRC（源指针）、LEA DI, DEN（目的指针）、MOV CX, 100（最大循环计数 100）。',
      '循环前预检首字节：先取 SRC[0] 到 AL 并与 \'#\' 比较，若相等（ZF=1）立即 JE ENDT 退出，防止把首字节 \'#\' 错误写入 DEN[0]。',
      '循环体 AGAIN 内：先将已验证非 \'#\' 的 AL 写入 [DI]，再递增 SI 和 DI，接着预取下一个字节到 AL 并与 \'#\' 比较（刷新 ZF）。',
      '循环尾用双条件指令 LOOPNE AGAIN（等价 LOOPNZ）：先执行 CX ← CX - 1（不影响标志位），仅当 CX ≠ 0 且 ZF = 0 时跳回 AGAIN 继续传送；一旦传满 100 字节（CX=0）或遇到 \'#\'（ZF=1）即退出。'
    ],
    diagramId: null,
    calculations: [
      {
        title: '边界情形 1：首字节即为 \'#\'（SRC = \'#\', \'A\', \'B\', ...）',
        steps: [
          '循环前初始化 CX = 100，MOV AL, [SI] 预取首字节 \'#\'',
          'CMP AL, \'#\' 相等 → 置零标志 ZF = 1',
          'JE ENDT 条件成立，直接跳转至 ENDT 结束，不进入 AGAIN 循环体'
        ],
        result: '最终写入 DEN 共 0 字节（不写入 \'#\'）'
      },
      {
        title: '边界情形 2：第 3 字节为 \'#\'（SRC = \'A\', \'B\', \'#\', ...）',
        steps: [
          '循环前预取 \'A\'，CMP 置 ZF = 0，不跳 ENDT，进入 AGAIN',
          '第 1 轮：写入 \'A\' 到 DEN[0] → INC SI/DI → 预取 \'B\' → CMP 置 ZF = 0 → LOOPNE 使 CX = 99（CX≠0 且 ZF=0 → 跳回 AGAIN）',
          '第 2 轮：写入 \'B\' 到 DEN[1] → INC SI/DI → 预取 \'#\' → CMP 置 ZF = 1 → LOOPNE 使 CX = 98（因 ZF = 1 退出循环）'
        ],
        result: '最终写入 DEN 为 \'A\', \'B\'（共 2 字节，不含 \'#\'），退出时 CX = 98'
      },
      {
        title: '边界情形 3：100 字节全无 \'#\'（SRC[0..99] 均为普通字符）',
        steps: [
          '第 1 轮写入 SRC[0]，LOOPNE 后 CX = 99（继续）',
          '……依此类推，第 99 轮写入 SRC[98]，LOOPNE 后 CX = 1（继续）',
          '第 100 轮写入 SRC[99]。课件汇编随后会多读一次 SRC[100]，LOOPNE 再将 CX 减为 0 并退出，不会把这次读到的字节写入 DEN。'
        ],
        result: '最终完整写入 DEN 为 SRC[0..99]（共 100 字节），退出时 CX = 0'
      }
    ],
    codeVariants: [
      {
        variantId: 'ppt-original',
        label: '程序 4.6-3 完整汇编源码（第四章 PPT Slide 172 原文）',
        language: 'asm',
        note: '保留课件原写法。若 100 个字节都不是结束符，最后一轮会额外读取 SRC[100]。实际编写时可先检查剩余计数，再读取下一字节。',
        lines: [
          { code: '        LEA     SI, SRC', comment: '源变址寄存器 SI 指向源数据区 SRC 的首偏移地址' },
          { code: '        LEA     DI, DEN', comment: '目的变址寄存器 DI 指向目的数据区 DEN 的首偏移地址' },
          { code: '        MOV     CX, 100', comment: '循环计数器 CX 置最大传送字节数 100', highlight: true },
          { code: '        MOV     AL, [SI]', comment: '预取 SRC 的第 1 个字节到 AL' },
          { code: '        CMP     AL, \'#\'', comment: '判断第 1 个字节是否为结束符 \'#\'（相等则置 ZF = 1）', highlight: true },
          { code: '        JE      ENDT', comment: '若首字节就是 \'#\'（ZF = 1），1 字节都不传，直接跳至 ENDT 结束', highlight: true },
          { code: 'AGAIN:  MOV     [DI], AL', comment: '循环入口：将已验证非 \'#\' 的当前字节存入目的区 DEN 对应单元' },
          { code: '        INC     SI', comment: '源地址指针 SI 加 1，指向下一个源字节（注意 INC 会修改 ZF）' },
          { code: '        INC     DI', comment: '目的地址指针 DI 加 1，指向下一个目的单元（注意 INC 也会修改 ZF）' },
          { code: '        MOV     AL, [SI]', comment: '预取下一个待传送字节到 AL' },
          { code: '        CMP     AL, \'#\'', comment: '与 \'#\' 比较：不是 \'#\' 则 ZF = 0；是 \'#\' 则 ZF = 1（必须紧贴 LOOPNE 前！）', highlight: true },
          { code: '        LOOPNE  AGAIN', comment: 'CX ← CX - 1（不改标志位）；若 CX ≠ 0 且 ZF = 0 则转 AGAIN 继续存入', highlight: true },
          { code: 'ENDT:', comment: '传送结束标号' }
        ]
      }
    ],
    pitfalls: [
      'CMP AL, \'#\' 必须紧挨在 LOOPNE AGAIN 上一行！因为 INC SI 和 INC DI 都会改写 ZF 标志位，若把 CMP 放在 INC 之前，LOOPNE 读到的 ZF 就会被破坏。',
      'LOOPNE（等价于 LOOPNZ）执行 CX ← CX - 1 时不会影响任何标志位，完整保留上一句 CMP 产生的 ZF，切勿误写成 LOOPE（相等才循环）或普通 LOOP（忽略 ZF）。',
      '绝对不能省掉循环前的 MOV AL,[SI] / CMP AL,\'#\' / JE ENDT 预检三句，否则遇到首字节就是 \'#\' 时会先把 \'#\' 误写入 DEN[0]！'
    ],
    memorizeTips: [
      '口诀：“SI/DI/CX 三件套，循环前先判首字节 \'#\' 防误写；循环体先存 [DI]、再 INC、再取再 CMP，末尾 LOOPNE 紧贴着”。',
      '记住 LOOPNE 退出条件：CX = 0 或 ZF = 1，只要满足一个就跳出循环。'
    ]
  });

  // ==================== 大题 4：bq-04（第8章 PPT 例 8.2：单片 8259A 初始化程序）====================
  global.MICRO_REVIEW_DATA.bigQuestions.push({
    id: 'bq-04',
    recitePoints: [
      "向 `20H` 写 `ICW1=12H`，向 `21H` 依次写 `ICW2=08H`、`OCW1=0F0H`。题设为单片且明确不写 `ICW4`。"
    ],
    tag: '第8章 PPT 例8.2',
    priority: '重中之重',
    relatedChapter: 'ch08',
    title: '【例 8-2（PPT 版）】单片 8259A 初始化程序',
    sourceRef: '第八章 中断系统与可编程中断控制器8259A.pptx — Slide 92 ~ Slide 93',
    problemStatement: '例 8.2 按以下要求初始化 8259A：接口地址为 20H 和 21H；中断为上升沿触发；单片 8259A；不写 ICW4；与 IR0-IR3 对应的中断向量码为 08H-0BH；IR4-IR7 不使用。',
    ideaSteps: [
      '确定端口地址分配：偶地址 20H（A0 = 0）写入初始化命令字 ICW1；奇地址 21H（A0 = 1）依次写入 ICW2 和操作命令字 OCW1。',
      '判断需要写哪些初始化字：因题干为“单片 8259A”（SNGL = 1），故自动跳过 ICW3；又因题干明确“不写 ICW4”（IC4 = 0），故写完 ICW2 后初始化即结束！',
      '紧接着向奇端口 21H 写入的字节会被 8259A 自动识别为操作命令字 OCW1（写入内部中断屏蔽寄存器 IMR）：1 表示屏蔽，0 表示允许。',
      '按位拼出三个控制字的 8 位二进制并转成十六进制（ICW1 = 12H、ICW2 = 08H、OCW1 = 0F0H），用 MOV DX / MOV AL / OUT DX, AL 依次输出即可。'
    ],
    diagramId: 'svg-8259a-flow',
    calculations: [
      {
        title: 'ICW1 逐位推导（写入偶端口 20H，A0 = 0）',
        steps: [
          'D7~D5 = 000（8086/8088 系统中任意，通常置 0）',
          'D4 = 1（ICW1 特征识别位，必须固定为 1）',
          'D3（LTIM）= 0（上升沿 / 边沿触发方式；若为电平触发则置 1）',
          'D2（ADI）= 0（8086 系统不用，置 0）',
          'D1（SNGL）= 1（单片 8259A，无需写 ICW3；若级联则置 0）',
          'D0（IC4）= 0（题干明确“不写 ICW4”；若需要写 ICW4 则置 1）',
          '合并 8 位二进制：0001 0010B → 高 4 位 0001 = 1，低 4 位 0010 = 2'
        ],
        result: 'ICW1 = 0001 0010B = 12H（写入偶地址 20H）'
      },
      {
        title: 'ICW2 逐位推导（写入奇端口 21H，A0 = 1）',
        steps: [
          '题干要求 IR0 ~ IR3 对应中断向量码（类型号）为 08H ~ 0BH',
          '基准类型号 08H 的 8 位二进制为 0000 1000B',
          '高 5 位 T7~T3 = 00001（由 ICW2 设定），低 3 位 D2~D0 = 000（响应时自动按 IR0~IR7 填入 000~111）',
          '合并 8 位二进制：0000 1000B → 高 4 位 0000 = 0，低 4 位 1000 = 8'
        ],
        result: 'ICW2 = 0000 1000B = 08H（写入奇地址 21H，写完即结束初始化阶段）'
      },
      {
        title: 'OCW1 逐位推导（写入奇端口 21H，A0 = 1，设置 IMR 屏蔽位）',
        steps: [
          'OCW1 各位 M7~M0 一一对应 IR7~IR0：规则为“1 = 屏蔽，0 = 允许”',
          '题干要求 IR4 ~ IR7 不使用 → 屏蔽：M7 = 1, M6 = 1, M5 = 1, M4 = 1（高 4 位 1111 = F）',
          '题干要求 IR0 ~ IR3 使用 → 允许开放：M3 = 0, M2 = 0, M1 = 0, M0 = 0（低 4 位 0000 = 0）',
          '合并 8 位二进制：1111 0000B = F0H；汇编中字母 A~F 开头的十六进制数必须加前导 0，写作 0F0H'
        ],
        result: 'OCW1 = 1111 0000B = 0F0H（写入奇地址 21H）'
      }
    ],
    codeVariants: [
      {
        variantId: 'ppt-original',
        label: 'PPT 原版完整初始化汇编代码（Slide 93 原文）',
        language: 'asm',
        note: '第八章 PPT Slide 93 原文代码。注意：端口 20H/21H ≤ 255，既可用 DX 间接寻址（MOV DX, 20H / OUT DX, AL），也可直接写 OUT 20H, AL，均完全合法。',
        lines: [
          { code: 'INIT8259A:', comment: '8259A 初始化程序段入口标号' },
          { code: '    MOV  DX, 20H', comment: '将偶端口地址 20H（A0 = 0）装入 DX，准备写 ICW1' },
          { code: '    MOV  AL, 12H', comment: 'ICW1 = 00010010B = 12H（上升沿触发 LTIM=0、单片 SNGL=1、不写 ICW4 故 IC4=0）', highlight: true },
          { code: '    OUT  DX, AL', comment: '将 ICW1 输出至 8259A 的 20H 偶端口，启动初始化序列' },
          { code: '    MOV  DX, 21H', comment: '将奇端口地址 21H（A0 = 1）装入 DX，准备依次写 ICW2 和 OCW1' },
          { code: '    MOV  AL, 08H', comment: 'ICW2 = 00001000B = 08H（设定 IR0~IR3 中断类型码为 08H~0BH）', highlight: true },
          { code: '    OUT  DX, AL', comment: '将 ICW2 输出至 21H 端口（单片且无 ICW4，至此初始化阶段完成）' },
          { code: '    MOV  AL, 0F0H', comment: 'OCW1 = 11110000B = 0F0H（高 4 位 1 屏蔽 IR4~IR7，低 4 位 0 允许 IR0~IR3）', highlight: true },
          { code: '    OUT  DX, AL', comment: '将 OCW1 输出至 21H 端口，写入内部中断屏蔽寄存器 IMR' }
        ]
      }
    ],
    pitfalls: [
      '本题明确不写 ICW4，故 ICW1 的 IC4 位为 0，控制字是 12H。',
      '十六进制数 F0H 以字母开头，汇编源码中必须加前导 0 写成 0F0H，漏写前导 0 会被汇编器当成未定义标识符报错。',
      'OCW1 屏蔽逻辑极易搞反：牢记“1 挡住（屏蔽），0 放行（允许）”，不使用 IR4~IR7 对应高 4 位为 1111。',
      '注意 A0 端口规律：ICW1 写偶地址（A0=0，即 20H），而 ICW2、ICW3、ICW4 以及 OCW1 全都写奇地址（A0=1，即 21H）。'
    ],
    memorizeTips: [
      '口诀：“单片不写四是 12H；偶口写 ICW1，奇口顺序接 ICW2 和 OCW1；OCW1 记 1 屏蔽 0 开放，字母开头补前导 0”。',
      '快速验算三数：ICW1=12H（20H）→ ICW2=08H（21H）→ OCW1=0F0H（21H），共 3 次 OUT。'
    ]
  });

})(typeof window !== 'undefined' ? window : globalThis);
