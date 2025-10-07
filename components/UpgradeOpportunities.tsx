import React from 'react';
import { Card } from './Card';
import { LoadingSpinner } from './LoadingSpinner';

interface UpgradeOpportunitiesProps {
  opportunities: string[];
  selectedOpportunities: string[];
  setSelectedOpportunities: (opportunities: string[]) => void;
  isLoading: boolean;
  apiKeyExists: boolean;
  onConfirm: () => void;
}

export const UpgradeOpportunities: React.FC<UpgradeOpportunitiesProps> = ({
  opportunities,
  selectedOpportunities,
  setSelectedOpportunities,
  isLoading,
  apiKeyExists,
  onConfirm,
}) => {
  const handleToggleOpportunity = (opp: string) => {
    if (selectedOpportunities.includes(opp)) {
      setSelectedOpportunities(selectedOpportunities.filter(item => item !== opp));
    } else {
      setSelectedOpportunities([...selectedOpportunities, opp]);
    }
  };

  return (
    <Card title="3. Upgrade Opportunities">
      {isLoading ? (
        <div className="flex flex-col items-center justify-center h-full min-h-[300px]">
          <LoadingSpinner className="w-12 h-12" />
          <p className="mt-4 text-lg">Identifying opportunities...</p>
        </div>
      ) : opportunities.length > 0 ? (
        <div className="space-y-3">
          <p className="text-sm text-solar-brown/80">
            {apiKeyExists 
              ? "AI has identified the following potential upgrades. Select which to include in the offer."
              : "Select potential upgrades from the list below to include in the offer."
            }
          </p>
          {opportunities.map((opp) => (
            <label key={opp} className="flex items-center p-3 bg-white rounded-lg cursor-pointer hover:bg-solar-green-light/50 transition-colors">
              <input
                type="checkbox"
                className="h-5 w-5 rounded border-gray-300 text-solar-brown focus:ring-solar-gold"
                checked={selectedOpportunities.includes(opp)}
                onChange={() => handleToggleOpportunity(opp)}
              />
              <span className="ml-3 text-solar-brown font-semibold">{opp}</span>
            </label>
          ))}
        </div>
      ) : (
        <p className="text-solar-brown/80">No specific upgrade opportunities were identified from this feedback.</p>
      )}
    </Card>
  );
};