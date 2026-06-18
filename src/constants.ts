import type { TopicPlanForm, IpAdaptForm } from './types';

export const EMPTY_FORM: TopicPlanForm = {
  audience: null,
  genre: [],
  core_settings: [],
  style_elements: [],
  free_idea: '',
  worldview: '',
  highlights: '',
};

export const EMPTY_IP_FORM: IpAdaptForm = {
  ip_name: '',
  ip_type: null,
  ip_material: '',
  ip_file_name: null,
  volume: null,
  parsed_summary: null,
  audience: null,
  target_market: null,
  strategy: [],
  keep_elements: [],
  focus_elements: [],
  benchmark: '',
  constraints: '',
  target_episodes: '',
  editor_note: '',
};

export const CREATION_CENTER_BRAND = {
  badge: '小飞 · AI 剧本创作',
  tagline: 'TOPIC · PLAN · CREATE',
  philosophy: '让每一次选题，都能被看见、被比较、被开写。',
  steps: [
    { no: '01', label: '填参数' },
    { no: '02', label: '选方案' },
    { no: '03', label: '开写' },
  ],
} as const;

export const TASK_TYPE_META: Record<
  'topic_planning' | 'ip_adaptation',
  {
    label: string;
    subtitle: string;
    slogan: string;
    sloganSub: string;
    submitLabel: string;
    submitHint: string;
  }
> = {
  topic_planning: {
    label: '原创选题策划',
    slogan: '三个方向，一次看清。',
    sloganSub: '从参数到方案，选题不再空想。',
    subtitle:
      '填写受众、题材与风格，AI 一次生成三套可对比的原创策划——选中即可进入故事梗概与正文流水线。',
    submitLabel: 'AI 策划',
    submitHint: '将生成 3 套策划方案供对比选择',
  },
  ip_adaptation: {
    label: 'IP 改编策划',
    slogan: '三套改编，方向立见。',
    sloganSub: '保留内核，找到最适合荧屏的表达。',
    subtitle:
      '导入 IP 材料并设定改编策略，生成三套差异化改编方案——对比选型后，一键进入项目工作台。',
    submitLabel: 'AI 改编策划',
    submitHint: '将生成 3 套改编方案供对比选择',
  },
};
