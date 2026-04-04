import React, { useState } from 'react';
import { 
  Play, 
  FileText, 
  Search, 
  Sprout, 
  Beef, 
  FlaskConical, 
  Bug,
  Clock,
  BookOpen,
  ArrowRight,
  Video,
  X
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import mockData from '../data/mock_data.json';

import { useLanguage } from '../context/LanguageContext';

const Tutorials = () => {
  const { t } = useLanguage();
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  const categories = [
    { id: 'All', name: t('all_guides'), icon: BookOpen },
    { id: 'crop', name: t('crops'), icon: Sprout },
    { id: 'livestock', name: t('livestock'), icon: Beef },
    { id: 'fertilizer', name: t('fertilizer'), icon: FlaskConical },
    { id: 'pesticide', name: t('pesticide'), icon: Bug },
  ];

  const tutorials = mockData.tutorials.map(t => ({
    ...t,
    typeDisplay: t.type.charAt(0).toUpperCase() + t.type.slice(1),
    categoryDisplay: t.category.charAt(0).toUpperCase() + t.category.slice(1),
    duration: t.type === 'video' ? '8:30' : '5 min read',
    icon: t.type === 'video' ? <Play size={16} fill="currentColor" /> : <FileText size={16} />,
    color: t.type === 'video' ? '#EF4444' : '#2D5A27'
  }));

  const filteredTutorials = tutorials.filter(t => {
    const matchesCategory = activeCategory === 'All' || t.category === activeCategory;
    const matchesSearch = t.title.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="tutorials" style={{ paddingBottom: '100px' }}>
      <header style={{ marginBottom: '25px' }}>
        <h2 style={{ fontSize: '2rem', color: '#2D5A27', fontWeight: '800' }}>{t('knowledge_hub')}</h2>
        <p style={{ color: '#6B7280', fontSize: '1.1rem' }}>{t('learn_farming')}</p>
      </header>

      {/* Search Bar */}
      <div style={{ position: 'relative', marginBottom: '25px' }}>
        <Search size={20} style={{ position: 'absolute', left: '15px', top: '50%', transform: 'translateY(-50%)', color: '#2D5A27' }} />
        <input 
          type="text" 
          placeholder={t('search')} 
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          style={{ 
            width: '100%', 
            padding: '16px 16px 16px 50px', 
            borderRadius: '18px', 
            border: '2px solid #E5E7EB',
            background: 'white',
            fontSize: '1rem',
            outline: 'none',
            boxShadow: '0 4px 10px rgba(0,0,0,0.03)',
            transition: 'border-color 0.2s'
          }}
          onFocus={(e) => e.target.style.borderColor = '#FBC02D'}
          onBlur={(e) => e.target.style.borderColor = '#E5E7EB'}
        />
        {searchQuery && (
          <X 
            size={18} 
            onClick={() => setSearchQuery('')}
            style={{ position: 'absolute', right: '15px', top: '50%', transform: 'translateY(-50%)', cursor: 'pointer', color: '#9CA3AF' }} 
          />
        )}
      </div>

      {/* Categories Tabs - Horizontal Scroll */}
      <div style={{ 
        display: 'flex', 
        gap: '12px', 
        marginBottom: '30px', 
        overflowX: 'auto', 
        paddingBottom: '15px', 
        msOverflowStyle: 'none',
        scrollbarWidth: 'none'
      }}>
        {categories.map((cat) => (
          <motion.button
            key={cat.id}
            whileTap={{ scale: 0.95 }}
            onClick={() => setActiveCategory(cat.id)}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              padding: '12px 24px',
              borderRadius: '15px',
              border: 'none',
              background: activeCategory === cat.id ? '#FBC02D' : 'white',
              color: '#333',
              fontWeight: '700',
              fontSize: '0.9rem',
              whiteSpace: 'nowrap',
              boxShadow: '0 4px 12px rgba(0,0,0,0.05)',
              cursor: 'pointer',
              transition: 'all 0.2s',
              border: activeCategory === cat.id ? '2px solid #FBC02D' : '2px solid transparent'
            }}
          >
            <cat.icon size={18} color={activeCategory === cat.id ? '#333' : '#2D5A27'} />
            {cat.name}
          </motion.button>
        ))}
      </div>

      {/* Content List */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
        <h3 style={{ fontSize: '1.2rem', fontWeight: '800', color: '#374151', marginBottom: '5px' }}>
          {activeCategory === 'All' ? t('latest_guides') : `${categories.find(c => c.id === activeCategory).name} ${t('nav_tutorials')}`}
        </h3>
        
        <AnimatePresence mode="popLayout">
          {filteredTutorials.length > 0 ? (
            filteredTutorials.map((item) => (
              <motion.div 
                key={item.id}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="card" 
                style={{ 
                  padding: '0', 
                  overflow: 'hidden', 
                  border: '1px solid #F3F4F6',
                  background: 'white',
                  borderRadius: '24px'
                }}
              >
                <div style={{ display: 'flex', height: '120px' }}>
                  {/* Thumbnail / Icon Area */}
                  <div style={{ 
                    width: '120px', 
                    background: item.type === 'video' ? '#FFFBEB' : '#F0FDF4', 
                    display: 'flex', 
                    flexDirection: 'column',
                    alignItems: 'center', 
                    justifyContent: 'center',
                    color: item.color,
                    position: 'relative',
                    borderRight: '1px solid #F3F4F6'
                  }}>
                    {item.icon}
                    <span style={{ 
                      fontSize: '0.65rem', 
                      fontWeight: '800', 
                      marginTop: '8px',
                      color: item.type === 'video' ? '#B45309' : '#2D5A27'
                    }}>
                      {item.duration}
                    </span>
                  </div>

                  {/* Details Area */}
                  <div style={{ flex: 1, padding: '15px 20px', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px' }}>
                      <span style={{ 
                        fontSize: '0.65rem', 
                        color: '#2D5A27', 
                        fontWeight: '900', 
                        textTransform: 'uppercase', 
                        letterSpacing: '0.8px',
                        background: '#F0FDF4',
                        padding: '2px 8px',
                        borderRadius: '6px'
                      }}>
                        {item.categoryDisplay}
                      </span>
                    </div>
                    <h4 style={{ 
                      fontSize: '1.05rem', 
                      color: '#1F2937', 
                      fontWeight: '800', 
                      lineHeight: '1.3', 
                      marginBottom: '8px',
                      display: '-webkit-box',
                      WebkitLineClamp: 1,
                      WebkitBoxOrient: 'vertical',
                      overflow: 'hidden'
                    }}>
                      {item.title}
                    </h4>
                    <p style={{ 
                      fontSize: '0.85rem', 
                      color: '#6B7280', 
                      display: '-webkit-box', 
                      WebkitLineClamp: 2, 
                      WebkitBoxOrient: 'vertical', 
                      overflow: 'hidden',
                      lineHeight: '1.4'
                    }}>
                      {item.description}
                    </p>
                  </div>

                  {/* Action */}
                  <div style={{ display: 'flex', alignItems: 'center', paddingRight: '15px' }}>
                    <motion.a 
                      href={item.link} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      whileHover={{ scale: 1.1, x: 5 }}
                      whileTap={{ scale: 0.9 }}
                      style={{ 
                        color: '#FBC02D',
                        background: '#FFFBEB',
                        padding: '10px',
                        borderRadius: '12px'
                      }}
                    >
                      <ArrowRight size={20} />
                    </motion.a>
                  </div>
                </div>
              </motion.div>
            ))
          ) : (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              style={{ textAlign: 'center', padding: '60px 20px', color: '#9CA3AF' }}
            >
              <Search size={64} style={{ margin: '0 auto 20px', opacity: 0.1 }} />
              <p style={{ fontSize: '1.1rem', fontWeight: '600' }}>{t('no_items_found')}</p>
              <button 
                onClick={() => { setSearchQuery(''); setActiveCategory('All'); }}
                style={{ marginTop: '15px', background: 'none', border: 'none', color: '#2D5A27', fontWeight: '800', cursor: 'pointer', textDecoration: 'underline' }}
              >
                {t('all_guides')}
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Featured Video / Live Banner */}
      <section style={{ marginTop: '40px' }}>
        <motion.div 
          whileHover={{ y: -5 }}
          style={{ 
            background: 'linear-gradient(135deg, #2D5A27 0%, #4A7C44 100%)', 
            borderRadius: '28px', 
            padding: '35px', 
            color: 'white', 
            position: 'relative', 
            overflow: 'hidden',
            boxShadow: '0 20px 40px rgba(45, 90, 39, 0.2)'
          }}
        >
          <div style={{ position: 'absolute', right: '-30px', top: '-30px', fontSize: '10rem', opacity: 0.1, transform: 'rotate(-15deg)' }}>🎥</div>
          <div style={{ position: 'relative', zIndex: 1 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '15px' }}>
              <span style={{ background: '#EF4444', color: 'white', fontSize: '0.65rem', fontWeight: '900', padding: '4px 10px', borderRadius: '20px', display: 'flex', alignItems: 'center', gap: '4px' }}>
                <span style={{ width: '6px', height: '6px', background: 'white', borderRadius: '50%', display: 'inline-block' }}></span>
                {t('live_now')}
              </span>
            </div>
            <h3 style={{ fontSize: '1.6rem', fontWeight: '900', marginBottom: '12px', lineHeight: '1.2' }}>{t('modern_fertilization')}</h3>
            <p style={{ fontSize: '1rem', opacity: 0.9, marginBottom: '25px', maxWidth: '80%' }}>{t('workshop_desc')}</p>
            <div style={{ display: 'flex', gap: '15px' }}>
              <button style={{ 
                background: '#FBC02D', 
                color: '#333', 
                border: 'none', 
                padding: '14px 28px', 
                borderRadius: '16px', 
                fontWeight: '900',
                fontSize: '0.95rem',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '10px',
                boxShadow: '0 8px 20px rgba(251, 192, 45, 0.3)'
              }}>
                <Play size={18} fill="currentColor" /> {t('watch_now')}
              </button>
              <button style={{ 
                background: 'rgba(255,255,255,0.1)', 
                color: 'white', 
                border: '2px solid rgba(255,255,255,0.3)', 
                padding: '14px 28px', 
                borderRadius: '16px', 
                fontWeight: '800',
                fontSize: '0.95rem',
                cursor: 'pointer',
                backdropFilter: 'blur(10px)'
              }}>
                {t('save_later')}
              </button>
            </div>
          </div>
        </motion.div>
      </section>
    </div>
  );
};

export default Tutorials;
