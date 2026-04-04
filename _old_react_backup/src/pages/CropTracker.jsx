import React, { useState } from 'react';
import { 
  Sprout, 
  Calendar, 
  Droplet, 
  FlaskConical, 
  Edit2, 
  Trash2, 
  Plus,
  AlertCircle,
  CheckCircle2,
  Clock,
  MoreVertical
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import mockData from '../data/mock_data.json';

import { useLanguage } from '../context/LanguageContext';

const CropTracker = () => {
  const { t } = useLanguage();
  const [crops, setCrops] = useState(mockData.crops.map(c => ({
    ...c,
    progress: Math.floor(Math.random() * 60) + 20, 
    status: Math.random() > 0.7 ? t('needs_water') : Math.random() > 0.85 ? t('needs_fertilizer') : t('healthy_status')
  })));

  const handleDelete = (id) => {
    if(window.confirm(t('confirm_delete'))) {
      setCrops(crops.filter(crop => crop.id !== id));
    }
  };

  const getStatusIcon = (status) => {
    if (status === t('needs_water')) return <Droplet size={18} color="#2196F3" fill="#2196F3" className="animate-pulse" />;
    if (status === t('needs_fertilizer')) return <FlaskConical size={18} color="#FBC02D" fill="#FBC02D" className="animate-pulse" />;
    return <CheckCircle2 size={18} color="#2D5A27" />;
  };

  return (
    <div className="crop-tracker">
      <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '25px' }}>
        <div>
          <h2 style={{ fontSize: '1.8rem', color: '#2D5A27', fontWeight: '800' }}>{t('crops')}</h2>
          <p style={{ color: 'var(--text-muted)', fontSize: '1rem' }}>{t('active_crops_summary')}</p>
        </div>
        <motion.button 
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="btn"
          style={{ background: '#2D5A27', color: 'white', padding: '12px', borderRadius: '15px', boxShadow: '0 4px 10px rgba(45, 90, 39, 0.2)' }}
        >
          <Plus size={24} />
        </motion.button>
      </header>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
        <AnimatePresence>
          {crops.map((crop) => (
            <motion.div 
              key={crop.id}
              layout
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="card"
              style={{ 
                padding: '20px', 
                borderLeft: `8px solid ${crop.status === t('healthy_status') ? '#2D5A27' : crop.status === t('needs_water') ? '#2196F3' : '#FBC02D'}`,
                position: 'relative'
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '15px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <div style={{ background: 'var(--bg-mint)', padding: '10px', borderRadius: '12px' }}>
                    <Sprout size={24} color="#2D5A27" />
                  </div>
                  <div>
                    <h3 style={{ fontSize: '1.2rem', color: '#2D5A27', marginBottom: '2px' }}>{t(crop.name.toLowerCase())}</h3>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.85rem' }}>
                      {getStatusIcon(crop.status)}
                      <span style={{ fontWeight: '700', color: crop.status === t('healthy_status') ? '#2D5A27' : '#333' }}>
                        {crop.status}
                      </span>
                    </div>
                  </div>
                </div>
                
                <div style={{ display: 'flex', gap: '6px' }}>
                  <motion.button whileTap={{ scale: 0.9 }} className="icon-button" style={{ color: '#5F6368' }}>
                    <Edit2 size={18} />
                  </motion.button>
                  <motion.button 
                    whileTap={{ scale: 0.9 }} 
                    className="icon-button" 
                    style={{ color: '#D32F2F' }}
                    onClick={() => handleDelete(crop.id)}
                  >
                    <Trash2 size={18} />
                  </motion.button>
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px', marginBottom: '20px' }}>
                <div style={{ background: '#F9FAF8', padding: '12px', borderRadius: '12px' }}>
                  <div style={{ fontSize: '0.7rem', textTransform: 'uppercase', color: 'var(--text-muted)', fontWeight: '800', marginBottom: '4px' }}>{t('sowing_date')}</div>
                  <div style={{ fontWeight: '600', fontSize: '0.9rem', display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <Calendar size={14} color="#2D5A27" /> {crop.sowing_date}
                  </div>
                </div>
                <div style={{ background: '#FFFBF0', padding: '12px', borderRadius: '12px' }}>
                  <div style={{ fontSize: '0.7rem', textTransform: 'uppercase', color: 'var(--text-muted)', fontWeight: '800', marginBottom: '4px' }}>{t('expected_harvest')}</div>
                  <div style={{ fontWeight: '600', fontSize: '0.9rem', color: '#B45309', display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <Clock size={14} color="#B45309" /> {crop.harvest_date}
                  </div>
                </div>
                <div>
                   <div style={{ fontSize: '0.7rem', textTransform: 'uppercase', color: 'var(--text-muted)', fontWeight: '800', marginBottom: '4px' }}>{t('fertilizer')}</div>
                   <div style={{ fontWeight: '600', fontSize: '0.9rem' }}>{crop.fertilizer}</div>
                </div>
                <div>
                   <div style={{ fontSize: '0.7rem', textTransform: 'uppercase', color: 'var(--text-muted)', fontWeight: '800', marginBottom: '4px' }}>{t('water_schedule')}</div>
                   <div style={{ fontWeight: '600', fontSize: '0.9rem' }}>{t(crop.water_schedule.toLowerCase())}</div>
                </div>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                <div style={{ flex: 1, height: '12px', background: '#E0EADD', borderRadius: '6px', overflow: 'hidden' }}>
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: `${crop.progress}%` }}
                    style={{ height: '100%', background: 'linear-gradient(90deg, #FBC02D, #2D5A27)', borderRadius: '6px' }}
                  />
                </div>
                <span style={{ fontSize: '0.85rem', fontWeight: '800', color: '#2D5A27' }}>{crop.progress}%</span>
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
          background: '#FBC02D',
          color: '#333',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          boxShadow: '0 6px 20px rgba(251, 192, 45, 0.4)',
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

export default CropTracker;
