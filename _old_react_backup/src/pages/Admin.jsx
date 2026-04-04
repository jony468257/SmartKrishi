import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Settings, 
  Plus, 
  Trash2, 
  Edit, 
  Save, 
  X, 
  Sprout, 
  Beef, 
  DollarSign, 
  TrendingUp,
  FileText,
  MessageSquare,
  Activity,
  MapPin
} from 'lucide-react';
import mockData from '../data/mock_data.json';
import { useLanguage } from '../context/LanguageContext';

const Admin = () => {
  const { t } = useLanguage();
  const [activeSubTab, setActiveSubTab] = useState('crops');
  const [showAddForm, setShowAddForm] = useState(false);
  const [formData, setFormData] = useState({ name: '', type: '', price: '', status: 'Healthy', area: '' });
  
  const [crops, setCrops] = useState(mockData.crops);
  const [livestock, setLivestock] = useState(mockData.livestock);
  const [market, setMarket] = useState(mockData.market_prices);

  const deleteItem = (id, type) => {
    if (type === 'crops') setCrops(crops.filter(c => c.id !== id));
    if (type === 'livestock') setLivestock(livestock.filter(l => l.id !== id));
    if (type === 'market') setMarket(market.filter(m => m.id !== id));
  };

  const handleAdd = (e) => {
    e.preventDefault();
    const newItem = {
      id: Date.now(),
      ...formData,
      name: formData.name || t('new_item'),
      area_acres: formData.area || '1.0',
      sowing_date: new Date().toISOString().split('T')[0],
      item_name: formData.name,
      item_type: activeSubTab === 'crops' ? 'crop' : 'livestock',
      location: 'Default Farm'
    };
    
    if (activeSubTab === 'crops') setCrops([newItem, ...crops]);
    if (activeSubTab === 'livestock') setLivestock([newItem, ...livestock]);
    if (activeSubTab === 'market') setMarket([newItem, ...market]);

    setShowAddForm(false);
    setFormData({ name: '', type: '', price: '', status: 'Healthy', area: '' });
  };

  const renderTable = () => {
    const headerStyle = { 
        padding: '15px 12px', 
        color: '#111827', 
        fontWeight: '900', 
        fontSize: '0.9rem',
        textTransform: 'uppercase',
        letterSpacing: '0.025em'
    };
    const cellStyle = { 
        padding: '16px 12px', 
        color: '#1F2937', 
        fontWeight: '600',
        fontSize: '0.95rem'
    };

    switch (activeSubTab) {
      case 'crops':
        return (
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'separate', borderSpacing: '0', marginTop: '10px' }}>
              <thead>
                <tr style={{ textAlign: 'left', background: '#F3F4F6' }}>
                  <th style={{ ...headerStyle, borderTopLeftRadius: '12px', borderBottomLeftRadius: '12px' }}>{t('name')}</th>
                  <th style={{ ...headerStyle }}>{t('crops')} (Acres)</th>
                  <th style={{ ...headerStyle }}>{t('sowing_date')}</th>
                  <th style={{ ...headerStyle, borderTopRightRadius: '12px', borderBottomRightRadius: '12px' }}>{t('delete')}</th>
                </tr>
              </thead>
              <tbody>
                {crops.map((crop, idx) => (
                  <tr key={crop.id} style={{ borderBottom: '1px solid #E5E7EB', background: idx % 2 === 0 ? 'white' : '#F9FAFB' }}>
                    <td style={{ ...cellStyle, color: '#065F46' }}>{t(crop.name.toLowerCase())}</td>
                    <td style={{ ...cellStyle }}>{crop.area_acres} Acres</td>
                    <td style={{ ...cellStyle }}>{crop.sowing_date}</td>
                    <td style={{ padding: '12px' }}>
                      <button onClick={() => deleteItem(crop.id, 'crops')} style={{ background: '#FEE2E2', border: '1px solid #FECACA', color: '#B91C1C', padding: '10px', borderRadius: '10px', cursor: 'pointer', display: 'flex', alignItems: 'center' }}><Trash2 size={18} /></button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        );
      case 'livestock':
        return (
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'separate', borderSpacing: '0', marginTop: '10px' }}>
              <thead>
                <tr style={{ textAlign: 'left', background: '#F3F4F6' }}>
                  <th style={{ ...headerStyle, borderTopLeftRadius: '12px', borderBottomLeftRadius: '12px' }}>{t('name')}</th>
                  <th style={{ ...headerStyle }}>{t('type')}</th>
                  <th style={{ ...headerStyle }}>{t('status')}</th>
                  <th style={{ ...headerStyle, borderTopRightRadius: '12px', borderBottomRightRadius: '12px' }}>{t('delete')}</th>
                </tr>
              </thead>
              <tbody>
                {livestock.map((animal, idx) => (
                  <tr key={animal.id} style={{ borderBottom: '1px solid #E5E7EB', background: idx % 2 === 0 ? 'white' : '#F9FAFB' }}>
                    <td style={{ ...cellStyle }}>{animal.name || animal.animal_id}</td>
                    <td style={{ ...cellStyle, color: '#374151' }}>{t(animal.type.toLowerCase())}</td>
                    <td style={{ ...cellStyle }}>
                        <span style={{ 
                            padding: '6px 12px', 
                            borderRadius: '12px', 
                            fontSize: '0.8rem',
                            fontWeight: '800',
                            background: animal.status === 'Healthy' || animal.health_status === 'Healthy' ? '#D1FAE5' : '#FCE7F3',
                            color: animal.status === 'Healthy' || animal.health_status === 'Healthy' ? '#065F46' : '#9D174D',
                            border: '1px solid currentColor'
                        }}>
                            {t((animal.status || animal.health_status).toLowerCase())}
                        </span>
                    </td>
                    <td style={{ padding: '12px' }}>
                      <button onClick={() => deleteItem(animal.id, 'livestock')} style={{ background: '#FEE2E2', border: '1px solid #FECACA', color: '#B91C1C', padding: '10px', borderRadius: '10px', cursor: 'pointer' }}><Trash2 size={18} /></button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        );
      case 'market':
        return (
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'separate', borderSpacing: '0', marginTop: '10px' }}>
              <thead>
                <tr style={{ textAlign: 'left', background: '#F3F4F6' }}>
                  <th style={{ ...headerStyle, borderTopLeftRadius: '12px', borderBottomLeftRadius: '12px' }}>{t('name')}</th>
                  <th style={{ ...headerStyle }}>{t('location')}</th>
                  <th style={{ ...headerStyle }}>{t('price')}</th>
                  <th style={{ ...headerStyle, borderTopRightRadius: '12px', borderBottomRightRadius: '12px' }}>{t('delete')}</th>
                </tr>
              </thead>
              <tbody>
                {market.map((item, idx) => (
                  <tr key={item.id} style={{ borderBottom: '1px solid #E5E7EB', background: idx % 2 === 0 ? 'white' : '#F9FAFB' }}>
                    <td style={{ ...cellStyle }}>{item.item_name}</td>
                    <td style={{ ...cellStyle, display: 'flex', alignItems: 'center', gap: '6px' }}><MapPin size={14} color="#6B7280" /> {item.location}</td>
                    <td style={{ ...cellStyle, color: '#047857', fontWeight: '900', fontSize: '1.1rem' }}>${item.price}</td>
                    <td style={{ padding: '12px' }}>
                      <button onClick={() => deleteItem(item.id, 'market')} style={{ background: '#FEE2E2', border: '1px solid #FECACA', color: '#B91C1C', padding: '10px', borderRadius: '10px', cursor: 'pointer' }}><Trash2 size={18} /></button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        );
      default: return null;
    }
  };

  return (
    <div style={{ padding: '10px 0', fontFamily: "'Outfit', sans-serif", color: '#111827' }}>
      {/* High Contrast Header */}
      <div style={{ 
        marginBottom: '24px',
        padding: '24px',
        background: '#111827', 
        borderRadius: '28px',
        color: 'white',
        boxShadow: '0 20px 40px rgba(0,0,0,0.15)',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center'
      }}>
        <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '4px' }}>
                <Activity size={20} color="#10B981" />
                <span style={{ fontSize: '0.8rem', fontWeight: '800', color: '#10B981', textTransform: 'uppercase', letterSpacing: '1px' }}>{t('status')}</span>
            </div>
            <h2 style={{ fontSize: '1.6rem', fontWeight: '900', margin: 0, letterSpacing: '-0.5px' }}>{t('admin')}</h2>
            <p style={{ fontSize: '0.9rem', color: '#9CA3AF', margin: 0 }}>{t('active_crops_summary')}</p>
        </div>
        <button 
          onClick={() => setShowAddForm(true)}
          style={{ 
            background: '#10B981', 
            color: 'white', 
            border: 'none', 
            padding: '14px 28px', 
            borderRadius: '18px',
            fontWeight: '900',
            fontSize: '1rem',
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            cursor: 'pointer',
            boxShadow: '0 8px 25px rgba(16, 185, 129, 0.4)'
          }}
        >
          <Plus size={22} strokeWidth={3} /> {t('add_new').toUpperCase()}
        </button>
      </div>

      {/* Tabs */}
      <div style={{ 
        display: 'flex', 
        gap: '12px', 
        marginBottom: '24px', 
        overflowX: 'auto', 
        paddingBottom: '10px' 
      }}>
        {[
          { id: 'crops', label: t('field_crops'), icon: Sprout },
          { id: 'livestock', label: t('farm_animals'), icon: Beef },
          { id: 'market', label: t('market_prices'), icon: DollarSign }
        ].map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveSubTab(tab.id)}
            style={{
              padding: '14px 24px',
              borderRadius: '20px',
              border: activeSubTab === tab.id ? '3px solid #10B981' : '1px solid #E5E7EB',
              background: activeSubTab === tab.id ? '#1F2937' : 'white',
              color: activeSubTab === tab.id ? 'white' : '#4B5563',
              fontWeight: '900',
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
              cursor: 'pointer',
              whiteSpace: 'nowrap',
              boxShadow: activeSubTab === tab.id ? '0 10px 20px rgba(0,0,0,0.1)' : 'none'
            }}
          >
            <tab.icon size={20} color={activeSubTab === tab.id ? '#10B981' : 'currentColor'} />
            {tab.label}
          </button>
        ))}
      </div>

      <AnimatePresence>
        {showAddForm && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            style={{ 
              padding: '30px', 
              background: 'white', 
              marginBottom: '30px',
              borderRadius: '28px',
              border: '4px solid #10B981',
              boxShadow: '0 30px 60px -12px rgba(0, 0, 0, 0.25)'
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '20px' }}>
              <h3 style={{ margin: 0, fontWeight: '900' }}>{t('add_new')} {t(activeSubTab.toLowerCase())}</h3>
              <button 
                onClick={() => setShowAddForm(false)} 
                style={{ background: '#FEE2E2', border: 'none', color: '#B91C1C', cursor: 'pointer', padding: '8px', borderRadius: '12px' }}
              >
                <X size={20} />
              </button>
            </div>
            <form onSubmit={handleAdd} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
              <label style={{ fontWeight: '900', fontSize: '0.9rem', color: '#374151' }}>{t('name')}</label>
              <input 
                type="text" 
                placeholder={t('name')}
                value={formData.name} 
                onChange={(e) => setFormData({...formData, name: e.target.value})}
                style={{ padding: '14px', borderRadius: '12px', border: '2px solid #E5E7EB', fontWeight: '600' }}
                required
              />
              <label style={{ fontWeight: '900', fontSize: '0.9rem', color: '#374151' }}>{t('type')}</label>
              <input 
                type="text" 
                placeholder={activeSubTab === 'crops' ? 'Acres' : t('type')} 
                value={activeSubTab === 'crops' ? formData.area : formData.type} 
                onChange={(e) => setFormData({...formData, [activeSubTab === 'crops' ? 'area' : 'type']: e.target.value})}
                style={{ padding: '14px', borderRadius: '12px', border: '2px solid #E5E7EB', fontWeight: '600' }}
              />
              <label style={{ fontWeight: '900', fontSize: '0.9rem', color: '#374151' }}>{t('price')}</label>
              <input 
                type="number" 
                placeholder={t('price')} 
                value={formData.price} 
                onChange={(e) => setFormData({...formData, price: e.target.value})}
                style={{ padding: '14px', borderRadius: '12px', border: '2px solid #E5E7EB', fontWeight: '600' }}
              />
              <button type="submit" style={{ 
                background: '#10B981', 
                color: 'white', 
                border: 'none', 
                padding: '16px', 
                borderRadius: '15px', 
                fontWeight: '900', 
                fontSize: '1rem',
                cursor: 'pointer',
                marginTop: '10px'
              }}>
                {t('save')}
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      <div style={{ padding: '24px', background: 'white', borderRadius: '28px', border: '1px solid #E5E7EB', boxShadow: '0 4px 20px rgba(0,0,0,0.03)' }}>
        {renderTable()}
      </div>
    </div>
  );
};

export default Admin;
