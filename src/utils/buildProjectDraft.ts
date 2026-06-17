import type {
  IpAdaptForm,
  IpAdaptPlan,
  ProjectDraft,
  TopicPlan,
} from '../types';
import {
  buildSynopsisDraftFromIp,
  buildSynopsisDraftFromTopic,
} from './buildSynopsisDraft';

function emptyProjectFields(): Pick<
  ProjectDraft,
  | 'characters'
  | 'charactersReady'
  | 'episodes'
  | 'episodesReady'
  | 'scriptEpisodes'
  | 'scriptReady'
  | 'activeEpisodeNo'
  | 'synopsisConfirmed'
  | 'charactersConfirmed'
  | 'episodesConfirmed'
  | 'scriptConfirmed'
> {
  return {
    characters: [],
    charactersReady: false,
    episodes: [],
    episodesReady: false,
    scriptEpisodes: [],
    scriptReady: false,
    activeEpisodeNo: 1,
    synopsisConfirmed: false,
    charactersConfirmed: false,
    episodesConfirmed: false,
    scriptConfirmed: false,
  };
}

export function buildProjectFromTopic(plan: TopicPlan): ProjectDraft {
  return {
    ...buildSynopsisDraftFromTopic(plan),
    ...emptyProjectFields(),
  };
}

export function buildProjectFromIp(plan: IpAdaptPlan, form: IpAdaptForm): ProjectDraft {
  return {
    ...buildSynopsisDraftFromIp(plan, form),
    ...emptyProjectFields(),
  };
}
