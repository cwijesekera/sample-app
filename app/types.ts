export interface HistoryItem {
  date: string;
  description: Severity;
  score: number;
  timestamp: string;
}

export type Severity = "very low" | "low" | "moderate" | "high" | "very high"