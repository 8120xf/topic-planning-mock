import type { Audience } from './data/topicPlanningOptions';
import type { IpType } from './data/ipAdaptationOptions';

export type TaskType = 'topic_planning' | 'ip_adaptation';

export interface TopicPlanForm {
  audience: Audience | null;
  genre: string[];
  core_settings: string[];
  style_elements: string[];
  free_idea: string;
  worldview: string;
  highlights: string;
}

export interface TopicPlan {
  id: string;
  index: number;
  title: string;
  audience: Audience;
  genre: string[];
  core_settings: string[];
  style_elements: string[];
  highlights: string;
  worldview: string;
  synopsis: string;
}

export type ChatMessage = {
  id: string;
  role: 'user' | 'assistant' | 'system';
  content: string;
};

export type AppView = 'form' | 'result' | 'chat-skip';

export interface IpAdaptForm {
  ip_name: string;
  ip_type: IpType | null;
  ip_material: string;
  ip_file_name: string | null;
  volume: string | null;
  parsed_summary: string[] | null;
  audience: Audience | null;
  target_market: string | null;
  strategy: string[];
  keep_elements: string[];
  focus_elements: string[];
  benchmark: string;
  constraints: string;
  target_episodes: string;
  editor_note: string;
}

export interface IpAdaptPlan {
  id: string;
  index: number;
  title: string;
  audience: Audience;
  strategy: string[];
  keep_elements: string[];
  positioning: string;
  core_changes: string;
  mainline: string;
  first_ten_episodes: string;
  risks: string;
}

export interface SynopsisDraft {
  taskType: TaskType;
  planIndex: number;
  title: string;
  audience: Audience;
  tags: string[];
  highlights: string;
  worldview: string;
  synopsis: string;
  positioning?: string;
  core_changes?: string;
  mainline?: string;
  first_ten_episodes?: string;
  risks?: string;
  sourceLabel: string;
}

export type ProjectTab = 'synopsis' | 'characters' | 'episodes' | 'script';

export interface CharacterProfile {
  id: string;
  name: string;
  role: string;
  archetype: string;
  desire: string;
  fear: string;
  relationship: string;
  hook: string;
}

export interface EpisodeOutline {
  id: string;
  episodeNo: number;
  title: string;
  core_event: string;
  opening_method: string;
  conflict_targets: string;
  relationship_change: string;
  information_gain: string;
  ending_method: string;
  traffic_clip: string;
}

export interface ScriptScene {
  id: string;
  sceneNo: string;
  heading: string;
  content: string;
}

export interface ScriptEpisode {
  episodeNo: number;
  title: string;
  scenes: ScriptScene[];
}

export interface ProjectDraft extends SynopsisDraft {
  characters: CharacterProfile[];
  charactersReady: boolean;
  episodes: EpisodeOutline[];
  episodesReady: boolean;
  scriptEpisodes: ScriptEpisode[];
  scriptReady: boolean;
  activeEpisodeNo: number;
  synopsisConfirmed: boolean;
  charactersConfirmed: boolean;
  episodesConfirmed: boolean;
  scriptConfirmed: boolean;
}
