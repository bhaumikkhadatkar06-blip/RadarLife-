import React from 'react';
import type { PerformanceData, CategoryConfig } from '../types';
import { CATEGORIES } from '../constants';

interface InputFormComponentProps {
  performanceData: PerformanceData;
  onUpdate: (data: PerformanceData) => void;
  theme: 'light' | 'dark';
}

const InputFormComponent: React.FC<InputFormComponentProps> = ({ performanceData, onUpdate, theme }) => {

  const handleSliderChange = (category: string, value: number) => {
    const updatedData: PerformanceData = {
      ...performanceData,
      [category]: value,
    };
    onUpdate(updatedData);
  };

  return (
    <div className={`p-6 rounded-xl border space-y-4 animate-fade-in ${theme === 'dark' ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'}`}>
       <h3 className={`text-xl font-bold mb-4 ${theme === 'dark' ? 'text-gray-200' : 'text-gray-800'}`}>Update Your Ratings</h3>
      {CATEGORIES.map((cat: CategoryConfig) => (
        <div key={cat.name}>
          <label htmlFor={cat.name} className={`flex justify-between font-semibold ${cat.color} ${cat.shadowColor} text-lg`}>
            <span>{cat.name}</span>
            <span>{performanceData[cat.name]}</span>
          </label>
          <input
            id={cat.name}
            type="range"
            min="0"
            max="100"
            value={performanceData[cat.name]}
            onChange={(e) => handleSliderChange(cat.name, parseInt(e.target.value))}
            className={`w-full h-2 rounded-lg appearance-none cursor-pointer accent-purple-500 ${theme === 'dark' ? 'bg-gray-600' : 'bg-gray-300'}`}
          />
        </div>
      ))}
    </div>
  );
};

export default InputFormComponent;