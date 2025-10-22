import React from 'react';
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer, Tooltip } from 'recharts';
import type { PerformanceData } from '../types';
import { CATEGORIES } from '../constants';

interface RadarChartComponentProps {
  data: PerformanceData;
  theme: 'light' | 'dark';
}

const CustomTooltip = ({ active, payload, label, theme }: any) => {
    if (active && payload && payload.length) {
        const categoryColors: { [key: string]: string } = {
            Physical: '#39FF14',
            Relationship: '#1F51FF',
            Discipline: '#FF3131',
            Mental: '#FFFF33',
            Intellect: '#FF7D40',
            Ambition: '#BC13FE',
        };
        const color = categoryColors[label] || '#FFFFFF';

        return (
            <div className={`p-3 border rounded-lg shadow-lg animate-fade-in ${theme === 'dark' ? 'bg-gray-900/90 border-gray-700' : 'bg-white/90 border-gray-300'}`}>
                <p className={`font-bold mb-1`} style={{ color }}>{label}</p>
                <p className={`${theme === 'dark' ? 'text-gray-200' : 'text-gray-800'}`}>{`Score: `}<span className="font-bold">{payload[0].value}</span></p>
            </div>
        );
    }
    return null;
};


const RadarChartComponent: React.FC<RadarChartComponentProps> = ({ data, theme }) => {
  const chartData = CATEGORIES.map(category => ({
    subject: category.name,
    value: data[category.name],
  }));

  const categoryColors: { [key: string]: string } = {
    Physical: '#39FF14',
    Relationship: '#1F51FF',
    Discipline: '#FF3131',
    Mental: '#FFFF33',
    Intellect: '#FF7D40',
    Ambition: '#BC13FE',
  };

  const gridColor = theme === 'dark' ? '#4A5568' : '#D1D5DB';
  const radiusAxisColor = theme === 'dark' ? '#718096' : '#9CA3AF';

  return (
    <ResponsiveContainer width="100%" height="100%">
      <RadarChart cx="50%" cy="50%" outerRadius="80%" data={chartData}>
        <defs>
          <filter id="glow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="3.5" result="coloredBlur" />
            <feMerge>
              <feMergeNode in="coloredBlur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>
        <PolarGrid stroke={gridColor} />
        <PolarAngleAxis 
          dataKey="subject" 
          tick={({ payload, x, y, cx, cy, ...rest }) => {
            const categoryConfig = CATEGORIES.find(c => c.name === payload.value);
            return (
              <text
                {...rest}
                y={y + (y - cy) / 10}
                x={x + (x - cx) / 20}
                className={`fill-current ${categoryConfig?.color} font-bold text-xs sm:text-sm`}
                style={{ textShadow: `0 0 5px ${categoryColors[payload.value]}` }}
              >
                {payload.value}
              </text>
            );
          }}
        />
        <PolarRadiusAxis angle={30} domain={[0, 100]} stroke={radiusAxisColor} tick={false} axisLine={false} />
        <Radar name="Performance" dataKey="value" stroke="#8884d8" fill="#8884d8" fillOpacity={0.6} filter="url(#glow)" />
         <Tooltip
            content={<CustomTooltip theme={theme} />}
            cursor={{ stroke: '#8884d8', strokeWidth: 1, strokeDasharray: '3 3' }}
        />
      </RadarChart>
    </ResponsiveContainer>
  );
};

export default RadarChartComponent;