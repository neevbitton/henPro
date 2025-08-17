import React from 'react';

interface ChartData {
  hour: string;
  visits: number;
}

interface ChartProps {
  data: ChartData[];
  title: string;
}

export const Chart: React.FC<ChartProps> = ({ data, title }) => {
  const maxVisits = Math.max(...data.map(d => d.visits));
  const chartHeight = 200;

  return (
    <div className="bg-white rounded-xl border border-gray-200 p-6">
      <h3 className="text-lg font-semibold text-gray-900 mb-6">{title}</h3>
      <div className="relative">
        <svg width="100%" height={chartHeight} className="overflow-visible">
          {/* Grid lines */}
          {[0, 0.25, 0.5, 0.75, 1].map((ratio, index) => (
            <line
              key={index}
              x1="0"
              y1={chartHeight * ratio}
              x2="100%"
              y2={chartHeight * ratio}
              stroke="#E5E7EB"
              strokeWidth="1"
            />
          ))}
          
          {/* Bars */}
          {data.map((item, index) => {
  const barHeight = (item.visits / maxVisits) * (chartHeight - 20);
  const barWidth = `${100 / data.length - 2}%`;
  const x = `${(index * 100) / data.length + 1}%`;

  return (
    <g key={item.hour}>
      <rect
        x={x}
        y={chartHeight - barHeight}
        width={barWidth}
        height={barHeight}
        fill="url(#purpleGradient)"
        className="hover:opacity-80 transition-opacity duration-200"
        rx="4"
      />
      {index % 2 === 0 && (
        <text
          x={`${(index * 100) / data.length + 100 / data.length / 2}%`}
          y={chartHeight + 15}
          textAnchor="middle"
          className="text-xs fill-gray-600"
        >
          {item.hour}
        </text>
      )}
    </g>
  );
})}
          
          {/* Gradient Definition */}
          <defs>
            <linearGradient id="purpleGradient" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#A855F7" />
              <stop offset="100%" stopColor="#7C3AED" />
            </linearGradient>
          </defs>
        </svg>
      </div>
    </div>
  );
};