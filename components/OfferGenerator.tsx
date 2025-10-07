
import React from 'react';
import type { UpgradeOffer } from '../types';
import { Card } from './Card';
import { LoadingSpinner } from './LoadingSpinner';

interface OfferGeneratorProps {
  onGenerateOffer: () => void;
  offer: UpgradeOffer | null;
  isLoading: boolean;
  isAnalyzed: boolean;
}

export const OfferGenerator: React.FC<OfferGeneratorProps> = ({ onGenerateOffer, offer, isLoading, isAnalyzed }) => {
  return (
    <Card title="4. Generate Custom Offer">
      {!offer && (
        <div className="text-center">
            <p className="mb-4 text-solar-brown/80">Once you've selected the desired upgrades, generate a personalized offer for the client.</p>
          <button
            onClick={onGenerateOffer}
            disabled={isLoading || !isAnalyzed}
            className="bg-solar-gold text-solar-brown font-bold py-3 px-8 rounded-lg hover:brightness-105 transition-all duration-300 disabled:bg-gray-400 disabled:text-white disabled:cursor-not-allowed flex items-center justify-center min-w-[200px] mx-auto"
          >
            {isLoading ? <LoadingSpinner /> : 'Generate Offer'}
          </button>
        </div>
      )}
      {offer && !isLoading && (
        <div className="space-y-4">
            <div className="aspect-video bg-gray-200 rounded-lg overflow-hidden flex items-center justify-center">
                <img src={offer.imageUrl} alt="Offer visualization" className="w-full h-full object-cover" />
            </div>
            <div>
                <h3 className="text-xl font-bold text-solar-brown">{offer.title}</h3>
                <p className="mt-2 text-solar-brown/90 whitespace-pre-wrap">{offer.description}</p>
            </div>
        </div>
      )}
      {isLoading && offer && (
           <div className="flex flex-col items-center justify-center h-full min-h-[200px]">
           <LoadingSpinner className="w-12 h-12" />
           <p className="mt-4 text-lg">Generating personalized offer...</p>
         </div>
      )}
    </Card>
  );
};
