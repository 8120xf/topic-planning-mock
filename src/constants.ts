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

export const TASK_TYPE_META: Record<
  'topic_planning' | 'ip_adaptation',
  { label: string; subtitle: string; submitLabel: string; submitHint: string }
> = {
  topic_planning: {
    label: '原创选题策划',
    subtitle: '填写参数，生成三套可对比的原创剧本策划方案',
    submitLabel: 'AI 策划',
    submitHint: '将生成 3 套策划方案供对比选择',
  },
  ip_adaptation: {
    label: 'IP 改编策划',
    subtitle: '导入 IP 材料并设定改编方向，生成三套改编方案',
    submitLabel: 'AI 改编策划',
    submitHint: '将生成 3 套改编方案供对比选择',
  },
};
