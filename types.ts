export enum InterpretationMode {
  ORACLE = 'ORACLE', // 解签 (Culture focused)
  THERAPIST = 'THERAPIST', // 问心 (Science focused)
}

export interface ScientificAnalysis {
  emotionalState: string; // 情绪状态
  subconsciousProjection: string; // 潜意识投射
  psychologicalAdvice: string; // 心理建议
  keywords: string[]; // 关键词
}

export interface CulturalAnalysis {
  omen: string; // 吉凶 (e.g., "中吉")
  interpretation: string; // 周公解梦/易经解释
  fiveElements: string; // 五行分析
  poem: string; // 签文/诗句
}

export interface DreamResponse {
  scientific: ScientificAnalysis;
  cultural: CulturalAnalysis;
  summary: string; // Short summary for the card
}

export interface DreamHistoryItem {
  id: string;
  timestamp: number;
  dreamText: string;
  response: DreamResponse;
}