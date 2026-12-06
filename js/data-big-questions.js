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

  // ==================== 大题 5：bq-05（平时作业 · 教材 P83–84 例 4.34：3 个无符号字节从大到小排序）====================
  global.MICRO_REVIEW_DATA.bigQuestions.push({
    id: 'bq-05',
    recitePoints: [
      "3 次 `CMP` + `JAE`（无符号大于等于不交换）+ `XCHG`：先找最大放 `VAR1`，再比 `VAR2`/`VAR3` 放次大到 `VAR2`；若改有符号数，3 处 `JAE` 全改 `JGE`。"
    ],
    tag: '平时作业·例 4.34',
    priority: '重中之重',
    relatedChapter: 'ch04',
    title: '【例 4.34】三个无符号字节变量 VAR1、VAR2、VAR3 从大到小排序',
    sourceRef: '教材第 3 版 P83–P84（4.4.3 分支程序设计示例 例 4.34）；作业照片 IMG20261206163521/27',
    problemStatement: '例 4.34 字节型变量 VAR1、VAR2 和 VAR3 存放了 3 个无符号数，将其中的内容按从大到小重新排列（教材初值：VAR1=46H，VAR2=15H，VAR3=0A2H）。',
    ideaSteps: [
      '明确目标：重新排列后 VAR1 最大、VAR2 次大、VAR3 最小；因为是无符号数，比较后必须使用无符号条件转移指令 JAE（大于等于则转移，不交换）。',
      '第 1 步（选最大值放 VAR1）：先把 VAR1 送入 AL，与 VAR2 比较（若 AL < VAR2 则 XCHG AL, VAR2）；再拿当前较大的 AL 与 VAR3 比较（若 AL < VAR3 则 XCHG AL, VAR3）；最后把 AL 回写到 VAR1。',
      '第 2 步（排剩余两数 VAR2 和 VAR3）：将 VAR2 送入 AL，与 VAR3 比较，若 AL ≥ VAR3 直接跳 NO_CHG3 结束；否则 XCHG AL, VAR3 并把较大的 AL 写回 VAR2。',
      '拓展必背（教材 P84 原注）：若改为 3 个有符号数排序，只需将全部 3 处 JAE 改为有符号条件转移指令 JGE。'
    ],
    diagramId: 'svg-bq-ex4-34',
    calculations: [
      {
        title: '代入教材初值（VAR1=46H, VAR2=15H, VAR3=0A2H）逐轮推演',
        steps: [
          '初始状态：VAR1 = 46H（70），VAR2 = 15H（21），VAR3 = 0A2H（无符号数 162）',
          '第 1 轮（VAR1 vs VAR2）：AL = 46H，CMP AL, 15H → 46H ≥ 15H（CF=0）→ JAE NO_CHG1 跳转不交换，AL 仍为 46H',
          '第 2 轮（AL vs VAR3）：CMP AL, 0A2H → 46H < 0A2H（CF=1）→ 不跳，执行 XCHG AL, VAR3 → AL=0A2H、VAR3=46H；随后 MOV VAR1, AL → VAR1=0A2H（最大值归位）',
          '第 3 轮（VAR2 vs VAR3）：MOV AL, VAR2（AL=15H），CMP AL, VAR3（46H）→ 15H < 46H → 不跳，执行 XCHG AL, VAR3 → AL=46H、VAR3=15H；随后 MOV VAR2, AL → VAR2=46H'
        ],
        result: '程序执行后：(VAR1) = 0A2H，(VAR2) = 46H，(VAR3) = 15H（严格降序）'
      }
    ],
    codeVariants: [
      {
        variantId: 'book-original',
        label: '教材 P83–84 例 4.34 完整原版汇编代码（必背）',
        language: 'asm',
        note: '严格对照教材 P83–84 逐行核实。注意：NO_CHG3 放在 MOV VAR2, AL 之后，当 VAR2 ≥ VAR3 时跳过交换与回写，内存值本来就正确。',
        lines: [
          { code: "STACK SEGMENT STACK 'STACK'", comment: '定义堆栈段开始' },
          { code: '    DW 100H DUP(?)', comment: '预留 100H 个字（512 字节）堆栈空间' },
          { code: 'TOP LABEL WORD', comment: '定义栈顶字标号 TOP，供 LEA SP, TOP 初始化栈顶' },
          { code: 'STACK ENDS', comment: '堆栈段定义结束' },
          { code: 'DATA SEGMENT', comment: '定义数据段开始' },
          { code: '    VAR1 DB 46H', comment: '定义第 1 个无符号字节变量（初值 46H = 70）' },
          { code: '    VAR2 DB 15H', comment: '定义第 2 个无符号字节变量（初值 15H = 21）' },
          { code: '    VAR3 DB 0A2H', comment: '定义第 3 个无符号字节变量（初值 0A2H = 162，字母开头补前导 0）', highlight: true },
          { code: 'DATA ENDS', comment: '数据段定义结束' },
          { code: 'CODE SEGMENT', comment: '定义代码段开始' },
          { code: '    ASSUME CS:CODE, DS:DATA, ES:DATA, SS:STACK', comment: '指明各逻辑段与段寄存器的对应关系' },
          { code: 'START:', comment: '程序执行入口标号' },
          { code: '    MOV AX, DATA', comment: '数据段基址送 AX' },
          { code: '    MOV DS, AX', comment: '初始化数据段寄存器 DS' },
          { code: '    MOV ES, AX', comment: '初始化附加段寄存器 ES' },
          { code: '    MOV AX, STACK', comment: '堆栈段基址送 AX' },
          { code: '    MOV SS, AX', comment: '初始化堆栈段寄存器 SS' },
          { code: '    LEA SP, TOP', comment: '设置堆栈指针 SP 指向栈顶 TOP' },
          { code: '    MOV AL, VAR1', comment: '将 VAR1 取入 AL，开始第一轮比较', highlight: true },
          { code: '    CMP AL, VAR2', comment: '比较 AL 与 VAR2（无符号比较）' },
          { code: '    JAE NO_CHG1', comment: '若 AL ≥ VAR2（CF=0）则无需交换，跳至 NO_CHG1', highlight: true },
          { code: '    XCHG AL, VAR2', comment: '否则交换 AL 与 VAR2，使较大值留在 AL' },
          { code: 'NO_CHG1:', comment: '第 1 轮比较结束标号' },
          { code: '    CMP AL, VAR3', comment: '继续用当前较大值 AL 与 VAR3 比较' },
          { code: '    JAE NO_CHG2', comment: '若 AL ≥ VAR3 则不交换，跳至 NO_CHG2', highlight: true },
          { code: '    XCHG AL, VAR3', comment: '否则交换 AL 与 VAR3，使三者最大值留在 AL' },
          { code: 'NO_CHG2:', comment: '第 2 轮比较结束标号' },
          { code: '    MOV VAR1, AL', comment: '将三者最大值写回 VAR1 单元', highlight: true },
          { code: '    MOV AL, VAR2', comment: '取 VAR2 入 AL，准备比较剩余两数 VAR2 与 VAR3' },
          { code: '    CMP AL, VAR3', comment: '比较 VAR2（在 AL 中）与 VAR3' },
          { code: '    JAE NO_CHG3', comment: '若 VAR2 ≥ VAR3 则已有序，直接跳至结束段 NO_CHG3', highlight: true },
          { code: '    XCHG AL, VAR3', comment: '否则交换 AL 与 VAR3，使较小值落入 VAR3、次大值留 AL' },
          { code: '    MOV VAR2, AL', comment: '将次大值写回 VAR2 单元', highlight: true },
          { code: 'NO_CHG3:', comment: '排序完成出口标号' },
          { code: '    MOV AH, 4CH', comment: '置 DOS 程序退出功能号 4CH' },
          { code: '    INT 21H', comment: '返回 DOS 操作系统' },
          { code: 'CODE ENDS', comment: '代码段定义结束' },
          { code: '    END START', comment: '汇编结束并指定程序入口 START' }
        ]
      }
    ],
    pitfalls: [
      '本题处理的是无符号字节数（0A2H = 162 > 46H），必须用 JAE（无符号大于等于转移）；若误写成有符号指令 JGE，0A2H 会被当成负数 −94，导致排序完全错误！',
      '记住教材原注高频变式：题目若改成“有符号数从大到小排序”，只需把全部 3 处 JAE 改成 JGE。',
      '数据定义中 0A2H 以字母 A 开头，必须加前导 0，漏写会报语法错误；且本题为字节变量（DB），务必使用 8 位寄存器 AL 而非 AX。'
    ],
    memorizeTips: [
      '结构口诀：“三轮两两比（1-2、1-3、2-3），大数留 AL，小于就 XCHG；无符号用 JAE，有符号改 JGE”。',
      '回写口诀：“前两轮合写一次 MOV VAR1, AL，第三轮交换后再写 MOV VAR2, AL”。'
    ]
  });

  // ==================== 大题 6：bq-06（平时作业 · 第 10 章 PPT Slide 26–28：8255A 开关量采集与 LED 显示）====================
  global.MICRO_REVIEW_DATA.bigQuestions.push({
    id: 'bq-06',
    recitePoints: [
      "8255A A/B 口均为方式 0，PA 输出、PB 输入 → 方式控制字 `82H`（`1000 0010B`）；先写 `IOCON(02B6H)` 初始化，再死循环 `IN AL, DX`(IOB `02B2H`) → `OUT DX, AL`(IOA `02B0H`)。"
    ],
    tag: '平时作业·8255A PPT',
    priority: '重中之重',
    relatedChapter: 'ch07',
    title: '【第 10 章 PPT 例（补充）】8255A 开关量采集（PB 口）与 LED 显示（PA 口）',
    sourceRef: '第十章 并行接口芯片8255A应用设计.pptx — Slide 26 ~ Slide 28（10.3 8255A 的工作方式）；作业截图 mmexport1796545810258.jpg',
    problemStatement: '例（补充）工业控制等应用中，经常需要检测某些开关量的状态。在某一系统中，有 8 个开关 K7~K0，要求不断检测它们通断状态，并随时在发光二极管 LED7~LED0 上显示出来。开关闭合，LED 点亮，开关断开，LED 熄灭。请设计相关的软硬件，实现以上功能。',
    ideaSteps: [
      '硬件方案选型：方案一可用 74LS245/74LS244 采集开关 + 74LS373 锁存驱动 LED；方案二（课程重点）采用 1 片可编程并行接口芯片 8255A，由 PB 口（PB0~PB7）采集 8 路开关状态，PA 口（PA0~PA7）输出控制 8 路 LED 显示。',
      '确定方式控制字：A 口与 B 口均工作在方式 0（基本输入/输出），其中 PA 口设为输出（D4=0）、PB 口设为输入（D1=1），无关位 X 取 0，得控制字 1000 0010B = 82H。',
      '理解硬件电平直通逻辑：开关接上拉排阻 RP1，开关闭合接地 → PB 读入低电平 0；LED 阳极经限流电阻接高电平、阴极接 PA 口 → PA 输出低电平 0 时 LED 导通点亮。因此从 PB 读到的 AL 无需取反，直接原样输出到 PA 即可实现“开关闭合亮、断开灭”。',
      '编写汇编程序：先用 EQU 定义 4 个偶端口地址（02B0H/02B2H/02B4H/02B6H，因 8255A 的 A0/A1 接在地址线 A1/A2 上）；初始化写 82H 到控制口 IOCON；再进入死循环 START1 不断从 IOB 读开关、送 IOA 点亮 LED。'
    ],
    diagramId: 'svg-bq-8255a-led',
    calculations: [
      {
        title: '8255A 方式选择控制字逐位推导（写入控制口 IOCON = 02B6H）',
        steps: [
          'D7 = 1：方式选择控制字标志位（固定为 1；若为 0 则是 C 口按位置位/复位字）',
          'D6 D5 = 0 0：A 组（PA 口）工作在方式 0（基本输入/输出）',
          'D4 = 0：PA 口为输出（1 = 输入，0 = 输出；本题 PA 接 LED 为输出）',
          'D3 = X（取 0）：PC 口高 4 位未用，无关项一般填 0',
          'D2 = 0：B 组（PB 口）工作在方式 0',
          'D1 = 1：PB 口为输入（1 = 输入，0 = 输出；本题 PB 接开关为输入）',
          'D0 = X（取 0）：PC 口低 4 位未用，填 0',
          '合并 8 位二进制：1000 0010B = 82H'
        ],
        result: '8255A 方式控制字 = 1000 0010B = 82H'
      },
      {
        title: '端口地址分配规律（A1→A0, A2→A1，全为偶地址步进 +2）',
        steps: [
          'PA 口地址 IOA = 02B0H（A2 A1 = 0 0，选中 A 口）',
          'PB 口地址 IOB = 02B2H（A2 A1 = 0 1，选中 B 口）',
          'PC 口地址 IOC = 02B4H（A2 A1 = 1 0，选中 C 口）',
          '控制口地址 IOCON = 02B6H（A2 A1 = 1 1，选中控制字寄存器，只写不读）',
          '注意：端口地址 02B0H~02B6H 超过 0FFH（255），IN/OUT 指令必须使用 DX 间接寻址！'
        ],
        result: 'IOA=02B0H, IOB=02B2H, IOC=02B4H, IOCON=02B6H（必须经 DX 寻址）'
      }
    ],
    codeVariants: [
      {
        variantId: 'ppt-original',
        label: '第 10 章 PPT Slide 28 完整原版汇编代码（必背）',
        language: 'asm',
        note: '严格对照第十章 PPT Slide 28 与作业截图 mmexport1796545810258.jpg 逐行核实。',
        lines: [
          { code: 'IOA   EQU 02B0H', comment: '定义 8255A 的 A 口地址（接 LED7~LED0 输出）' },
          { code: 'IOB   EQU 02B2H', comment: '定义 8255A 的 B 口地址（接开关 K7~K0 输入）' },
          { code: 'IOC   EQU 02B4H', comment: '定义 8255A 的 C 口地址（本题未使用）' },
          { code: 'IOCON EQU 02B6H', comment: '定义 8255A 控制字寄存器端口地址（写入方式控制字）', highlight: true },
          { code: 'CODE  SEGMENT', comment: '定义代码段开始' },
          { code: '      ASSUME CS:CODE', comment: '告知汇编器 CS 对应代码段 CODE（无数据段）' },
          { code: 'START:', comment: '程序入口标号' },
          { code: '      MOV AL, 82H', comment: '装入方式控制字 82H（10000010B：方式 0，PA 输出，PB 输入）', highlight: true },
          { code: '      MOV DX, IOCON', comment: '控制口地址 02B6H > 0FFH，必须先装入 DX 进行间接寻址' },
          { code: '      OUT DX, AL', comment: '将控制字 82H 写入 8255A 控制口，完成芯片初始化', highlight: true },
          { code: 'START1:', comment: '不断循环检测开关状态的循环入口标号' },
          { code: '      MOV DX, IOB', comment: 'B 口地址 02B2H 装入 DX' },
          { code: '      IN  AL, DX', comment: '从 B 口读入 8 个开关当前通断状态至 AL（闭合为 0，断开为 1）', highlight: true },
          { code: '      MOV DX, IOA', comment: 'A 口地址 02B0H 装入 DX' },
          { code: '      OUT DX, AL', comment: '原样输出 AL 到 A 口驱动 LED（0 点亮，1 熄灭）', highlight: true },
          { code: '      JMP START1', comment: '无条件跳回 START1，持续实时刷新开关与 LED 状态', highlight: true },
          { code: 'CODE  ENDS', comment: '代码段定义结束' },
          { code: '      END START', comment: '汇编结束并指定程序启动入口 START' }
        ]
      }
    ],
    pitfalls: [
      '控制字极易算反：牢记 8255A 规则“1=输入，0=输出”（联想英文 I=1=Input，O=0=Output）。PA 输出→D4=0，PB 输入→D1=1，合起来 1000 0010B = 82H（切勿算成 90H）！',
      '端口地址 02B0H~02B6H 均大于 255（0FFH），IN 和 OUT 指令绝对不能直接写端口立即数，必须先 MOV DX, 端口名 再 IN AL, DX / OUT DX, AL！',
      '读完 PB 后不需要 NOT AL 取反：因为硬件上开关接地（闭合=0）且 LED 阴极接 PA（输出 0=点亮），两次低有效正好抵消。'
    ],
    memorizeTips: [
      '控制字秒算口诀：“方式字 D7=1，方式 0 全填 0；I(1)输入 O(0)输出，PA 出 0、PB 入 1 → 1000 0010B = 82H”。',
      '代码三段式口诀：“四口 EQU（2B0/2B2/2B4/2B6）→ 初始化写 82H 到 IOCON → START1 死循环：读 IOB、送 IOA、JMP START1”。'
    ]
  });

})(typeof window !== 'undefined' ? window : globalThis);
