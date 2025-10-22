import React from 'react';

interface QuoteCardProps {
  quote: string;
  isLoading: boolean;
  theme: 'light' | 'dark';
}

const QuoteCard: React.FC<QuoteCardProps> = ({ quote, isLoading, theme }) => {
  const isError = quote.includes("API key") || quote.includes("Could not fetch");

  return (
    <div className={`p-6 rounded-xl border flex items-center justify-center text-center h-full min-h-[100px] animate-fade-in ${theme === 'dark' ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'}`}>
      {isLoading ? (
        <div className={`animate-pulse ${theme === 'dark' ? 'text-gray-400' : 'text-gray-500'}`}>Fetching wisdom...</div>
      ) : isError ? (
         <p className="text-lg text-yellow-500">{quote}</p>
      ) : (
        <blockquote className={`text-lg italic ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>
          "{quote}"
        </blockquote>
      )}
    </div>
  );
};

export default QuoteCard;