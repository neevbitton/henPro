import React from 'react';
import { AlertTriangle, Shield, Eye } from 'lucide-react';

interface Alert {
  id: string;
  type: 'suspicious' | 'security' | 'unusual';
  title: string;
  description: string;
  timestamp: string;
  severity: 'high' | 'medium' | 'low';
}

interface AlertCardProps {
  alerts: Alert[];
}

export const AlertCard: React.FC<AlertCardProps> = ({ alerts }) => {
  const getIcon = (type: Alert['type']) => {
    switch (type) {
      case 'suspicious': return AlertTriangle;
      case 'security': return Shield;
      case 'unusual': return Eye;
      default: return AlertTriangle;
    }
  };

  const getSeverityColor = (severity: Alert['severity']) => {
    switch (severity) {
      case 'high': return 'border-red-200 bg-red-50';
      case 'medium': return 'border-orange-200 bg-orange-50';
      case 'low': return 'border-yellow-200 bg-yellow-50';
      default: return 'border-gray-200 bg-gray-50';
    }
  };

  const getIconColor = (severity: Alert['severity']) => {
    switch (severity) {
      case 'high': return 'text-red-600';
      case 'medium': return 'text-orange-600';
      case 'low': return 'text-yellow-600';
      default: return 'text-gray-600';
    }
  };

  return (
    <div className="bg-white rounded-xl border border-gray-200 p-6">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">התראות פעילות חשודה</h3>
      <div className="space-y-4">
        {alerts.map((alert) => {
          const Icon = getIcon(alert.type);
          return (
            <div
              key={alert.id}
              className={`p-4 rounded-lg border ${getSeverityColor(alert.severity)} hover:shadow-md transition-shadow duration-200`}
            >
              <div className="flex items-start space-x-3">
                <Icon className={`h-5 w-5 mt-0.5 ${getIconColor(alert.severity)}`} />
                <div className="flex-1">
                  <h4 className="font-semibold text-gray-900 mb-1">{alert.title}</h4>
                  <p className="text-sm text-gray-600 mb-2">{alert.description}</p>
                  <p className="text-xs text-gray-500">{alert.timestamp}</p>
                </div>
                <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                  alert.severity === 'high' ? 'bg-red-100 text-red-800' :
                  alert.severity === 'medium' ? 'bg-orange-100 text-orange-800' :
                  'bg-yellow-100 text-yellow-800'
                }`}>
                  {alert.severity === 'high' ? 'גבוה' : alert.severity === 'medium' ? 'בינוני' : 'נמוך'}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};