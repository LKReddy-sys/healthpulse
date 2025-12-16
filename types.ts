export enum AppRoute {
  HOME = 'HOME',
  CALCULATORS = 'CALCULATORS',
  TESTS = 'TESTS',
  AI_ASSISTANT = 'AI_ASSISTANT'
}

export interface CalculatorResult {
  label: string;
  value: string;
  category?: 'good' | 'warning' | 'bad' | 'neutral';
  description?: string;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  isError?: boolean;
}

export enum BreathState {
  IDLE = 'IDLE',
  INHALE = 'INHALE',
  HOLD = 'HOLD',
  EXHALE = 'EXHALE'
}

export interface ReactionTestState {
  gameState: 'waiting' | 'ready' | 'go' | 'finished' | 'early';
  startTime: number;
  reactionTime: number | null;
}
