export interface Player {
  id: number;
  player_name: string;
  position: string;
  games: number;
  at_bat: number;
  runs: number;
  hits: number;
  doubles: number;
  triples: number;
  home_runs: number;
  rbi: number;
  walks: number;
  strikeouts: number;
  stolen_bases: number;
  caught_stealing: number;
  avg: number;
  obp: number;
  slg: number;
  ops: number;
  description?: string | null;
  created_at: string;
}

