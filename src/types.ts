export type GameType = 'powerball' | 'lotto';

export interface DrawDate {
  label: string;
  tag: string;
  dateString: string;
  isoDate: string;
}

export interface GeneratedGame {
  gameNumber: number;
  mainNumbers: number[];
  bonusNumber: number | null;
  confidenceScore: number;
  confidenceLabel: string;
}
