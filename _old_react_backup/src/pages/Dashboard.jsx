import React from 'react';
import { 
  Sprout, 
  Beef, 
  TrendingUp, 
  PlusCircle, 
  ChevronRight,
  Calendar,
  DollarSign,
  MapPin,
  PlayCircle
} from 'lucide-react';
import { motion } from 'framer-motion';
import { useLanguage } from '../context/LanguageContext';
import mockData from '../data/mock_data.json';

const Dashboard = ({ onNavigate }) => {
  const { t } = useLanguage();
  const stats = [
    { label: t('field_crops'), value: mockData.crops.length, icon: Sprout, color: '#2D5A27' },
    { label: t('farm_animals'), value: mockData.livestock.length, icon: Beef, color: '#5D4037' },
  ];

  const marketHighlights = mockData.market_prices.slice(0, 3);

  return (
    <div className="dashboard">
      <header style={{ marginBottom: '30px' }}>
        <h2 style={{ fontSize: '2rem', color: '#2D5A27', fontWeight: '800' }}>{t('welcome_back')}</h2>
        <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem' }}>{t('active_crops_summary')}</p>
      </header>


      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', marginBottom: '30px' }}>
        {stats.map((stat, index) => (
          <motion.div 
            key={index}
            whileHover={{ y: -5 }}
            className="card" 
            style={{ 
              padding: '25px', 
              textAlign: 'center',
              borderTop: `5px solid ${stat.color}`,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '10px'
            }}
          >
            <stat.icon size={32} color={stat.color} />
            <div style={{ fontSize: '2.5rem', fontWeight: '800', color: stat.color }}>{stat.value}</div>
            <div style={{ fontSize: '0.9rem', color: 'var(--text-muted)', fontWeight: '600' }}>{stat.label}</div>
          </motion.div>
        ))}
      </div>

      <section style={{ marginBottom: '40px' }}>
        <h3 style={{ marginBottom: '20px', fontSize: '1.3rem', color: '#5D4037' }}>{t('quick_actions')}</h3>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
          <motion.button 
            whileTap={{ scale: 0.98 }}
            onClick={() => onNavigate('crops')}
            className="btn btn-large"
            style={{ 
              background: '#2D5A27', 
              color: 'white', 
              padding: '20px', 
              fontSize: '1.2rem',
              justifyContent: 'space-between',
              boxShadow: '0 4px 15px rgba(45, 90, 39, 0.3)'
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
              <PlusCircle size={24} /> {t('add_new')} {t('crops')}
            </div>
            <ChevronRight size={20} />
          </motion.button>

          <motion.button 
            whileTap={{ scale: 0.98 }}
            onClick={() => onNavigate('livestock')}
            className="btn btn-large"
            style={{ 
              background: '#5D4037', 
              color: 'white', 
              padding: '20px', 
              fontSize: '1.2rem',
              justifyContent: 'space-between',
              boxShadow: '0 4px 15px rgba(93, 64, 55, 0.3)'
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
              <Beef size={24} /> {t('add_new')} {t('livestock')}
            </div>
            <ChevronRight size={20} />
          </motion.button>

          <motion.button 
            whileTap={{ scale: 0.98 }}
            onClick={() => onNavigate('market')}
            className="btn btn-large"
            style={{ 
              background: '#FBC02D', 
              color: '#333', 
              padding: '20px', 
              fontSize: '1.2rem',
              justifyContent: 'space-between',
              boxShadow: '0 4px 15px rgba(251, 192, 45, 0.3)'
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
              <TrendingUp size={24} /> {t('market_prices')}
            </div>
            <ChevronRight size={20} />
          </motion.button>

          <motion.button 
            whileTap={{ scale: 0.98 }}
            onClick={() => onNavigate('tutorials')}
            className="btn btn-large"
            style={{ 
              background: '#2D5A27', 
              color: 'white', 
              padding: '20px', 
              fontSize: '1.2rem',
              justifyContent: 'space-between',
              boxShadow: '0 4px 15px rgba(45, 90, 39, 0.3)'
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
              <PlayCircle size={24} /> {t('learn_more')}
            </div>
            <ChevronRight size={20} />
          </motion.button>
        </div>
      </section>

      <section>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
          <h3 style={{ fontSize: '1.3rem', color: '#5D4037' }}>{t('market_status')}</h3>
          <span style={{ fontSize: '0.85rem', color: 'var(--primary)', fontWeight: '700' }}>{t('live_updates')}</span>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          {marketHighlights.map((item) => (
            <motion.div 
              key={item.id}
              className="card"
              style={{ padding: '18px', borderLeft: '5px solid #FBC02D' }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                  <h4 style={{ fontSize: '1.1rem', marginBottom: '4px' }}>{item.item_name}</h4>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                    <MapPin size={14} /> {item.location}
                  </div>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <div style={{ fontSize: '1.2rem', fontWeight: '800', color: '#2D5A27' }}>${item.price.toFixed(2)}</div>
                  <div style={{ fontSize: '0.75rem', fontWeight: 'bold', color: 'var(--text-muted)' }}>{t('per_unit')}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Dashboard;
