
export type Sentiment = 'positive' | 'negative' | 'neutral';

export interface SentimentAnalysis {
  sentiment: Sentiment;
  score: number;
  reason: string;
}

export interface UpgradeOffer {
  title: string;
  description: string;
  imageUrl: string;
}

export interface LoadingStates {
  analysis: boolean;
  card: boolean;
  offer: boolean;
}
