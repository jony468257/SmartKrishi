import React, { useState } from 'react';
import { 
  Beef, 
  Activity, 
  Calendar, 
  ShieldCheck, 
  Edit2, 
  Trash2, 
  Plus,
  Syringe,
  AlertCircle,
  ChevronRight,
  ClipboardList
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import mockData from '../data/mock_data.json';

import { useLanguage } from '../context/LanguageContext';

const LivestockTracker = () => {
  const { t } = useLanguage();
  const [livestock, setLivestock] = useState(mockData.livestock.map(animal => {
    const dueDate = new Date(animal.vaccination_due);
    const today = new Date('2026-04-02'); 
    const diffTime = dueDate - today;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    return {
      ...animal,
      isDueSoon: diffDays <= 7 && diffDays >= 0,
      isOverdue: diffDays < 0,
      image: animal.type === 'Cattle' || animal.type === 'Cow' ? '🐄' : 
             animal.type === 'Sheep' ? '🐑' : 
             animal.type === 'Poultry' ? '🐔' : 
             animal.type === 'Goat' ? '🐐' : '🐷'
    };
  }));

  const handleDelete = (id) => {
    if(window.confirm(t('confirm_delete'))) {
      setLivestock(livestock.filter(a => a.id !== id));
    }
  };

  return (
    <div className="livestock-tracker">
      <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '25px' }}>
        <div>
          <h2 style={{ fontSize: '1.8rem', color: '#5D4037', fontWeight: '800' }}>{t('livestock')}</h2>
          <p style={{ color: 'var(--text-muted)', fontSize: '1rem' }}>{t('active_crops_summary')}</p>
        </div>
        <motion.button 
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="btn"
          style={{ background: '#5D4037', color: 'white', padding: '12px', borderRadius: '15px', boxShadow: '0 4px 10px rgba(93, 64, 55, 0.2)' }}
        >
          <Plus size={24} />
        </motion.button>
      </header>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
        <AnimatePresence mode="popLayout">
          {livestock.map((animal) => (
            <motion.div 
              key={animal.id}
              layout
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="card"
              style={{ 
                padding: '20px', 
                borderLeft: `8px solid ${animal.isOverdue ? '#D32F2F' : animal.isDueSoon ? '#FBC02D' : '#2D5A27'}`,
                background: 'var(--bg-surface)'
              }}
            >
              <div style={{ display: 'flex', gap: '15px', marginBottom: '15px' }}>
                <div style={{ 
                  width: '64px', 
                  height: '64px', 
                  borderRadius: '16px', 
                  background: '#FDF8F5', 
                  display: 'flex', 
                  alignItems: 'center', 
                  justifyContent: 'center',
                  fontSize: '2rem',
                  border: '1px solid #EADDD7'
                }}>
                  {animal.image}
                </div>
                
                <div style={{ flex: 1 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <h3 style={{ fontSize: '1.2rem', color: '#5D4037', fontWeight: '700' }}>{animal.name}</h3>
                    <div style={{ display: 'flex', gap: '8px' }}>
                      <motion.button whileTap={{ scale: 0.9 }} className="icon-button" style={{ color: '#5F6368' }}>
                        <Edit2 size={16} />
                      </motion.button>
                      <motion.button 
                        whileTap={{ scale: 0.9 }} 
                        className="icon-button" 
                        style={{ color: '#D32F2F' }}
                        onClick={() => handleDelete(animal.id)}
                      >
                        <Trash2 size={16} />
                      </motion.button>
                    </div>
                  </div>
                  <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', fontWeight: '600' }}>
                    ID: {animal.id} • {t(animal.type.toLowerCase())}
                  </p>
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px', marginBottom: '20px' }}>
                <div style={{ background: '#F8F9F8', padding: '10px', borderRadius: '10px' }}>
                  <div style={{ fontSize: '0.65rem', textTransform: 'uppercase', color: '#6B7280', fontWeight: '800', marginBottom: '2px' }}>{t('birth_date')}</div>
                  <div style={{ fontWeight: '600', fontSize: '0.85rem', display: 'flex', alignItems: 'center', gap: '4px' }}>
                    <Calendar size={12} color="#5D4037" /> {animal.birth_date}
                  </div>
                </div>
                <div style={{ background: '#FDF8F5', padding: '10px', borderRadius: '10px' }}>
                  <div style={{ fontSize: '0.65rem', textTransform: 'uppercase', color: '#8D6E63', fontWeight: '800', marginBottom: '2px' }}>{t('status')}</div>
                  <div style={{ fontWeight: '700', fontSize: '0.85rem', color: animal.health_status === 'Healthy' ? '#2D5A27' : '#F57C00' }}>
                    {t((animal.status || animal.health_status).toLowerCase())}
                  </div>
                </div>
              </div>

              <div style={{ 
                background: animal.isOverdue ? '#FFF5F5' : animal.isDueSoon ? '#FFFDE7' : '#F1F8E9', 
                padding: '14px', 
                borderRadius: '14px',
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                border: `1px solid ${animal.isOverdue ? '#FFDADA' : animal.isDueSoon ? '#FFF9C4' : '#DCEDC8'}`
              }}>
                <div className={animal.isDueSoon || animal.isOverdue ? 'animate-pulse' : ''}>
                  <Syringe size={22} color={animal.isOverdue ? '#D32F2F' : animal.isDueSoon ? '#FBC02D' : '#2D5A27'} />
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: '0.7rem', fontWeight: '800', color: 'rgba(0,0,0,0.5)', textTransform: 'uppercase' }}>{t('vaccination_due')}</div>
                  <div style={{ fontSize: '0.95rem', fontWeight: '700', color: animal.isOverdue ? '#B71C1C' : '#333' }}>
                    {animal.vaccination_due}
                  </div>
                </div>
                {animal.isOverdue && (
                  <span style={{ fontSize: '0.65rem', background: '#D32F2F', color: 'white', padding: '4px 8px', borderRadius: '8px', fontWeight: '900' }}>
                    {t('overdue').toUpperCase()}
                  </span>
                )}
                {animal.isDueSoon && (
                  <span style={{ fontSize: '0.65rem', background: '#FBC02D', color: '#333', padding: '4px 8px', borderRadius: '8px', fontWeight: '900' }}>
                    {t('due_soon').toUpperCase()}
                  </span>
                )}
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      <motion.button 
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        style={{
          position: 'fixed',
          bottom: '100px',
          right: '25px',
          width: '64px',
          height: '64px',
          borderRadius: '32px',
          background: '#5D4037',
          color: 'white',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          boxShadow: '0 8px 25px rgba(93, 64, 55, 0.3)',
          border: 'none',
          cursor: 'pointer',
          zIndex: 1000
        }}
      >
        <Plus size={32} />
      </motion.button>
    </div>
  );
};

export default LivestockTracker;
