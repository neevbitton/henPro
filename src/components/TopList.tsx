import React from 'react';

interface ListItem {
  name: string;
  value: string | number;
  change?: string;
}

interface TopListProps {
  title: string;
  items: ListItem[];
  showRanking?: boolean;
}

export const TopList: React.FC<TopListProps> = ({ title, items, showRanking = false }) => {
  return (
    <div className="bg-white rounded-xl border border-gray-200 p-6">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">{title}</h3>
      <div className="space-y-3">
        {items.map((item, index) => (
          <div key={index} className="flex items-center justify-between py-2 hover:bg-gray-50 rounded-lg px-2 transition-colors duration-150">
            <div className="flex items-center space-x-3">
              {showRanking && (
                <span className={`flex items-center justify-center w-6 h-6 rounded-full text-xs font-semibold ${
                  index < 3 
                    ? 'bg-gradient-to-r from-purple-400 to-pink-500 text-white' 
                    : 'bg-gray-200 text-gray-600'
                }`}>
                  {index + 1}
                </span>
              )}
              <span className="font-medium text-gray-900">{item.name}</span>
            </div>
            <div className="text-right">
              <span className="font-semibold text-gray-700">{item.value}</span>
              {item.change && (
                <span className="block text-xs text-gray-500">{item.change}</span>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};