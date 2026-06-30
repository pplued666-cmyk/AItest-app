import { Question } from './types';

export const questions: Question[] = [
  {
    id: 1,
    text: "你第一次认识 AI 时，是因为？",
    options: [
      { value: 'A', text: "凑巧一件事，想听“客观意见”", scoreType: "判官" },
      { value: 'B', text: "想搞清楚最时髦的来龙去脉", scoreType: "学者" },
      { value: 'C', text: "有件事拖了很久，想让 AI 帮忙搞定", scoreType: "掌柜" },
      { value: 'D', text: "东西看着累，需要马上出结果", scoreType: "国王" }
    ]
  },
  {
    id: 2,
    text: "你通常在什么时候打开 AI?",
    options: [
      { value: 'A', text: "情绪有点乱，想理清楚一件事", scoreType: "判官" },
      { value: 'B', text: "有任务，想要一个直接的方案", scoreType: "国王" },
      { value: 'C', text: "看到什么，想立刻弄明白", scoreType: "学者" },
      { value: 'D', text: "无聊，看看它今天能做出什么活", scoreType: "乐子人" }
    ]
  },
  {
    id: 3,
    text: "AI 给了个答案，感觉哪里不对，你会？",
    options: [
      { value: 'A', text: "继续聊，让它说得更真切些", scoreType: "判官" },
      { value: 'B', text: "直接问“这数据哪来的”", scoreType: "质检员" },
      { value: 'C', text: "挨个问法，让它重来一遍", scoreType: "掌柜" },
      { value: 'D', text: "发个表情包回应，它也回应你", scoreType: "懂王" }
    ]
  },
  {
    id: 4,
    text: "让 AI 帮你写东西，出来不满意，你会怎么做？",
    options: [
      { value: 'A', text: "告诉它哪里不对，重新来", scoreType: "国王" },
      { value: 'B', text: "让它多出几版，我来挑", scoreType: "掌柜" },
      { value: 'C', text: "自己改，改成脑子里那个感觉", scoreType: "艺术家" },
      { value: 'D', text: "重新描述一遍，说得更简单", scoreType: "懂王" }
    ]
  },
  {
    id: 5,
    text: "你用 AI 最在意的是？",
    options: [
      { value: 'A', text: "它有没有真的理解我的处境", scoreType: "判官" },
      { value: 'B', text: "结论准不准，有没有依据", scoreType: "质检员" },
      { value: 'C', text: "够没够省时间和精力", scoreType: "掌柜" },
      { value: 'D', text: "出来的东西能不能有惊喜", scoreType: "艺术家" }
    ]
  },
  {
    id: 6,
    text: "朋友问“这是 AI 写的吗”，你？",
    options: [
      { value: 'A', text: "说是，然后解释你修改了哪些地方", scoreType: "懂王" },
      { value: 'B', text: "反问“有什么问题吗”", scoreType: "艺术家" },
      { value: 'C', text: "承认，顺带分享你怎么调出来的", scoreType: "质检员" },
      { value: 'D', text: "发个表情包回应，说明问题", scoreType: "乐子人" }
    ]
  },
  {
    id: 7,
    text: "刷到“AI 颠覆某行业”的新闻，你第一反应？",
    options: [
      { value: 'A', text: "发给朋友，问大家怎么看", scoreType: "乐子人" },
      { value: 'B', text: "点进去，看数据支不支持这个说法", scoreType: "质检员" },
      { value: 'C', text: "想想自己有没有可以省力的地方", scoreType: "掌柜" },
      { value: 'D', text: "凉夜萌生一个关于 AI 的有趣脑洞", scoreType: "艺术家" }
    ]
  },
  {
    id: 8,
    text: "你怎么跟别人安利 AI?",
    options: [
      { value: 'A', text: "“用了真香，创意爆棚”", scoreType: "艺术家" },
      { value: 'B', text: "“挺好用的，就是要自己核实一下”", scoreType: "质检员" },
      { value: 'C', text: "“很多重复事丢给它就行了”", scoreType: "掌柜" },
      { value: 'D', text: "“你知道它还能干这个吗……”", scoreType: "乐子人" }
    ]
  },
  {
    id: 9,
    text: "如果 AI 是你的工作搭档，你最管它要？",
    options: [
      { value: 'A', text: "帮忙理清思路，说出你说不清的话", scoreType: "判官" },
      { value: 'B', text: "什么都知晓，有问必答", scoreType: "学者" },
      { value: 'C', text: "把重复的事全接管下", scoreType: "掌柜" },
      { value: 'D', text: "陪你一起想方案，带来新角度", scoreType: "乐子人" }
    ]
  },
  {
    id: 10,
    text: "深度体验了一天关于 AI 的有趣内容，你最可能？",
    options: [
      { value: 'A', text: "截图存下来，感觉以后能得上", scoreType: "掌柜" },
      { value: 'B', text: "打开 AI，顺着这个话题更深一点", scoreType: "学者" },
      { value: 'C', text: "发给朋友，“你琢磨一下……”", scoreType: "乐子人" },
      { value: 'D', text: "自己动手试试，比做什么都快", scoreType: "艺术家" }
    ]
  }
];
