export const AUDIENCE_OPTIONS = ['男频', '女频', '全龄'] as const;

export type Audience = typeof AUDIENCE_OPTIONS[number];

export const GENRE_TREE: Record<string, string[]> = {
  玄幻仙侠: ['玄幻脑洞', '上古神话', '凡人修仙', '修仙剑道', '仙侠奇缘', '洪荒'],
  都市现代: ['都市逆袭', '豪门恩怨', '职场', '甜宠', '虐恋'],
  悬疑灵异: ['悬疑推理', '灵异恐怖', '规则怪谈'],
  历史架空: ['宫斗', '权谋', '穿书'],
  末世: ['丧尸', '废土', '囤货'],
};

export const CORE_SETTING_OPTIONS = [
  '升级流',
  '系统外挂',
  '反套路',
  '重生',
  '穿越',
  '马甲',
  '团宠',
  '大女主',
  '复仇',
  '赘婿',
] as const;

export const STYLE_ELEMENT_OPTIONS = [
  '强势碾压',
  '沙雕搞笑',
  '热血成长',
  '玩梗搞笑',
  '虐恋',
  '甜宠',
  '打脸复仇',
  '悬念',
  '情绪拉扯',
] as const;

export const MAX_GENRE = 3;
export const MAX_CORE_SETTINGS = 3;
export const MAX_STYLE_ELEMENTS = 5;
