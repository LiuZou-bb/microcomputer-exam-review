/**
 * 《微机原理与接口技术（第3版）》期末复习数据元信息与全局命名空间初始化
 * 采用纯静态全局挂载，确保双击 index.html (file://) 与 HTTP 均零 CORS 报错
 */
(function (global) {
  'use strict';

  global.MICRO_REVIEW_DATA = {
    schemaVersion: '1.0.0',
    progressStorageKey: 'micro_review_v1_progress',
    meta: {
      courseTitle: '微机原理与接口技术（第3版）期末复习系统',
      textbook: '楼顺天、周佳社、张伟涛 编著，科学出版社 第3版',
      pdfOffsetRule: 'PDF 绝对页码 = 教材印刷页码 + 12（全书恒定偏移）',
      totalChapters: 7,
      totalKnowledgePoints: 22,
      totalPptMcq: 30,
      totalBigQuestions: 7,
      lastVerifiedDate: '2026-12-05',
      errataHighlights: [
        '【图 5.16 芯片核实】第 5 章教材 P169 最小模式三总线芯片为：8284A（1片）+ 74LS373（3片，地址锁存）+ 74LS245（2片，数据收发），严禁误记为 8282/8286。',
        '【第 7 章页码前移 1 页】教材第 3 版 7.3 节 4 种 I/O 控制方式位于 P217–P220（PDF 229–232），而非口述 P218–P221。',
        '【第 1 章发展年代】按教材 P1 的四代复习（1946–1958、1959–1964、1965–1970、1971 至今）。',
        '【IN/OUT 出处核实】输入输出指令出自第 4 章 PPT Slide 38–40、第 7 章 PPT Slide 20 及教材 P30/P216/附录 A（并非教材 4.3.1 节）。',
        '【例 8-2 双版本防漏】第 8 章 PPT 例 8-2 为单片 8259A 初始化（ICW1=12H, ICW2=08H, OCW1=0F0H，重中之重）；教材 P266 例 8-2 为 INT 40H 软中断程序，底部大题专区均已收录。'
      ]
    },
    chapters: [],
    pptMcqBank: {
      title: '课件 PPT 选择题专练（30 题）',
      description: '练习课件里的 30 道选择题。可按章节、答题状态和收藏筛选，答题后查看解析。',
      stats: {
        total: 30,
        mcqCount: 30,
        judgeCount: 0,
        chapters: ['第1章', '第2章', '第3章', '第4章', '第5章', '第6章', '第7章', '第8章', '第9章', '第10章']
      },
      items: []
    },
    bigQuestions: [],
    svgRegistry: [
      { id: 'svg-twos-complement-clock', title: '补码模运算时钟原理图', chapter: 'ch01' },
      { id: 'svg-8086-biu-eu', title: '8086 CPU 内部功能结构图（BIU 与 EU 并行流水线）', chapter: 'ch02' },
      { id: 'svg-reg-split', title: '8086 通用数据寄存器 16 位拆高低 8 位示意图', chapter: 'ch02' },
      { id: 'svg-flags-16', title: 'PSW 16 位标志寄存器位图（教材图 2.5）', chapter: 'ch02' },
      { id: 'svg-pa-calc', title: '20 位物理地址左移 4 位叠加形成示意图', chapter: 'ch02' },
      { id: 'svg-little-endian', title: '小端序内存存储布局图（教材图 3.1）', chapter: 'ch03' },
      { id: 'svg-stack-push-pop', title: '堆栈高→低地址生长与【例 4.4】SP 变化过程图', chapter: 'ch04' },
      { id: 'svg-fig5-16-bus', title: '8086 最小方式系统三总线形成图（教材图 5.16）', chapter: 'ch05' },
      { id: 'svg-io-modes', title: '4 种 I/O 控制方式 CPU 参与度与并行度对比图', chapter: 'ch07' },
      { id: 'svg-interrupt-tree', title: '8086 内部中断（5 类）与外部中断（2 类）分类树', chapter: 'ch08' },
      { id: 'svg-8259a-flow', title: '8259A 内部结构与 IRR→IMR→PR→ISR→EOI 处理流程图', chapter: 'ch08' },
      { id: 'svg-bq-32bit-add', title: '32 位双字加法内存偏移与高低字 CF 进位示意', chapter: 'bq-01' },
      { id: 'svg-exp1-task5-flow', title: '16 位无符号数比较与交换流程图（CMP、JB、JMP）', chapter: 'bq-02' },
      { id: 'svg-8259a-cascade', title: '两片 8259A 级联连线图（图 8.13，PC/AT）', chapter: 'bq-05' },
      { id: 'svg-ex8-1-nesting', title: '8259A 完全嵌套中断响应与优先级抢占过程（例 8.1）', chapter: 'bq-05' }
    ]
  };
})(window);
