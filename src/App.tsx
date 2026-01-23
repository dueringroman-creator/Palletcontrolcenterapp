import { useState } from 'react';
import { LayoutDashboard, Calendar, Repeat, DollarSign, BarChart3, Settings, ChevronDown } from 'lucide-react';
import CockpitPage from './components/CockpitPage';
import BookingsPage from './components/BookingsPage';
import ExchangePage from './components/ExchangePage';
import BalancesNewPage from './components/BalancesNewPage';
import AnalyticsPage from './components/AnalyticsPage';
import SettingsPage from './components/SettingsPage';

type TabType = 'cockpit' | 'bookings' | 'exchange' | 'balances' | 'analytics' | 'settings';
type UserRole = 'logistics' | 'finance' | 'analyst';

export default function App() {
  const [currentTab, setCurrentTab] = useState<TabType>('cockpit');
  const [userRole, setUserRole] = useState<UserRole>('logistics');

  const tabs = [
    { id: 'cockpit' as TabType, label: 'Cockpit', icon: LayoutDashboard },
    { id: 'bookings' as TabType, label: 'Bookings', icon: Calendar },
    { id: 'exchange' as TabType, label: 'Exchange', icon: Repeat },
    { id: 'balances' as TabType, label: 'Balances', icon: DollarSign },
    { id: 'analytics' as TabType, label: 'Analytics', icon: BarChart3 },
    { id: 'settings' as TabType, label: 'Settings', icon: Settings },
  ];

  return (
    <div className="flex flex-col h-screen bg-gray-50">
      {/* Top Bar */}
      <header className="bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
            <span className="text-white font-bold text-sm">L</span>
          </div>
          <h1 className="text-xl font-semibold text-gray-900">Logistikbude</h1>
        </div>
        <div className="flex items-center gap-2">
          <button className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-gray-100 transition-colors">
            <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
              <span className="text-blue-700 font-semibold text-sm">RW</span>
            </div>
            <span className="text-sm font-medium text-gray-900">Roman W.</span>
            <ChevronDown className="w-4 h-4 text-gray-500" />
          </button>
        </div>
      </header>

      {/* Tab Navigation */}
      <nav className="bg-white border-b border-gray-200 px-6">
        <div className="flex gap-1">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setCurrentTab(tab.id)}
                className={`flex items-center gap-2 px-4 py-3 border-b-2 transition-colors relative ${
                  currentTab === tab.id
                    ? 'border-blue-600 text-blue-700'
                    : 'border-transparent text-gray-600 hover:text-gray-900 hover:border-gray-300'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span className="font-medium text-sm">{tab.label}</span>
                {currentTab === tab.id && (
                  <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-blue-600" />
                )}
              </button>
            );
          })}
        </div>
      </nav>

      {/* Main Content Area */}
      <main className="flex-1 overflow-auto">
        {currentTab === 'cockpit' && <CockpitPage userRole={userRole} setUserRole={setUserRole} setCurrentTab={setCurrentTab} />}
        {currentTab === 'bookings' && <BookingsPage />}
        {currentTab === 'exchange' && <ExchangePage setCurrentTab={setCurrentTab} />}
        {currentTab === 'balances' && <BalancesNewPage />}
        {currentTab === 'analytics' && <AnalyticsPage />}
        {currentTab === 'settings' && <SettingsPage />}
      </main>
    </div>
  );
}
