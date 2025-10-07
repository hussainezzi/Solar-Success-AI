
import React from 'react';
import { Card } from './Card';
import { LoadingSpinner } from './LoadingSpinner';

interface FeedbackInputProps {
  feedback: string;
  setFeedback: (value: string) => void;
  onAnalyze: () => void;
  isLoading: boolean;
  isAnalyzed: boolean;
}

export const FeedbackInput: React.FC<FeedbackInputProps> = ({ feedback, setFeedback, onAnalyze, isLoading, isAnalyzed }) => {
  return (
    <Card title="1. Enter Client Feedback">
      <p className="mb-4 text-solar-brown/80">Paste the raw text from your client's feedback below to begin the analysis.</p>
      <textarea
        className="w-full h-32 p-3 border-2 border-solar-brown/50 rounded-lg focus:ring-2 focus:ring-solar-gold focus:border-solar-gold outline-none transition-all"
        placeholder="e.g., 'The installation was great, but I wish we had a battery to store power for the evenings...'"
        value={feedback}
        onChange={(e) => setFeedback(e.target.value)}
        disabled={isAnalyzed}
      />
      <div className="mt-4 flex justify-end">
        <button
          onClick={onAnalyze}
          disabled={isLoading || isAnalyzed || !feedback.trim()}
          className="bg-solar-brown text-white font-bold py-3 px-6 rounded-lg hover:bg-opacity-80 transition-all duration-300 disabled:bg-gray-400 disabled:cursor-not-allowed flex items-center justify-center min-w-[150px]"
        >
          {isLoading ? <LoadingSpinner /> : (isAnalyzed ? 'Analyzed' : 'Analyze Feedback')}
        </button>
      </div>
    </Card>
  );
};
