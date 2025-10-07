
import React from 'react';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  title: string;
}

export const Card: React.FC<CardProps> = ({ children, className, title }) => {
  return (
    <div className={`bg-white/70 p-6 rounded-2xl shadow-lg border-2 border-solar-brown ${className}`}>
      <h2 className="text-2xl font-bold text-solar-brown mb-4 border-b-2 border-solar-brown/50 pb-2">{title}</h2>
      {children}
    </div>
  );
};
