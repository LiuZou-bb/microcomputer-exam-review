/**
 * 独立 PPT 选择题题库
 * 严格依据全部 11 份授课 PPT 逐页核实提取：30 道标准选择题
 * 挂载至 window.MICRO_REVIEW_DATA.pptMcqBank.items（纯静态离线可用，零外部依赖）
 */
(function (global) {
  'use strict';
  if (!global.MICRO_REVIEW_DATA || !global.MICRO_REVIEW_DATA.pptMcqBank) return;
  if (!Array.isArray(global.MICRO_REVIEW_DATA.pptMcqBank.items)) {
    global.MICRO_REVIEW_DATA.pptMcqBank.items = [];
  }
  var items = global.MICRO_REVIEW_DATA.pptMcqBank.items;

  // ========== 第 1 批：第 1 ~ 6 题（第 1、2、3 章） ==========
  items.push(
    {
      id: 'ppt-mcq-01',
      chapter: '第1章',
      slideRef: '第一章 PPT Slide 33',
      type: 'mcq',
      question: '假设某一微型计算机的存储器容量是64KB，那么它的地址线最少有（     ）根',
      options: ['A. 8', 'B. 12', 'C. 16', 'D. 24'],
      answer: 'C',
      analysis: '核心公式：按字节编址时，寻址范围 = 2ⁿ B（n 为地址线根数），故 n = log₂(64K) = log₂(2⁶ × 2¹⁰) = log₂(2¹⁶) = 16 根。\n排错：A（2⁸ = 256B）；B（2¹² = 4KB）；D（2²⁴ = 16MB），均不符，故选 C。',
      examNote: '关联第 1 章核心考点：地址总线宽度与存储容量换算（2¹⁰=1K、2¹⁶=64K、2²⁰=1M）。'
    },
    {
      id: 'ppt-mcq-02',
      chapter: '第1章',
      slideRef: '第一章 PPT Slide 72（本章习题 1-2）',
      type: 'mcq',
      question: '【本章习题1-2 】一个8位二进制数，若采用补码表示，且由4个1和4个0组成，则最小值为',
      options: ['A. −120', 'B. −7', 'C. −112', 'D. −121'],
      answer: 'D',
      analysis: '核心原理：8 位补码真值公式为 −b₇·2⁷ + b₆·2⁶ + … + b₀·2⁰。要使真值最小，符号位 b₇ 必须取 1（贡献 −128），剩下的 3 个 1 应全部放在权重最低的 3 位（b₂, b₁, b₀），4 个 0 放在高位（b₆~b₃），得最小补码 1000 0111B。\n分步计算：真值 = −128 + 4 + 2 + 1 = −121（或求反加 1 得原码绝对值 0111 1001B = 121）。\n排错：A（−120 补码 1000 1000B 仅 2 个 1）；B（−7 补码 1111 1001B 有 6 个 1）；C（−112 补码 1001 0000B 仅 2 个 1），故选 D。',
      examNote: '高频拉分题：掌握 8 位补码位权展开法（最高位权值 −128，其余位正权）可秒杀补码极值题。'
    },
    {
      id: 'ppt-mcq-03',
      chapter: '第2章',
      slideRef: '第二章 PPT Slide 15',
      type: 'mcq',
      question: '8086/8088 CPU从功能结构上看是由(   )组成的。',
      options: [
        'A. 控制器和运算器。',
        'B. 控制器、运算器和寄存器',
        'C. 控制器和20位物理地址加法器',
        'D. 执行单元和总线接口单元'
      ],
      answer: 'D',
      analysis: '核心原理：8086/8088 为了实现取指与执行并行流水操作，从功能结构上划分为两大独立逻辑单元——执行单元（EU）与总线接口单元（BIU）。\n排错：A、B 属于传统冯·诺依曼 CPU 内部部件划分，而非 8086 特征性的功能结构划分；C 仅列出了局部部件，遗漏了 ALU 与通用寄存器组，故选 D。',
      examNote: '关联第 2 章必背考点：8086 内部由 EU 与 BIU 两大单元组成并实现并行流水工作。'
    },
    {
      id: 'ppt-mcq-04',
      chapter: '第2章',
      slideRef: '第二章 PPT Slide 68',
      type: 'mcq',
      question: '8086/8088系统中,某存储单元的物理地址是24680H,与其不对应的逻辑地址是（     ）',
      options: [
        'A. 2400H:0680H',
        'B. 2468H:0000H',
        'C. 2460H:0080H',
        'D. 4680H:2000H'
      ],
      answer: 'D',
      analysis: '核心公式：物理地址 = 段地址 × 10H + 偏移地址（物理地址唯一，但对应逻辑地址不唯一）。\n逐项复算：A：24000H + 0680H = 24680H（对应）；B：24680H + 0000H = 24680H（对应）；C：24600H + 0080H = 24680H（对应）；D：46800H + 2000H = 48800H ≠ 24680H（不对应），故选 D。',
      examNote: '关联第 2 章重中之重：物理地址形成公式（段基址左移 4 位加偏移）及“物理地址唯一、逻辑地址不唯一”特性。'
    },
    {
      id: 'ppt-mcq-05',
      chapter: '第2章',
      slideRef: '第二章 PPT Slide 69',
      type: 'mcq',
      question: 'SP=0100H，当把字数据2107H压入堆栈后，SP的值是（     ）',
      options: ['A. 00FFH', 'B. 00FEH', 'C. 0101H', 'D. 0102H'],
      answer: 'B',
      analysis: '核心原理：8086 堆栈从高地址向低地址生长，且每次 PUSH 压入 1 个字（2 字节），执行 SP ← SP − 2。\n十六进制易错计算：0100H − 2 → 先减 1 借位得 00FFH，再减 1 得 00FEH。\n排错：A 误按减 1 字节算；C、D 弄反了入栈/出栈方向（出栈 POP 才是 SP + 2），故选 B。',
      examNote: '直击十六进制减 2 借位高频易错点：0100H − 2 = 00FEH，切勿算成 0098H 或 00FFH。'
    },
    {
      id: 'ppt-mcq-06',
      chapter: '第3章',
      slideRef: '第三章 PPT Slide 35',
      type: 'mcq',
      question: '用数据定义伪指令:DA1 DB 4 DUP(3, 2 DUP(2,1) ) 定义数据占字节是(    )。',
      options: ['A. 20', 'B. 12', 'C. 8', 'D. 4'],
      answer: 'A',
      analysis: '核心原理：DB 每个数据项占 1 字节；嵌套 DUP 由内向外算字节数。\n分步计算：内层 2 DUP(2, 1) 展开为 2, 1, 2, 1（占 4 字节）；加上前面的 3，单次外层括号 (3, 2 DUP(2,1)) 共占 1 + 4 = 5 字节；外层重复 4 次，总计 4 × 5 = 20 字节。\n排错：B/C/D 均漏算了内层或外层乘数，故选 A。',
      examNote: '关联第 3 章必考伪指令：DB/DW/DD 与嵌套 DUP 字节数计算（由内向外展开）。'
    }
  );

  // ========== 第 2 批：第 7 ~ 12 题（第 3、4 章） ==========
  items.push(
    {
      id: 'ppt-mcq-07',
      chapter: '第3章',
      slideRef: '第三章 PPT Slide 36',
      type: 'mcq',
      question: "语句VAR6 DB 2 DUP(11H,2 DUP(0),'AB') 表示内存存入的数据为(    )",
      options: [
        'A. 02H,11H,02H,00H,41H,42H',
        'B. 11H,00H,00H,41H,42H,11H,00H,00H,41H,42H',
        'C. 11H,02H,00H,41H,42H,11H,02H,00H,41H,42H',
        'D. 11H,00H,00H,42H,41H,11H,00H,00H,42H,41H'
      ],
      answer: 'B',
      analysis: "核心原理：DUP 前面的数字是重复次数，不会作为数据写入内存；DB 定义字符串 'AB' 时，按从左到右顺序依次存入各字符 ASCII 码（'A'=41H，'B'=42H）。\n展开核对：单次内容为 11H, 00H, 00H, 41H, 42H，重复 2 次即 B。\n排错：A、C 错误地把重复次数 02H 也写进了内存；D 错误地把 DB 字符串按 DW 小端序颠倒成了 42H, 41H，故选 B。",
      examNote: "关联第 3 章易错陷阱：DUP 次数不入内存，且 DB 字符串按从左到右顺序存放（区别于 DW 字小端序）。"
    },
    {
      id: 'ppt-mcq-08',
      chapter: '第4章',
      slideRef: '第四章 PPT Slide 89',
      type: 'mcq',
      question: '不能实现AX=BX-CX功能的指令是(     )。',
      options: [
        'A. SUB BX, CX\nMOV AX, BX',
        'B. SUB AX, BX\nSUB AX, CX',
        'C. XCHG AX, BX\nSUB AX, CX',
        'D. MOV AX, BX\nSUB AX, CX'
      ],
      answer: 'B',
      analysis: '核心原理：SUB DST, SRC 完成 DST ← DST − SRC。\n逐项验证：\n• A：先 BX ← BX − CX，再 AX ← BX，最终 AX = 原BX − CX（能实现，仅顺带改变了 BX）；\n• B：先 AX ← 原AX − BX，再 AX ← 原AX − BX − CX，与目标 BX − CX 完全不符（不能实现）；\n• C：先交换 AX 与 BX 使 AX = 原BX，再 AX ← AX − CX，最终 AX = 原BX − CX（能实现）；\n• D：标准写法，先 AX ← BX，再 AX ← AX − CX（能实现）。故选 B。',
      examNote: '关联第 4 章核心指令：牢记双操作数指令中“左侧为目的操作数、右侧为源操作数”，运算结果回写至目的操作数。'
    },
    {
      id: 'ppt-mcq-09',
      chapter: '第4章',
      slideRef: '第四章 PPT Slide 90',
      type: 'mcq',
      question: 'INC和DEC指令不影响标志位(      )的状态。',
      options: ['A. OF', 'B. CF', 'C. SF', 'D. ZF'],
      answer: 'B',
      analysis: '核心原理：加 1（INC）和减 1（DEC）指令常用于循环地址指针递增/递减（如多精度加减循环中，需靠 CF 传递低位到高位的进/借位），因此 Intel 特意设计 INC/DEC 影响 OF、SF、ZF、AF、PF，但绝不影响进位标志 CF。\n排错：A、C、D 都会被 INC/DEC 正常改写，故选 B。',
      examNote: '第 4 章必考标志位特例：INC/DEC 不影响 CF；传送类指令（MOV/PUSH/POP/XCHG/LEA）不影响任何标志位。'
    },
    {
      id: 'ppt-mcq-10',
      chapter: '第4章',
      slideRef: '第四章 PPT Slide 91',
      type: 'mcq',
      question: '下列语句中有语法错误的语句是(         )。',
      options: [
        'A. MOV AX, [BX] [BP]',
        'B. ADD AX, [BP]',
        'C. CMP [BX+DI], 0FH',
        'D. LEA SI, SS:20H[BX]'
      ],
      answer: 'A',
      analysis: '核心原理：8086 存储器基址变址寻址只允许“1 个基址寄存器（BX/BP）+ 1 个变址寄存器（SI/DI）”组合。选项 A 中的 [BX][BP] 同时使用了 2 个基址寄存器，在 8086 硬件寻址模式编码中根本不存在，属于绝对语法错误！\n排错：B（寄存器间接寻址，合法，默认段 SS）；D（LEA 取有效地址，合法，带段超越前缀不报错）。\n严格语法补充：在标准 MASM 汇编器下，选项 C（CMP [BX+DI], 0FH）因内存操作数未加 BYTE PTR 或 WORD PTR 指明操作宽度也会报错；但结合 PPT 课堂旁注（“2个基址寄存器”），本题核心考点明确为双基址非法，故选 A。',
      examNote: '【重要考试提示】考试请务必保留 PPT 原始答案 A（双基址 [BX][BP] 非法）；同时实操 MASM 编程时记得给 CMP [BX+DI], 0FH 加上 BYTE PTR / WORD PTR。'
    },
    {
      id: 'ppt-mcq-11',
      chapter: '第4章',
      slideRef: '第四章 PPT Slide 106',
      type: 'mcq',
      question: 'AND、OR、XOR、NOT为四条逻辑运算指令,下面(      ) 解释有误。',
      options: [
        'A. 它们都是按位操作的',
        'B. 指令XOR  AX,AX执行后,结果不变,但是影响标志位',
        'C. 指令AND  AL,0FH执行后,使AL的高4位清零,低4位不变',
        'D. 若DL=09H, CH=30H, 执行OR DL,CH后, 结果为DL=39H。'
      ],
      answer: 'B',
      analysis: '核心原理：异或运算满足“相同为 0、相异为 1”，任何数与自身异或结果恒为 0。因此 XOR AX, AX 是汇编中经典的寄存器清零指令（使 AX = 0，同时 CF=0, OF=0, ZF=1, PF=1, SF=0），选项 B 说“结果不变”明显错误！\n排错：A（逻辑运算均按位独立进行，正确）；C（与 00001111B 相与，高 4 位清 0、低 4 位保留，正确）；D（00001001B | 00110000B = 00111001B = 39H，常用于数字转 ASCII，正确）。故选 B。',
      examNote: '关联第 4 章逻辑指令常用套路：AND 屏蔽清零、OR 置位、XOR 自身清零（顺便清 CF/OF）、NOT 取反不影响标志位。'
    },
    {
      id: 'ppt-mcq-12',
      chapter: '第4章',
      slideRef: '第四章 PPT Slide 116',
      type: 'mcq',
      question: 'AL的内容实现算术右移2位的正确指令是(      )。',
      options: [
        'A. SHR AL, 2',
        'B. MOV CL, 2\nSHR AL, CL',
        'C. SAR AL, 2',
        'D. MOV CL, 2\nSAR AL, CL'
      ],
      answer: 'D',
      analysis: '核心原理：记住两条铁律：① 算术右移助记符是 SAR（Shift Arithmetic Right，右移时最高位保持原符号位不变），而 SHR 是逻辑右移（高位补 0）；② 在 8086 指令系统中，移位次数为 1 时可直接写立即数 1，但移位次数大于 1 时必须先送入 CL 寄存器。\n排错：A 既用错 SHR 又非法直接写 2；B 用错 SHR（逻辑右移）；C 非法直接写立即数 2（8086 不支持），故选 D。',
      examNote: '8086 移位双坑必记：① 算术右移用 SAR（保符号位），逻辑右移用 SHR（补 0）；② 移位次数 > 1 必须通过 CL 传入！'
    }
  );

  // ========== 第 3 批：第 13 ~ 18 题（第 4、5、6 章） ==========
  items.push(
    {
      id: 'ppt-mcq-13',
      chapter: '第4章',
      slideRef: '第四章 PPT Slide 149',
      type: 'mcq',
      question: '下面指令序列测试BH中的数是否为奇数，若为奇数则转移至K1处，横线处的指令应为(    )。\nTEST BH, 01H\n______ K1',
      options: ['A. JNE（JNZ）', 'B. JZ', 'C. JNP', 'D. JC'],
      answer: 'A',
      analysis: '核心原理：二进制奇数的最低位 D₀ 必为 1（偶数为 0）。TEST BH, 01H 执行 BH ∧ 00000001B（只改标志位，不破坏 BH）：若 BH 为奇数，按位与结果为 01H ≠ 0，故零标志 ZF = 0；因此需用 JNE（等价于 JNZ，ZF=0 转移）跳至 K1。\n排错：B（JZ 在 ZF=1 即偶数时转移）；C（JNP 检测低 8 位 1 的个数是否为奇数个，并非数值本身奇偶！）；D（TEST 指令固定把 CF 清零，JC 永不跳转），故选 A。',
      examNote: '经典位测试模式：TEST reg, mask 配合 JNZ（测试位为 1 跳）/ JZ（测试位为 0 跳），切勿混淆 PF 奇偶校验标志与数值奇偶！'
    },
    {
      id: 'ppt-mcq-14',
      chapter: '第5章',
      slideRef: '第五章 PPT Slide 24',
      type: 'mcq',
      question: '当执行指令“MOV  [SI], AX”指令，则CPU的外部引脚状态为（      ）',
      options: [
        'A. WR=1， RD=1，M/IO=0',
        'B. WR=0， RD=1，M/IO=0',
        'C. WR=1， RD=0，M/IO=1',
        'D. WR=0， RD=1，M/IO=1'
      ],
      answer: 'D',
      analysis: '核心原理：（注：PPT 正文省略了上划线，实际对应 8086 最小模式引脚 WR̄、RD̄、M/IŌ。）MOV [SI], AX 把 CPU 内部 AX 存入 [SI] 指向的内存单元，即写存储器操作：① 访问存储器 → M/IŌ = 1（MOV 不能访问 I/O 端口）；② 写操作 → WR̄ = 0（低有效）、RD̄ = 1（无效）。\n排错：A（读写均无效且选 I/O）；B（M/IŌ=0 为写 I/O，对应 OUT 指令）；C（RD̄=0 为读内存，对应 MOV AX, [SI]），故选 D。',
      examNote: '关联第 5 章与第 7 章必背引脚组合：M/IŌ=1 访存、M/IŌ=0 访 I/O；RD̄/WR̄ 均为低电平有效。'
    },
    {
      id: 'ppt-mcq-15',
      chapter: '第5章',
      slideRef: '第五章 PPT Slide 30',
      type: 'mcq',
      question: 'RESET信号有效后,CPU执行的第一条指令地址为(    )。',
      options: ['A. 00000H', 'B. FFFFFH', 'C. FFFF0H', 'D. 0FFFFH'],
      answer: 'C',
      analysis: '核心原理：8086 收到 RESET 复位信号后，硬件强制将 CS = FFFFH、IP = 0000H（其余 DS/SS/ES = 0000H，标志位清零，指令队列清空）。\n计算：第一条指令物理地址 = FFFFH × 10H + 0000H = FFFF0H（位于 1MB 空间顶部留出 16 字节，放一条远跳转指令跳往 BIOS 启动代码）。\n排错：A（00000H 是中断向量表首址）；B（最高字节地址）；D（16 位地址而非 20 位物理地址），故选 C。',
      examNote: '8086 复位铁律：CS=FFFFH, IP=0000H → 物理地址 FFFF0H（20 位地址共 5 位十六进制数）。'
    },
    {
      id: 'ppt-mcq-16',
      chapter: '第5章',
      slideRef: '第五章 PPT Slide 48',
      type: 'mcq',
      question: '8086/8088CPU中, 以下时间单位从小到大排列正确的是(    )。',
      options: [
        'A. 时钟周期<指令周期<总线周期',
        'B. 时钟周期<总线周期<指令周期',
        'C. 指令周期<总线周期<时钟周期',
        'D. 总线周期<指令周期<时钟周期'
      ],
      answer: 'B',
      analysis: '核心原理：① 时钟周期（T 状态）是 CPU 最基本的时间节拍；② 总线周期（CPU 访存或 I/O 一次）至少包含 4 个时钟周期（T1~T4，必要时插 Tw）；③ 指令周期（取指并执行完一条指令）包含 1 个或多个总线周期。因此严格满足：时钟周期 < 总线周期 < 指令周期。\n排错：A、C、D 均颠倒了三者包含层级，故选 B。',
      examNote: '关联第 5 章基本时序概念：1 个基本总线周期 = 4 个时钟周期（T1~T4）；1 个指令周期 ≥ 1 个总线周期。'
    },
    {
      id: 'ppt-mcq-17',
      chapter: '第6章',
      slideRef: '第六章 PPT Slide 7',
      type: 'mcq',
      question: '32KB的SRAM具有8条数据线，那么它具有          根地址线。',
      options: ['A. 12', 'B. 14', 'C. 15', 'D. 16'],
      answer: 'C',
      analysis: '核心原理：8 条数据线说明每个存储单元为 8 bit（1 字节），芯片规格为 32K × 8bit。寻址单元总数 = 32K = 2⁵ × 2¹⁰ = 2¹⁵，故芯片需要 15 根地址线（A14~A0）。\n排错：A（2¹²=4K）；B（2¹⁴=16K）；D（2¹⁶=64K），故选 C。',
      examNote: '课件原题（第 6 章）：与第 1 章地址线换算原理一致，牢记 2¹⁵ = 32K。'
    },
    {
      id: 'ppt-mcq-18',
      chapter: '第6章',
      slideRef: '第六章 PPT Slide 56',
      type: 'mcq',
      question: '用1片3-8译码器和多片8K×8bit SRAM最大可构成容量为                    的存储系统。',
      options: ['A. 8KB', 'B. 16KB', 'C. 32KB', 'D. 64KB'],
      answer: 'D',
      analysis: '核心原理：1 片 3-8 译码器（如 74LS138）具有 8 个互斥的低有效输出端（Y0̄~Y7̄），每个输出端可作为 1 片 8K×8bit（8KB）SRAM 芯片的片选信号 CS̄。因此最多可字扩展连接 8 片 SRAM，最大容量 = 8 × 8KB = 64KB。\n排错：A、B、C 分别只利用了 1 片、2 片、4 片译码输出，未达最大容量，故选 D。',
      examNote: '课件原题（第 6 章）：理解 74LS138 的 8 路译码片选思想，有助于学习第 7、8 章接口端口译码。'
    }
  );

  // ========== 第 4 批：第 19 ~ 24 题（第 6、7、8 章） ==========
  items.push(
    {
      id: 'ppt-mcq-19',
      chapter: '第6章',
      slideRef: '第六章 PPT Slide 65',
      type: 'mcq',
      question: '在部分译码电路中，若CPU的地址线A15~A12没有参与译码则每个存储单元的重复地址有              个。',
      options: ['A. 1', 'B. 4', 'C. 8', 'D. 16'],
      answer: 'D',
      analysis: '核心原理：若高位地址线未参与译码，它们取 0 或 1 都不影响片选与片内寻址，从而产生地址重叠（重复地址）。A15~A12 共计 15 − 12 + 1 = 4 根地址线未参与译码，共有 2⁴ = 16 种二进制组合，故每个物理存储单元对应 16 个重复地址。\n排错：A（全译码，0 根未参与）；B（仅 2 根未参与，或误把根数 4 直接当答案）；C（3 根未参与），故选 D。',
      examNote: '课件原题（第 6 章）：部分译码规律——k 根高位地址线未参与译码，则重复地址数为 2ᵏ 个。'
    },
    {
      id: 'ppt-mcq-20',
      chapter: '第7章',
      slideRef: '第七章 PPT Slide 22',
      type: 'mcq',
      question: '8086 CPU工作在最小模式下,当引脚M/IO为低电平,WR为低电平时,CPU(            )数据。',
      options: [
        'A. 向存储器传输',
        'B. 向I/O端口传输',
        'C. 从存储器读入',
        'D. 从I/O端口读入'
      ],
      answer: 'B',
      analysis: '核心原理：（注：PPT 正文省略上划线，对应 M/IŌ 与 WR̄。）M/IŌ = 0（低电平）代表访问 I/O 端口；WR̄ = 0（低电平有效）代表 CPU 写（输出）数据（执行 OUT 指令），合起来即向 I/O 端口传输（写入）数据。\n排错：A（需 M/IŌ=1, WR̄=0）；C（需 M/IŌ=1, RD̄=0）；D（需 M/IŌ=0, RD̄=0），故选 B。',
      examNote: '关联第 7 章 I/O 独立编址必考：M/IŌ=0 选中 I/O 空间，WR̄=0 为 OUT 写端口、RD̄=0 为 IN 读端口。'
    },
    {
      id: 'ppt-mcq-21',
      chapter: '第7章',
      slideRef: '第七章 PPT Slide 31',
      type: 'mcq',
      question: '在I/O设备的接口电路中，常用器件                   解决与数据总线的隔离问题',
      options: ['A. 译码器', 'B. 触发器', 'C. 三态缓冲器', 'D. 锁存器'],
      answer: 'C',
      analysis: '核心原理：系统数据总线为多个外设共享，若某输入外设持续把电平加在总线上会导致总线冲突。三态缓冲器（如 74LS244）在片选无效时输出呈高阻态（相当于断开），完美实现外设与数据总线的电气隔离。\n补充考点（同页 Slide 31）：输入接口电路关键器件是（三态）缓冲器；输出接口电路关键器件是锁存器。\n排错：A（用于端口地址译码产生片选）；B（一位状态存储）；D（用于输出口锁存数据），故选 C。',
      examNote: '关联第 7 章必背口诀：“输入用三态缓冲器（隔离总线），输出用锁存器（保持数据）”。'
    },
    {
      id: 'ppt-mcq-22',
      chapter: '第7章',
      slideRef: '第七章 PPT Slide 53',
      type: 'mcq',
      question: '以下哪种数据传输方式在理论上可以用于任何外设(            )。',
      options: [
        'A. 无条件数据传输',
        'B. 查询式数据传输',
        'C. 中断式数据传输',
        'D. DMA数据传输'
      ],
      answer: 'B',
      analysis: '核心原理：程序查询方式只需外设提供一个“就绪/忙”状态位，对设备速度、时序无苛刻限制，也无需专用中断控制器或 DMA 硬件，因此理论上适用于任何外设（只是对高速或实时性要求高的设备效率偏低）。\n排错：A（仅适用于随时就绪的极简外设如 LED/开关）；C（需外设及系统具备中断请求与控制硬件）；D（仅用于需成块高速传送且配备 DMAC 的外设），故选 B。',
      examNote: '关联第 7 章 4 种 I/O 控制方式对比：查询方式通用性最强，但 CPU 需要不断轮询“原地踏步”。'
    },
    {
      id: 'ppt-mcq-23',
      chapter: '第8章',
      slideRef: '第八章 PPT Slide 22',
      type: 'mcq',
      question: '中断向量的地址是                 。',
      options: [
        'A. 子程序入口地址',
        'B. 中断服务程序入口地址',
        'C. 中断服务程序入口地址的地址',
        'D. 传送数据的起始地址'
      ],
      answer: 'C',
      analysis: '核心辨析：把两层套娃拆开就绝不会错——① 中断向量 = 中断服务程序的入口地址（CS:IP）；② 中断向量的地址（即中断向量表中的存放位置 n×4）= 存放“中断服务程序入口地址”的地址（入口地址的地址）。\n排错：B 是“中断向量”本身的定义，不是“中断向量的地址”；A、D 概念无关，故选 C。',
      examNote: '第 8 章经典文字陷阱题：看清问的是“中断向量”还是“中断向量的地址”！'
    },
    {
      id: 'ppt-mcq-24',
      chapter: '第8章',
      slideRef: '第八章 PPT Slide 23',
      type: 'mcq',
      question: '根据下面所提供的某8086微机内存中的数据，判断INT  11H 中断服务程序的入口地址是                      。\n`0000:0040  B3 18 8A CC 4D F8 00 F0 - 41 F8 00 F0 C5 18 8A CC\n0000:0050  39 E7 00 F0 A0 19 8A CC - 2E E8 00 F0 D2 EF 00 F0`',
      options: [
        'A. F000:F84D',
        'B. A019:8ACC',
        'C. 00F0:4DF8',
        'D. 4DF8:00F0'
      ],
      answer: 'A',
      analysis: '分步计算：\n1. 求向量表首址：中断向量地址 = 11H × 4 = 0044H（注意这是十六进制乘法：11H = 17，17×4 = 68 = 44H）。\n2. 精准定位 4 字节：第一行从 0040H 起按字节数：0040=B3、0041=18、0042=8A、0043=CC → 故 0044H~0047H 四字节为 4D F8 00 F0。\n3. 小端序还原 CS:IP：前 2 字节（低字）为 IP：4D F8 → 低字节 4D、高字节 F8 → IP = F84DH；后 2 字节（高字）为 CS：00 F0 → 低字节 00、高字节 F0 → CS = F000H。\n4. 拼装入口地址：CS:IP = F000:F84D。\n排错：B 错取了 0054H；C 忘记字内小端序颠倒；D 既忘小端序又把 IP:CS 顺序写反，故选 A。',
      examNote: '第 8 章高频计算题必杀技：“乘 4 定位、先 IP 后 CS、字内小端倒着读”。'
    }
  );

  // ========== 第 5 批：第 25 ~ 30 题（第 9、10 章） ==========
  items.push(
    {
      id: 'ppt-mcq-25',
      chapter: '第9章',
      slideRef: '第九章 PPT Slide 24',
      type: 'mcq',
      question: '8253为可编程定时/计数器,包含有(      )计数通道。',
      options: ['A. 三个8位', 'B. 三个16位', 'C. 四个8位', 'D. 四个16位'],
      answer: 'B',
      analysis: '核心原理：Intel 8253 内部集成 3 个相互独立的 16 位减 1 计数通道（计数器 0、计数器 1、计数器 2），每个通道各有 CLK、GATE、OUT 三个引脚。\n排错：A（位宽错为 8 位）；C、D（通道数错为 4 个，4 个内部端口地址中第 4 个是公用的控制字寄存器而非计数器），故选 B。',
      examNote: '课件原题（第 9 章 8253 ）：8253 含 3 个 16 位减 1 计数器 + 1 个控制字寄存器，共占 4 个端口地址。'
    },
    {
      id: 'ppt-mcq-26',
      chapter: '第9章',
      slideRef: '第九章 PPT Slide 25',
      type: 'mcq',
      question: '当8253的控制线引脚/WR=0,A0=1,A1=1,/CS=0时,完成的工作为(      )。',
      options: [
        'A. 写计数器0',
        'B. 写计数器1',
        'C. 写计数器2',
        'D. 写控制字'
      ],
      answer: 'D',
      analysis: '核心原理：8253 片选 /CS = 0 有效时，由 A1 A0 选中 4 个内部端口：00 → 计数器 0，01 → 计数器 1，10 → 计数器 2，11 → 控制字寄存器（只写不读）。配合 /WR = 0（写有效），完成写控制字操作。\n排错：A 对应 A1A0=00；B 对应 01；C 对应 10，故选 D。',
      examNote: '课件原题（第 9 章 8253 ）：A1A0 = 11 选中控制字口，且只能写入不可读出。'
    },
    {
      id: 'ppt-mcq-27',
      chapter: '第10章',
      slideRef: '第十章 PPT Slide 13（10.2-2）',
      type: 'mcq',
      question: '10.2-2   8255A的控制信号CS=0、A1=0、A0=0、RD =0时，完成的工作是（        ）。',
      options: [
        'A. 将A口数据读入',
        'B. 将B口数据读入',
        'C. 将C口数据读入',
        'D. 将控制字寄存器数据读入'
      ],
      answer: 'A',
      analysis: '核心原理：8255A 片选 CS̄ = 0 有效时，A1 A0 编码为：00 → A 口，01 → B 口，10 → C 口，11 → 控制字寄存器（只写不读）。配合 RD̄ = 0（读有效），完成将 A 口数据读入 CPU。\n排错：B 对应 A1A0=01；C 对应 10；D 对应 11 且控制字寄存器不允许读出，故选 A。',
      examNote: '课件原题（第 10 章 8255A ）：A1A0 = 00/01/10/11 分别对应 A口 / B口 / C口 / 控制口。'
    },
    {
      id: 'ppt-mcq-28',
      chapter: '第10章',
      slideRef: '第十章 PPT Slide 21（10.2-5）',
      type: 'mcq',
      question: '10.2-5  下列数据中，(       )有可能是8255的方式选择控制字',
      options: ['A. 00H', 'B. 79H', 'C. 80H', 'D. 54H'],
      answer: 'C',
      analysis: '核心原理：8255A 的控制口共有两类控制字，依靠最高位 D7 区分：D7 = 1 为方式选择控制字（即值 ≥ 80H）；D7 = 0 为 C 口按位置位/复位控制字（值 ≤ 7FH）。\n逐项核对：A（00H=0000 0000B，D7=0）；B（79H=0111 1001B，D7=0）；C（80H=1000 0000B，D7=1，代表 A/B/C 口均为方式 0 输出）；D（54H=0101 0100B，D7=0），故选 C。',
      examNote: '课件原题（第 10 章 8255A ）：快速判断口诀——最高位 D7=1（≥80H）为方式选择控制字，D7=0（≤7FH）为 C 口置位/复位字。'
    },
    {
      id: 'ppt-mcq-29',
      chapter: '第10章',
      slideRef: '第十章 PPT Slide 48（第 1 题）',
      type: 'mcq',
      question: '8255A的A口被设定为方式2时，以下说法正确的是(     )',
      options: [
        'A. 其端口仅能作为输入口使用',
        'B. 其端口仅能作为输出口使用',
        'C. 其端口可实现双向数据传输',
        'D. 其端口仅能做不带控制信号的输入或输出口使用'
      ],
      answer: 'C',
      analysis: '核心原理：8255A 有 3 种工作方式——方式 0（基本输入/输出）、方式 1（选通单向输入/输出）、方式 2（双向选通输入/输出，仅 A 口支持），利用 C 口高 5 位（PC7~PC3）作联络信号实现 8 位双向数据传送。\n排错：A、B 属于单向方式（方式 0 或方式 1）；D 描述的是方式 0，故选 C。',
      examNote: '课件原题（第 10 章 8255A ）：8255A 仅 A 口支持方式 2（双向选通传送）。'
    },
    {
      id: 'ppt-mcq-30',
      chapter: '第10章',
      slideRef: '第十章 PPT Slide 48（第 2 题）',
      type: 'mcq',
      question: '8255A的A口工作在方式2时，B口可以工作在(     )',
      options: [
        'A. 方式0',
        'B. 方式1',
        'C. 方式2',
        'D. 方式0和方式1'
      ],
      answer: 'D',
      analysis: '核心原理：8255A 的 B 口只支持方式 0 和方式 1（绝不支持方式 2）。当 A 口工作在方式 2 时，占用 PC7~PC3 共 5 根联络线，剩余的 PC2~PC0 恰好足够给 B 口作方式 1 的 3 根联络线（或留作普通 I/O 供 B 口工作在方式 0）。因此 B 口既可以工作在方式 0，也可以工作在方式 1。\n排错：A、B 均片面遗漏了另一种可行方式；C 错在 B 口不支持方式 2，故选 D。',
      examNote: '课件原题（第 10 章 8255A ）：A 口方式 2 占 PC7~PC3，剩余 PC2~PC0 仍支持 B 口工作在方式 0 或方式 1。'
    }
  );

})(typeof window !== 'undefined' ? window : globalThis);
