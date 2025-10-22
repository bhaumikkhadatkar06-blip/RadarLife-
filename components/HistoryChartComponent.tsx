import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import type { PerformanceData } from '../types';
import { CATEGORIES } from '../constants';
import type { PerformanceCategory } from '../types';

interface HistoryChartComponentProps {
  data: PerformanceData[];
  theme: 'light' | 'dark';
}

const CustomTooltip = ({ active, payload, label, theme }: any) => {
  if (active && payload && payload.length) {
    const scores = payload.map(p => p.value as number);
    const overallScore = Math.round(scores.reduce((a, b) => a + b, 0) / scores.length);

    return (
      <div className={`p-4 border rounded-lg shadow-lg animate-fade-in ${theme === 'dark' ? 'bg-gray-900/90 border-gray-700' : 'bg-white/90 border-gray-300'}`}>
        <p className={`font-bold mb-2 ${theme === 'dark' ? 'text-gray-200' : 'text-gray-800'}`}>{`Date: ${label}`}</p>
        <ul className="space-y-1">
          {payload.map((entry: any, index: number) => (
            <li key={`item-${index}`} className="flex justify-between items-center text-sm">
              <span style={{ color: entry.color }}>{`${entry.name}:`}</span>
              <span className={`font-semibold ml-4 ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>{entry.value}</span>
            </li>
          ))}
        </ul>
        <div className={`border-t mt-2 pt-2 ${theme === 'dark' ? 'border-gray-700' : 'border-gray-300'}`}>
            <p className="flex justify-between items-center font-bold text-lg text-purple-400">
                <span>Overall:</span>
                <span>{overallScore}</span>
            </p>
        </div>
      </div>
    );
  }

  return null;
};


const HistoryChartComponent: React.FC<HistoryChartComponentProps> = ({ data, theme }) => {
  const categoryColors: { [key in PerformanceCategory]: string } = {
    Physical: '#39FF14',
    Relationship: '#1F51FF',
    Discipline: '#FF3131',
    Mental: '#FFFF33',
    Intellect: '#FF7D40',
    Ambition: '#BC13FE',
  };

  const axisColor = theme === 'dark' ? '#9CA3AF' : '#6B7280';
  const gridColor = theme === 'dark' ? '#4A5568' : '#E5E7EB';
  const textColor = theme === 'dark' ? 'text-gray-200' : 'text-gray-800';
  const subTextColor = theme === 'dark' ? 'text-gray-400' : 'text-gray-600';
  const legendColor = theme === 'dark' ? '#E5E7EB' : '#374151';

  if (!data || data.length === 0) {
    return (
       <div className={`p-6 rounded-xl border w-full h-full animate-fade-in flex flex-col items-center justify-center ${theme === 'dark' ? 'bg-gray-800 border-gray-700' : 'bg-gray-50 border-gray-200'}`}>
        <h3 className={`text-xl font-bold ${textColor} mb-4`}>Performance History</h3>
        <p className={subTextColor}>No history yet. Update your ratings to start tracking your progress!</p>
      </div>
    )
  }

  return (
    <div className={`p-6 rounded-xl border w-full h-full animate-fade-in flex flex-col ${theme === 'dark' ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'}`}>
      <h3 className={`text-xl font-bold ${textColor} mb-4`}>Performance History</h3>
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke={gridColor} />
          <XAxis dataKey="date" stroke={axisColor} />
          <YAxis stroke={axisColor} domain={[0, 100]} />
          <Tooltip 
             content={<CustomTooltip theme={theme} />}
             cursor={{ stroke: gridColor, strokeWidth: 1 }}
          />
          <Legend wrapperStyle={{ color: legendColor }}/>
          {CATEGORIES.map(cat => (
            <Line key={cat.name} type="monotone" dataKey={cat.name} stroke={categoryColors[cat.name]} strokeWidth={2} dot={{ r: 4 }} activeDot={{ r: 8 }} />
          ))}
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};

export default HistoryChartComponent;