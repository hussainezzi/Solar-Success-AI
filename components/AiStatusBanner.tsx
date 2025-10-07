
import React from 'react';
import { CheckCircleIcon, XCircleIcon } from './Icons';

interface AiStatusBannerProps {
  apiKeyExists: boolean;
}

export const AiStatusBanner: React.FC<AiStatusBannerProps> = ({ apiKeyExists }) => {
  const status = apiKeyExists 
    ? {
        text: "AI Connection Active",
        bgColor: "bg-green-200",
        textColor: "text-green-800",
        Icon: CheckCircleIcon
      }
    : {
        text: "No AI Connection: Manual Mode Enabled",
        bgColor: "bg-yellow-200",
        textColor: "text-yellow-800",
        Icon: XCircleIcon
      };

  return (
    <div className={`flex items-center justify-center p-3 mb-6 rounded-lg ${status.bgColor} ${status.textColor}`}>
      <status.Icon className="w-6 h-6 mr-3" />
      <span className="font-bold">{status.text}</span>
    </div>
  );
};
