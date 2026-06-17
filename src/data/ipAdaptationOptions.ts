export const IP_TYPE_OPTIONS = [
  '网文',
  '漫画',
  '游戏',
  '影视',
  '短剧',
  '其他',
] as const;

export type IpType = typeof IP_TYPE_OPTIONS[number];

export const TARGET_MARKET_OPTIONS = [
  '国内短剧',
  '出海短剧',
  '长剧改编',
  '动画改编',
] as const;

export const ADAPTATION_STRATEGY_OPTIONS = [
  '忠实改编',
  '魔改人设',
  '性转改编',
  '时代置换',
  '只取内核',
  '双线并行',
  '压缩主线',
] as const;

export const KEEP_ELEMENT_OPTIONS = [
  '核心人设',
  '名场面',
  '经典台词',
  '世界观框架',
  '感情线',
  '反派设定',
  '结局走向',
] as const;

export const ADAPTATION_FOCUS_OPTIONS = [
  '强开场',
  '付费点前置',
  '甜虐比拉高',
  '集数压缩',
  '群像配角',
  '悬念钩子',
  '情绪拉扯',
  '打脸爽感',
] as const;

export const VOLUME_OPTIONS = [
  '50 万字以内',
  '50–200 万字',
  '200 万字以上',
  '已完结',
  '连载中',
] as const;

export const MAX_STRATEGY = 2;
export const MAX_KEEP = 4;
export const MAX_FOCUS = 5;
