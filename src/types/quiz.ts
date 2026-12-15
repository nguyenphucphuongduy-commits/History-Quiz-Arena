export type GameMode =
  | 'mcq'
  | 'true_false'
  | 'essay_cloze'
  | 'practice_mcq'
  | 'practice_tf';

export type TimerOption = 15 | 20 | 30 | 45 | 0; // 0 = unlimited

export type Screen =
  | 'home'
  | 'playing_mcq'
  | 'playing_tf'
  | 'playing_essay'
  | 'results';

export interface McqOption {
  originalIndex: number;
  text: string;
  isCorrect: boolean;
}

export interface McqQuestion {
  id: number;
  question: string;
  options: [string, string, string, string];
  correctIndex: number; // 0..3 matching options above
  topic: string;
}

export interface ShuffledMcqQuestion {
  id: number;
  question: string;
  topic: string;
  options: McqOption[];
  correctDisplayIndex: number;
}

export interface TrueFalseStatement {
  label: 'a' | 'b' | 'c' | 'd';
  text: string;
  isTrue: boolean;
}

export interface TrueFalseQuestion {
  id: number;
  sourceText: string;
  sourceRef: string;
  topic: string;
  statements: [
    TrueFalseStatement,
    TrueFalseStatement,
    TrueFalseStatement,
    TrueFalseStatement,
  ];
}

export interface McqAnswerRecord {
  questionId: number;
  questionText: string;
  topic: string;
  selectedOptionText: string | null; // null if timed out
  selectedDisplayIndex: number | null;
  correctOptionText: string;
  correctDisplayIndex: number;
  isCorrect: boolean;
  timedOut: boolean;
  xpEarned: number;
  comboBonus: number;
  shuffledOptions: McqOption[];
}

export interface TfStatementRecord {
  questionId: number;
  statementLabel: 'a' | 'b' | 'c' | 'd';
  statementText: string;
  selectedValue: boolean | null;
  correctValue: boolean;
  isCorrect: boolean;
  xpEarned: number;
  comboBonus: number;
}

export interface EssayBlank {
  id: string;
  answer: string;
  acceptedAnswers: string[];
  hint: string;
  placeholder?: string;
}

export type EssaySegment =
  | { type: 'text'; value: string }
  | { type: 'blank'; blankId: string };

export interface EssaySection {
  heading: string;
  segments: EssaySegment[];
}

export interface EssayClozeQuestion {
  id: number;
  title: string;
  prompt: string;
  topic: string;
  blanks: EssayBlank[];
  sections: EssaySection[];
}

export interface EssayBlankRecord {
  questionId: number;
  questionTitle: string;
  blankId: string;
  userInput: string;
  correctAnswer: string;
  isCorrect: boolean;
  xpEarned: number;
  comboBonus: number;
}

export interface RunSummary {
  mode: GameMode;
  isRetryRun: boolean;
  totalItems: number;
  correctCount: number;
  wrongCount: number;
  accuracy: number;
  totalXpEarned: number;
  comboBonusTotal: number;
  bestStreak: number;
  durationSeconds: number;
  levelBefore: number;
  levelAfter: number;
  mcqRecords: McqAnswerRecord[];
  tfRecords: TfStatementRecord[];
  essayRecords?: EssayBlankRecord[];
  finishedAt: number;
}

export interface PlayerSettings {
  soundEnabled: boolean;
  effectsEnabled: boolean;
  defaultTimer: TimerOption;
}

export interface RunHistoryItem {
  id: string;
  mode: GameMode;
  accuracy: number;
  correctCount: number;
  totalItems: number;
  xpEarned: number;
  durationSeconds: number;
  finishedAt: number;
}

export interface PlayerProfile {
  totalXp: number;
  totalGamesPlayed: number;
  totalCorrect: number;
  totalAnswered: number;
  bestStreakAllTime: number;
  history: RunHistoryItem[];
  settings: PlayerSettings;
}

export interface LevelInfo {
  level: number;
  title: string;
  currentLevelXp: number;
  nextLevelXp: number;
  xpIntoLevel: number;
  xpNeededForNext: number;
  progressPercent: number;
}
