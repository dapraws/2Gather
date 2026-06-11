export type PrizeKind = "prize" | "retry" | "quiz";

export interface PrizeSegment {
  id: string;
  label: string;
  type: PrizeKind;
}

export interface ClaimFormData {
  fullName: string;
  appleId: string;
}

export interface ClaimPayload {
  name: string;
  apple_id: string;
  prize_won: string;
  timestamp: string;
  source: string;
  quiz_result?: "correct" | "wrong" | "not_used";
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  answer: string;
}

export interface SoundControls {
  muted: boolean;
  toggleMute: () => void;
  initAudio: () => void;
  startSpinTick: () => void;
  stopSpinTick: () => void;
  playWin: () => void;
}
