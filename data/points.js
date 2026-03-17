const points = [
  {
    id: 'p1',
    title: '点位 1：巷口的序章',
    shortTitle: '巷口',
    x: 12,
    y: 70,
    unlocked: true,
    nextId: 'p2',
    elfName: '巷仔灵',
    coverImage: '/assets/elf.png',
    story: [
      '你来到街区入口，风从旧招牌之间穿过，像是在提醒你，这里藏着一段还没讲完的故事。',
      '巷仔灵从墙边探出头，说第一站不只是打卡，而是学会用脚步感受这条街的呼吸。',
      '它请你抬头看看招牌、低头看看路砖，把这条街当成一本会发声的书。'
    ],
    hasAr: true
  },
  {
    id: 'p2',
    title: '点位 2：旧书铺门前',
    shortTitle: '书铺',
    x: 24,
    y: 52,
    unlocked: false,
    nextId: 'p3',
    elfName: '巷仔灵',
    coverImage: '/assets/elf.png',
    story: [
      '第二站是一间旧书铺门前，玻璃上映着晨光，也映着匆匆经过的人。',
      '巷仔灵说，很多故事都不是写在纸上，而是写在每天停留的人群里。',
      '你听见门铃轻轻响了一下，像是街区在对今天的访客点头。'
    ],
    hasAr: false
  },
  {
    id: 'p3',
    title: '点位 3：转角咖啡窗',
    shortTitle: '咖啡窗',
    x: 40,
    y: 32,
    unlocked: false,
    nextId: 'p4',
    elfName: '巷仔灵',
    coverImage: '/assets/elf.png',
    story: [
      '转角的咖啡窗旁总有人停下脚步，因为这里能看见街区最温柔的光线。',
      '巷仔灵告诉你，街区剧情不只是历史，也是今天仍在发生的日常。',
      '你闻到一阵咖啡香，像是有人把新的章节悄悄翻开。'
    ],
    hasAr: true
  },
  {
    id: 'p4',
    title: '点位 4：砖墙小院',
    shortTitle: '砖墙院',
    x: 57,
    y: 44,
    unlocked: false,
    nextId: 'p5',
    elfName: '巷仔灵',
    coverImage: '/assets/elf.png',
    story: [
      '你走进一面砖墙围起的小院，脚步声一下子变得安静。',
      '巷仔灵说，这里像街区的心脏，很多旧时光都在这里沉淀下来。',
      '风从树影里穿过，墙上的斑驳像一张被时间温柔揉皱的地图。'
    ],
    hasAr: false
  },
  {
    id: 'p5',
    title: '点位 5：手作摊位',
    shortTitle: '手作摊',
    x: 62,
    y: 63,
    unlocked: false,
    nextId: 'p6',
    elfName: '巷仔灵',
    coverImage: '/assets/elf.png',
    story: [
      '手作摊前摆着木头、布料和一些细小又认真的心思。',
      '巷仔灵说，街区真正迷人的地方，是每个人都留下过一点点自己的手感。',
      '你发现这些细节并不喧闹，却让整条街有了独特的温度。'
    ],
    hasAr: true
  },
  {
    id: 'p6',
    title: '点位 6：小广场长椅',
    shortTitle: '长椅',
    x: 74,
    y: 28,
    unlocked: false,
    nextId: 'p7',
    elfName: '巷仔灵',
    coverImage: '/assets/elf.png',
    story: [
      '小广场的长椅边，人来人往，但总有人愿意为一段风景坐上几分钟。',
      '巷仔灵提醒你，导览不只是前进，有时停下来才会听见更多。',
      '阳光落在长椅背上，你感觉这条街正在慢慢把自己交给你认识。'
    ],
    hasAr: false
  },
  {
    id: 'p7',
    title: '点位 7：老树与路灯',
    shortTitle: '老树',
    x: 84,
    y: 50,
    unlocked: false,
    nextId: 'p8',
    elfName: '巷仔灵',
    coverImage: '/assets/elf.png',
    story: [
      '一棵老树和一盏路灯站在路边，像这条街最忠实的守望者。',
      '巷仔灵说，街区会被记住，往往不是因为宏大，而是因为这些一直都在的小事物。',
      '你摸了摸树皮，突然理解了这趟导览为什么要一步一步解锁。'
    ],
    hasAr: true
  },
  {
    id: 'p8',
    title: '点位 8：终章观景台',
    shortTitle: '终章',
    x: 88,
    y: 74,
    unlocked: false,
    nextId: '',
    elfName: '巷仔灵',
    coverImage: '/assets/elf.png',
    story: [
      '你来到最后一站，回望整条街时，前面的点位像一串已经亮起的灯。',
      '巷仔灵笑着说，真正被解锁的不是地图，而是你和这条街之间的连接。',
      '这段街区剧情先告一段落，但下次再来时，也许又会有新的故事等你触发。'
    ],
    hasAr: true
  }
];

function getPointById(pointId) {
  return points.find(function(item) {
    return item.id === pointId;
  });
}

module.exports = {
  points,
  getPointById
};
