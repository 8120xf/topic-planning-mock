import type { CharacterProfile, EpisodeOutline } from '../types';
import type { SynopsisFieldKey } from '../data/mockSynopsisRegen';

export interface ProjectMentionOption {
  key: string;
  label: string;
}

export const CHARACTER_MENTION_FIELDS: ProjectMentionOption[] = [
  { key: 'archetype', label: '人设标签' },
  { key: 'desire', label: '核心欲望' },
  { key: 'fear', label: '恐惧 / 软肋' },
  { key: 'relationship', label: '人物关系' },
  { key: 'hook', label: '记忆点 / 商业钩子' },
];

export const EPISODE_MENTION_FIELDS: ProjectMentionOption[] = [
  { key: 'core_event', label: '本集核心事件' },
  { key: 'opening_method', label: '开头方式' },
  { key: 'conflict_targets', label: '主要冲突对象' },
  { key: 'relationship_change', label: '人物关系变化' },
  { key: 'information_gain', label: '信息增量' },
  { key: 'ending_method', label: '结尾方式' },
  { key: 'traffic_clip', label: '投流片段' },
];

export const SCRIPT_SCENE_MENTION_FIELDS: ProjectMentionOption[] = [
  { key: 'heading', label: '场头' },
  { key: 'content', label: '场次正文' },
];

export type CharacterFieldKey = keyof Pick<
  CharacterProfile,
  'archetype' | 'desire' | 'fear' | 'relationship' | 'hook'
>;

export type EpisodeFieldKey = keyof Pick<
  EpisodeOutline,
  | 'core_event'
  | 'opening_method'
  | 'conflict_targets'
  | 'relationship_change'
  | 'information_gain'
  | 'ending_method'
  | 'traffic_clip'
>;

export type SynopsisMentionKey = SynopsisFieldKey;
