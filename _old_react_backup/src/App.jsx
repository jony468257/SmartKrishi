import React, { useState } from 'react';
import { 
  LayoutDashboard, 
  Sprout, 
  Beef, 
  LineChart, 
  PlayCircle, 
  Users,
  Plus,
  Search,
  Bell,
  LogOut,
  Settings
} from 'lucide-react';
import { useLanguage } from './context/LanguageContext';
import { motion, AnimatePresence } from 'framer-motion';
import Login from './pages/Login';
import Register from './pages/Register';
import Admin from './pages/Admin';
import Dashboard from './pages/Dashboard';
import CropTracker from './pages/CropTracker';
import LivestockTracker from './pages/LivestockTracker';
import MarketPrices from './pages/MarketPrices';
import Tutorials from './pages/Tutorials';
import Community from './pages/Community';

const App = () => {
  const { language, toggleLanguage, t } = useLanguage();
  const [currentView, setCurrentView] = useState('login'); // login, register, app
  const [activeTab, setActiveTab] = useState('dashboard');

  const handleLogin = () => setCurrentView('app');
  const handleRegister = () => setCurrentView('app');
  const navigateLogin = () => setCurrentView('login');
  const navigateRegister = () => setCurrentView('register');
  const handleLogout = () => setCurrentView('login');

  const navItems = [
    { id: 'dashboard', label: t('nav_home'), icon: LayoutDashboard },
    { id: 'crops', label: t('crops'), icon: Sprout },
    { id: 'livestock', label: t('livestock'), icon: Beef },
    { id: 'market', label: t('nav_market'), icon: LineChart },
    { id: 'admin', label: t('nav_admin'), icon: Settings },
    { id: 'community', label: t('nav_community'), icon: Users },
  ];

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard': return <Dashboard onNavigate={(tab) => setActiveTab(tab)} />;
      case 'crops': return <CropTracker />;
      case 'livestock': return <LivestockTracker />;
      case 'market': return <MarketPrices />;
      case 'tutorials': return <Tutorials />; 
      case 'community': return <Community />;
      case 'admin': return <Admin />;
      default: return <Dashboard onNavigate={(tab) => setActiveTab(tab)} />;
    }
  };

  if (currentView === 'login') {
    return <Login onLogin={handleLogin} onNavigateRegister={navigateRegister} />;
  }

  if (currentView === 'register') {
    return <Register onRegister={handleRegister} onNavigateLogin={navigateLogin} />;
  }

  return (
    <div className="app-container">
      {/* Header */}
      <header className="header">
        <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
             <Sprout size={24} color="var(--primary)" />
             <div>
               <h1 style={{ margin: 0, fontSize: '1.2rem', color: 'var(--primary)' }}>AgriConnect</h1>
               <p style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>{t('welcome_back')}</p>
             </div>
          </div>
          <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
            <motion.button 
              whileTap={{ scale: 0.9 }} 
              onClick={toggleLanguage} 
              className="icon-button" 
              style={{ 
                background: '#F3F4F6', 
                color: '#374151', 
                fontSize: '0.75rem', 
                fontWeight: '800', 
                padding: '4px 8px',
                width: 'auto',
                height: 'auto',
                borderRadius: '8px',
                border: '1px solid #E5E7EB'
              }}
            >
              {language === 'en' ? 'বাং' : 'EN'}
            </motion.button>
            <motion.div whileTap={{ scale: 0.9 }} onClick={handleLogout} className="icon-button" style={{ background: '#FEE2E2', color: '#EF4444' }}>
              <LogOut size={18} />
            </motion.div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container" style={{ flex: 1, paddingTop: '20px' }}>
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
          >
            {renderContent()}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Bottom Navigation */}
      <nav className="bottom-nav" style={{ 
        boxShadow: '0 -10px 30px rgba(0,0,0,0.05)',
        borderTop: '1px solid #F3F4F6'
      }}>
        {navItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setActiveTab(item.id)}
            className={`nav-item ${activeTab === item.id ? 'active' : ''}`}
            style={{ background: 'none', border: 'none', cursor: 'pointer', transition: 'all 0.3s' }}
          >
            <div className="icon-wrapper" style={{ 
              color: activeTab === item.id ? '#2D5A27' : '#9CA3AF',
              transform: activeTab === item.id ? 'translateY(-2px)' : 'none'
            }}>
              <item.icon size={26} strokeWidth={activeTab === item.id ? 2.5 : 2} />
            </div>
            <span style={{ 
              fontSize: '0.65rem',
              fontWeight: activeTab === item.id ? '800' : '600',
              color: activeTab === item.id ? '#1F2937' : '#9CA3AF'
            }}>{item.label}</span>
          </button>
        ))}
      </nav>
    </div>
  );
};

export default App;
