
export interface Fighter {
  Player_id: string;
  name: string;
  height: string;
  weight: string;
  reach: string;
  stance: string;
  slpm: string;
  "str_acc.": string;
  sapm: string;
  str_def: string;
  td_avg: string;
  td_acc: string;
  td_def: string;
  sub_avg: string;
  Striking: number;
  Grappling: string;
  Physical: number;
  Height: number;
  Weight: number;
  Reach: string;
  Record: string;
}

export interface Fight {
  player_id: string;
  fight_id: number;
  fighter_1: string;
  fighter_2: string;
  result: string;
  event: string;
  date: string;
  type: string;
  round: number;
  time: string;
  round_time_sec: string;
  win: string;
  finish: string;
  sLpm: string;
  atr_acc: string;
  td_avg: string;
  td_acc: string;
}

export type ViewType = 'overview' | 'fighters' | 'fights' | 'analytics';
