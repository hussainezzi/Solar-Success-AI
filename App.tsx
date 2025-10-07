import React, { useState, useEffect, useCallback } from 'react';
import { analyzeSentimentAndOpportunities, generatePersonalizedImage, generateUpgradeOffer } from './services/geminiService';
import type { SentimentAnalysis, UpgradeOffer, LoadingStates } from './types';
import { AiStatusBanner } from './components/AiStatusBanner';
import { FeedbackInput } from './components/FeedbackInput';
import { AnalysisDisplay } from './components/AnalysisDisplay';
import { UpgradeOpportunities } from './components/UpgradeOpportunities';
import { OfferGenerator } from './components/OfferGenerator';
import { MANUAL_CARDS, MANUAL_UPGRADES } from './constants';
import { SunIcon } from './components/Icons';
import { Workflow } from './components/Workflow';

const App: React.FC = () => {
  const [apiKeyExists, setApiKeyExists] = useState(false);
  const [feedback, setFeedback] = useState('');
  const [sentiment, setSentiment] = useState<SentimentAnalysis | null>(null);
  const [cardUrl, setCardUrl] = useState<string>('');
  const [opportunities, setOpportunities] = useState<string[]>([]);
  const [selectedOpportunities, setSelectedOpportunities] = useState<string[]>([]);
  const [offer, setOffer] = useState<UpgradeOffer | null>(null);
  const [loading, setLoading] = useState<LoadingStates>({
    analysis: false,
    card: false,
    offer: false
  });
  const [step, setStep] = useState(1);

  useEffect(() => {
    setApiKeyExists(!!process.env.API_KEY);
  }, []);

  const handleReset = () => {
    setFeedback('');
    setSentiment(null);
    setCardUrl('');
    setOpportunities([]);
    setSelectedOpportunities([]);
    setOffer(null);
    setLoading({ analysis: false, card: false, offer: false });
    setStep(1);
  };

  const handleAnalyze = useCallback(async () => {
    if (!feedback.trim()) return;

    setStep(2);
    setLoading({ analysis: true, card: true, offer: false });

    if (apiKeyExists) {
      try {
        const analysisResult = await analyzeSentimentAndOpportunities(feedback);
        setSentiment(analysisResult.sentiment);
        setOpportunities(analysisResult.opportunities);
        setSelectedOpportunities(analysisResult.opportunities);
        
        const imageUrl = await generatePersonalizedImage(analysisResult.sentiment.sentiment, feedback);
        setCardUrl(imageUrl);
      } catch (error) {
        console.error("AI analysis failed:", error);
        alert("An error occurred with the AI analysis. Please try again or proceed manually.");
        // Fallback to manual mode on error
        setSentiment({ sentiment: 'neutral', score: 0, reason: 'AI Error, please categorize manually.' });
        setOpportunities(MANUAL_UPGRADES);
        setSelectedOpportunities([]);
      } finally {
        setLoading({ analysis: false, card: false, offer: false });
      }
    } else {
      // Manual mode simulation
      setTimeout(() => {
        setSentiment({ sentiment: 'neutral', score: 0, reason: 'Manual Mode: Please select a sentiment.' });
        setCardUrl(MANUAL_CARDS.neutral);
        setOpportunities(MANUAL_UPGRADES);
        setLoading({ analysis: false, card: false, offer: false });
      }, 1000);
    }
  }, [feedback, apiKeyExists]);

  const handleGenerateOffer = useCallback(async () => {
    if (selectedOpportunities.length === 0) {
      alert("Please select at least one upgrade opportunity.");
      return;
    }
    setStep(4); // Corresponds to the "Offer" step
    setLoading(prev => ({ ...prev, offer: true }));

    if (apiKeyExists) {
      try {
        const offerResult = await generateUpgradeOffer(selectedOpportunities, feedback);
        setOffer(offerResult);
      } catch (error) {
        console.error("AI offer generation failed:", error);
        alert("An error occurred with AI offer generation. Please try again.");
        setOffer(null); // Clear previous offer if generation fails
      } finally {
        setLoading(prev => ({ ...prev, offer: false }));
      }
    } else {
      // Manual offer generation
      setTimeout(() => {
        const manualOfferText = `Hello, \n\nThank you for your feedback! Based on your system, we'd like to offer you a special on the following upgrades: ${selectedOpportunities.join(', ')}.\n\nPlease contact us for a personalized quote.`;
        setOffer({
          title: "Special Upgrade Offer",
          description: manualOfferText,
          imageUrl: 'https://picsum.photos/seed/solarsystem/600/400'
        });
        setLoading(prev => ({ ...prev, offer: false }));
      }, 1000);
    }
  }, [selectedOpportunities, feedback, apiKeyExists]);

  const onOpportunitiesConfirmed = () => {
      if (selectedOpportunities.length === 0) {
          alert("Please select at least one upgrade opportunity to proceed.");
          return;
      }
      setStep(4); // Move to the offer generation view
  }


  return (
    <div className="min-h-screen bg-solar-green-light text-solar-brown font-comfortaa p-4 sm:p-6 lg:p-8">
      <div className="max-w-5xl mx-auto">
        <header className="text-center mb-12">
          <div className="flex items-center justify-center gap-4">
            <SunIcon className="w-12 h-12 text-solar-gold" />
            <h1 className="text-4xl md:text-5xl font-bold text-solar-brown">Solar Success AI</h1>
          </div>
          <p className="mt-2 text-lg mb-8">Turn Client Feedback into Golden Opportunities</p>
          <Workflow currentStep={step} />
        </header>
        
        <AiStatusBanner apiKeyExists={apiKeyExists} />

        <main className="space-y-8">
          <FeedbackInput
            feedback={feedback}
            setFeedback={setFeedback}
            onAnalyze={handleAnalyze}
            isLoading={loading.analysis}
            isAnalyzed={step > 1}
          />

          {step >= 2 && (
            <div className="grid md:grid-cols-2 gap-8">
              <AnalysisDisplay
                sentiment={sentiment}
                cardUrl={cardUrl}
                isLoading={loading.card || loading.analysis}
                apiKeyExists={apiKeyExists}
                setSentiment={setSentiment}
                setCardUrl={setCardUrl}
              />
              <UpgradeOpportunities
                opportunities={opportunities}
                selectedOpportunities={selectedOpportunities}
                setSelectedOpportunities={setSelectedOpportunities}
                isLoading={loading.analysis}
                apiKeyExists={apiKeyExists}
                onConfirm={() => setStep(3)}
              />
            </div>
          )}

          {step >= 3 && (
            <OfferGenerator
              onGenerateOffer={handleGenerateOffer}
              offer={offer}
              isLoading={loading.offer}
              isAnalyzed={step > 1}
            />
          )}

          {step > 1 && (
            <div className="text-center mt-8">
              <button
                onClick={handleReset}
                className="bg-solar-brown text-white font-bold py-2 px-6 rounded-lg hover:bg-opacity-80 transition-colors duration-300"
              >
                Start New Analysis
              </button>
            </div>
          )}
        </main>
      </div>
    </div>
  );
};

export default App;