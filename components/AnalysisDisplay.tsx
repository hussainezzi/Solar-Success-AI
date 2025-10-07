
import React from 'react';
import type { Sentiment, SentimentAnalysis } from '../types';
import { Card } from './Card';
import { LoadingSpinner } from './LoadingSpinner';
import { CheckCircleIcon, XCircleIcon, MinusCircleIcon } from './Icons';
import { MANUAL_CARDS } from '../constants';

interface AnalysisDisplayProps {
  sentiment: SentimentAnalysis | null;
  cardUrl: string;
  isLoading: boolean;
  apiKeyExists: boolean;
  setSentiment: (sentiment: SentimentAnalysis) => void;
  setCardUrl: (url: string) => void;
}

const sentimentIcons: Record<Sentiment, React.FC<React.SVGProps<SVGSVGElement>>> = {
    positive: CheckCircleIcon,
    negative: XCircleIcon,
    neutral: MinusCircleIcon,
};

const sentimentColors: Record<Sentiment, string> = {
    positive: 'text-green-600',
    negative: 'text-red-600',
    neutral: 'text-gray-600',
}

export const AnalysisDisplay: React.FC<AnalysisDisplayProps> = ({ sentiment, cardUrl, isLoading, apiKeyExists, setSentiment, setCardUrl }) => {

  const handleManualSentimentChange = (newSentiment: Sentiment) => {
    if (sentiment) {
      setSentiment({ ...sentiment, sentiment: newSentiment });
      setCardUrl(MANUAL_CARDS[newSentiment]);
    }
  };

  const SentimentIcon = sentiment ? sentimentIcons[sentiment.sentiment] : MinusCircleIcon;

  return (
    <Card title="2. Feedback Analysis">
      {isLoading ? (
        <div className="flex flex-col items-center justify-center h-full min-h-[300px]">
          <LoadingSpinner className="w-12 h-12" />
          <p className="mt-4 text-lg">AI is analyzing feedback...</p>
        </div>
      ) : sentiment && (
        <div className="space-y-4">
          <div>
            <h3 className="font-bold text-lg">Sentiment</h3>
            <div className={`flex items-center gap-2 p-2 rounded-lg mt-1 ${sentimentColors[sentiment.sentiment].replace('text-', 'bg-').replace('-600', '-100')}`}>
                <SentimentIcon className={`w-8 h-8 ${sentimentColors[sentiment.sentiment]}`} />
                <span className={`text-xl font-bold capitalize ${sentimentColors[sentiment.sentiment]}`}>
                    {sentiment.sentiment}
                </span>
                {apiKeyExists && <span className="text-sm font-mono ml-auto">Score: {sentiment.score.toFixed(2)}</span>}
            </div>
            {apiKeyExists && <p className="text-sm mt-2 text-solar-brown/80 italic">"{sentiment.reason}"</p>}
          </div>

          {!apiKeyExists && (
            <div className="p-3 bg-yellow-100 border border-yellow-300 rounded-lg">
              <p className="text-sm text-yellow-800 font-semibold mb-2">Manual Sentiment Selection:</p>
              <div className="flex gap-2">
                {(['positive', 'neutral', 'negative'] as Sentiment[]).map(s => (
                  <button key={s} onClick={() => handleManualSentimentChange(s)} className={`px-3 py-1 text-sm rounded-full capitalize transition-colors ${sentiment.sentiment === s ? 'bg-solar-brown text-white' : 'bg-white hover:bg-gray-100'}`}>
                    {s}
                  </button>
                ))}
              </div>
            </div>
          )}

          <div>
            <h3 className="font-bold text-lg mb-2">Personalized Response Card</h3>
            <div className="aspect-video bg-gray-200 rounded-lg overflow-hidden flex items-center justify-center">
              {cardUrl ? (
                <img src={cardUrl} alt="Personalized response card" className="w-full h-full object-cover" />
              ) : (
                <p className="text-gray-500">Card will appear here</p>
              )}
            </div>
          </div>
        </div>
      )}
    </Card>
  );
};
