import React, { useState, useMemo } from 'react';
import { 
  TrendingUp, 
  TrendingDown, 
  MapPin, 
  Filter,
  Search,
  ChevronDown,
  ArrowRight,
  Beef,
  Sprout,
  X
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import mockData from '../data/mock_data.json';

import { useLanguage } from '../context/LanguageContext';

const MarketPrices = () => {
  const { t } = useLanguage();
  const [searchQuery, setSearchQuery] = useState('');
  const [typeFilter, setTypeFilter] = useState('All');
  const [locationFilter, setLocationFilter] = useState('All');

  // Realistic price trends and data preparation
  const prices = useMemo(() => mockData.market_prices.map(p => ({
    ...p,
    trend: Math.random() > 0.4 ? 'up' : 'down',
    change: (Math.random() * 5 + 1).toFixed(1) + '%'
  })), []);

  const locations = useMemo(() => ['All', ...new Set(prices.map(p => p.location))], [prices]);

  const filteredPrices = prices.filter(item => {
    const matchesSearch = item.item_name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesType = typeFilter === 'All' || item.item_type.toLowerCase() === typeFilter.toLowerCase();
    const matchesLocation = locationFilter === 'All' || item.location === locationFilter;
    return matchesSearch && matchesType && matchesLocation;
  });

  return (
    <div className="market-prices" style={{ paddingBottom: '100px' }}>
      <header style={{ marginBottom: '25px' }}>
        <h2 style={{ fontSize: '2rem', color: '#2D5A27', fontWeight: '800' }}>{t('market_hub')}</h2>
        <p style={{ color: '#6B7280', fontSize: '1.1rem' }}>{t('market_valuation')}</p>
      </header>

      {/* Search Bar - High Fidelity */}
      <div style={{ position: 'relative', marginBottom: '20px' }}>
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
            transition: 'border-color 0.2s',
            boxShadow: '0 4px 10px rgba(0,0,0,0.03)'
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

      {/* Filters Row */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', marginBottom: '25px' }}>
        {/* Type Filter */}
        <div style={{ display: 'flex', gap: '8px', overflowX: 'auto', paddingBottom: '5px', scrollbarWidth: 'none' }}>
          {['All', 'Crop', 'Livestock'].map(type => (
            <button
              key={type}
              onClick={() => setTypeFilter(type)}
              style={{
                padding: '10px 20px',
                borderRadius: '12px',
                border: 'none',
                background: typeFilter === type ? '#2D5A27' : '#F3F4F6',
                color: typeFilter === type ? 'white' : '#4B5563',
                fontWeight: '700',
                fontSize: '0.85rem',
                cursor: 'pointer',
                transition: 'all 0.2s'
              }}
            >
              {type === 'All' ? t('all') : type === 'Crop' ? t('crops') : t('livestock')}
            </button>
          ))}
        </div>

        {/* Location Dropdown Filter */}
        <div style={{ position: 'relative', flex: 1, minWidth: '150px' }}>
          <select
            value={locationFilter}
            onChange={(e) => setLocationFilter(e.target.value)}
            style={{
              width: '100%',
              padding: '10px 15px',
              borderRadius: '12px',
              border: '2px solid #F3F4F6',
              background: 'white',
              fontSize: '0.85rem',
              fontWeight: '700',
              color: '#4B5563',
              appearance: 'none',
              cursor: 'pointer',
              outline: 'none'
            }}
          >
            {locations.map(loc => (
              <option key={loc} value={loc}>{loc === 'All' ? t('all_locations') : loc}</option>
            ))}
          </select>
          <ChevronDown size={16} style={{ position: 'absolute', right: '12px', top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none', color: '#9CA3AF' }} />
        </div>
      </div>

      {/* Stats Summary */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px', marginBottom: '30px' }}>
        <div className="card" style={{ padding: '20px', background: 'linear-gradient(135deg, #2D5A27, #3D7A35)', color: 'white', border: 'none' }}>
          <Sprout size={24} style={{ marginBottom: '10px' }} />
          <div style={{ fontSize: '0.8rem', opacity: 0.9 }}>{t('field_crops')}</div>
          <div style={{ fontSize: '1.5rem', fontWeight: '900' }}>5 Items</div>
        </div>
        <div className="card" style={{ padding: '20px', background: 'linear-gradient(135deg, #FBC02D, #F9A825)', color: '#333', border: 'none' }}>
          <Beef size={24} style={{ marginBottom: '10px' }} />
          <div style={{ fontSize: '0.8rem', opacity: 0.8, fontWeight: '700' }}>{t('farm_animals')}</div>
          <div style={{ fontSize: '1.5rem', fontWeight: '900' }}>5 Items</div>
        </div>
      </div>

      {/* Results List */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <h3 style={{ fontSize: '1.2rem', fontWeight: '800', color: '#374151' }}>{t('market_status')}</h3>
          <span style={{ fontSize: '0.85rem', color: '#6B7280', fontWeight: '600' }}>{filteredPrices.length} found</span>
        </div>

        <AnimatePresence mode="popLayout">
          {filteredPrices.length > 0 ? (
            filteredPrices.map((item) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="card"
                style={{ 
                  padding: '20px', 
                  display: 'flex', 
                  justifyContent: 'space-between', 
                  alignItems: 'center',
                  background: 'white',
                  borderLeft: `6px solid ${item.item_type === 'crop' ? '#2D5A27' : '#FBC02D'}`
                }}
              >
                <div>
                  <div style={{ 
                    fontSize: '0.65rem', 
                    fontWeight: '900', 
                    color: item.item_type === 'crop' ? '#2D5A27' : '#B45309', 
                    textTransform: 'uppercase',
                    letterSpacing: '0.5px',
                    marginBottom: '4px'
                  }}>
                    {t(item.item_type.toLowerCase())}
                  </div>
                  <h4 style={{ fontSize: '1.15rem', fontWeight: '800', color: '#111827', marginBottom: '6px' }}>{item.item_name}</h4>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '5px', fontSize: '0.85rem', color: '#6B7280', fontWeight: '600' }}>
                    <MapPin size={14} color="#FBC02D" /> 
                    {item.location}
                  </div>
                </div>

                <div style={{ textAlign: 'right' }}>
                  <div style={{ fontSize: '1.4rem', fontWeight: '900', color: '#111827' }}>
                    ${typeof item.price === 'number' ? item.price.toLocaleString() : item.price}
                  </div>
                  <div style={{ 
                    display: 'flex', 
                    alignItems: 'center', 
                    justifyContent: 'flex-end', 
                    gap: '4px',
                    fontSize: '0.85rem',
                    fontWeight: '800',
                    color: item.trend === 'up' ? '#10B981' : '#EF4444',
                    marginTop: '2px'
                  }}>
                    {item.trend === 'up' ? <TrendingUp size={14} /> : <TrendingDown size={14} />}
                    {item.change}
                  </div>
                </div>
              </motion.div>
            ))
          ) : (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              style={{ textAlign: 'center', padding: '40px 20px', color: '#9CA3AF' }}
            >
              <Search size={48} style={{ margin: '0 auto 15px', color: '#E5E7EB' }} />
              <p style={{ fontSize: '1rem', fontWeight: '600' }}>{t('no_items_found')}</p>
              <button 
                onClick={() => { setSearchQuery(''); setTypeFilter('All'); setLocationFilter('All'); }}
                style={{ marginTop: '15px', background: 'none', border: 'none', color: '#2D5A27', fontWeight: '800', cursor: 'pointer' }}
              >
                {t('clear_filters')}
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Featured Insight Card */}
      <div style={{ 
        marginTop: '40px', 
        background: '#FFFFF2', 
        border: '2px dashed #FBC02D', 
        padding: '25px', 
        borderRadius: '25px',
        display: 'flex',
        gap: '20px',
        alignItems: 'center'
      }}>
        <div style={{ fontSize: '3rem' }}>💡</div>
        <div>
          <h4 style={{ fontSize: '1.1rem', fontWeight: '800', color: '#333', marginBottom: '5px' }}>{t('pro_tip')}</h4>
          <p style={{ fontSize: '0.9rem', color: '#2D5A27', lineHeight: '1.5' }}>
            Prices in <strong>{locationFilter === 'All' ? 'Central Valley' : locationFilter}</strong> are expected to rise for {typeFilter === 'All' ? 'seasonal produce' : typeFilter.toLowerCase()} next week.
          </p>
        </div>
      </div>
    </div>
  );
};

export default MarketPrices;
