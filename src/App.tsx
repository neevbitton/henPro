import React from 'react';
import { 
  Users, 
  Coins, 
  UserPlus, 
  LogIn, 
  Building2,
  Search,
  Activity
} from 'lucide-react';
import { MetricCard } from './components/MetricCard';
import { Chart } from './components/Chart';
import { TopList } from './components/TopList';
import { AlertCard } from './components/AlertCard';
import { 
  chartData, 
  topSearches, 
  companyClicks, 
  topUsers, 
  suspiciousAlerts 
} from './data/mockData';

function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-purple-50">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-sm border-b border-purple-100 px-6 py-4">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div>
                <h1 className="text-2xl font-bold text-gray-900">ZOOZ</h1>
                <p className="text-sm text-gray-600">גיוס מפילנתרופים לעסקים בקליק </p>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-6 py-8">
        {/* Key Metrics Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <MetricCard
            title="הכנסות (חודש אחרון)"
            value="₪2.4M"
            change="+18.2% מהחודש הקודם"
            changeType="positive"
            icon={Coins}
            color="purple"
          />
          <MetricCard
            title="כניסות משתמשים (24 שעות)"
            value="8,429"
            change="+5.4% מאתמול"
            changeType="positive"
            icon={LogIn}
            color="purple"
          />
          <MetricCard
            title="מנויים חדשים"
            value="342"
            change="+12.8% מהחודש הקודם"
            changeType="positive"
            icon={UserPlus}
            color="lavender"
          />
          <MetricCard
            title="משתמשים פעילים"
            value="12,847"
            change="+2.1% מאתמול"
            changeType="positive"
            icon={Users}
            color="purple"
          />
        </div>

        {/* Charts Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          <Chart 
            data={chartData} 
            title="ביקורים בדפי חברות לפי שעה"
          />
          <div className="bg-white rounded-xl border border-gray-200 p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-6">סקירת ביצועים</h3>
            <div className="space-y-6">
              <div>
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm font-medium text-gray-600">שיעור המרת חיפושים</span>
                  <span className="text-sm font-semibold text-gray-900">68.4%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div className="bg-gradient-to-r from-purple-500 to-purple-600 h-2 rounded-full" style={{ width: '68.4%' }}></div>
                </div>
              </div>
              <div>
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm font-medium text-gray-600">שימור משתמשים (30 יום)</span>
                  <span className="text-sm font-semibold text-gray-900">84.2%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div className="bg-gradient-to-r from-purple-400 to-pink-400 h-2 rounded-full" style={{ width: '84.2%' }}></div>
                </div>
              </div>
              <div>
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm font-medium text-gray-600">שיעור הקלקה על כרטיסי חברות</span>
                  <span className="text-sm font-semibold text-gray-900">42%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div className="bg-gradient-to-r from-purple-300 to-purple-500 h-2 rounded-full" style={{ width: '92%' }}></div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Lists and Analytics */}
        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6 mb-8">
          <TopList
            title="חיפושים מובילים (24 שעות)"
            items={topSearches}
            showRanking={false}
          />
          <TopList
            title="החברות הנלחצות ביותר"
            items={companyClicks}
            showRanking={false}
          />
          <TopList
            title="10 המשתמשים הפעילים ביותר"
            items={topUsers}
            showRanking={true}
          />
        </div>

        {/* Alerts Section */}
        <div className="grid grid-cols-1 gap-6">
          <AlertCard alerts={suspiciousAlerts} />
        </div>

        {/* Additional Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
          <div className="bg-white rounded-xl border border-gray-200 p-6 text-center">
            <Building2 className="h-8 w-8 text-purple-600 mx-auto mb-3" />
            <h3 className="text-2xl font-bold text-gray-900 mb-1">1,247</h3>
            <p className="text-sm text-gray-600">חברות במעקב</p>
          </div>
          <div className="bg-white rounded-xl border border-gray-200 p-6 text-center">
            <Search className="h-8 w-8 text-purple-500 mx-auto mb-3" />
            <h3 className="text-2xl font-bold text-gray-900 mb-1">23,891</h3>
            <p className="text-sm text-gray-600">סך החיפושים</p>
          </div>
          <div className="bg-white rounded-xl border border-gray-200 p-6 text-center">
            <Activity className="h-8 w-8 text-purple-400 mx-auto mb-3" />
            <h3 className="text-2xl font-bold text-gray-900 mb-1">156,234</h3>
            <p className="text-sm text-gray-600">סך צפיות בדף</p>
          </div>
        </div>
      </main>
    </div>
  );
}

export default App;