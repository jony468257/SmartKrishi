import React from 'react';
import { motion } from 'framer-motion';
import { UserPlus, ArrowLeft, Sprout, Mail, Lock, User, MapPin } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const Register = ({ onRegister, onNavigateLogin }) => {
  const { t } = useLanguage();
  return (
    <div style={{ 
      minHeight: '100vh', 
      background: 'linear-gradient(135deg, #F0FDF4 0%, #FFFBEB 100%)',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '20px',
      fontFamily: "'Outfit', sans-serif"
    }}>
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        style={{
          width: '100%',
          maxWidth: '450px',
          background: 'white',
          padding: '40px 30px',
          borderRadius: '32px',
          boxShadow: '0 20px 50px rgba(45, 90, 39, 0.1)',
          textAlign: 'center'
        }}
      >
        <div 
          onClick={onNavigateLogin}
          style={{ display: 'flex', alignItems: 'center', gap: '5px', color: '#6B7280', fontSize: '0.9rem', cursor: 'pointer', marginBottom: '20px', fontWeight: '700' }}>
          <ArrowLeft size={16} /> {t('login')}
        </div>

        <div style={{ 
          width: '60px', 
          height: '60px', 
          background: '#FBC02D', 
          borderRadius: '20px', 
          display: 'flex', 
          alignItems: 'center', 
          justifyContent: 'center', 
          margin: '0 auto 20px',
          boxShadow: '0 8px 15px rgba(251, 192, 45, 0.2)'
        }}>
          <UserPlus color="#333" size={30} />
        </div>

        <h2 style={{ fontSize: '1.8rem', color: '#111827', fontWeight: '900', marginBottom: '8px' }}>AgriConnect</h2>
        <p style={{ color: '#6B7280', fontSize: '1rem', marginBottom: '32px' }}>{t('welcome_message')}</p>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '15px', textAlign: 'left' }}>
          <div>
            <label style={{ fontSize: '0.85rem', fontWeight: '800', color: '#374151', marginBottom: '6px', display: 'block' }}>{t('name')}</label>
            <div style={{ position: 'relative' }}>
              <User size={18} style={{ position: 'absolute', left: '15px', top: '50%', transform: 'translateY(-50%)', color: '#9CA3AF' }} />
              <input 
                type="text" 
                placeholder="Farmer Jony"
                style={{ 
                  width: '100%', 
                  padding: '12px 12px 12px 45px', 
                  borderRadius: '14px', 
                  border: '2px solid #F3F4F6',
                  fontSize: '0.95rem',
                  outline: 'none'
                }}
              />
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px' }}>
            <div>
              <label style={{ fontSize: '0.85rem', fontWeight: '800', color: '#374151', marginBottom: '6px', display: 'block' }}>{t('email')}</label>
              <div style={{ position: 'relative' }}>
                <Mail size={18} style={{ position: 'absolute', left: '15px', top: '50%', transform: 'translateY(-50%)', color: '#9CA3AF' }} />
                <input 
                  type="email" 
                  placeholder="jony@farm.com"
                  style={{ 
                    width: '100%', 
                    padding: '12px 12px 12px 45px', 
                    borderRadius: '14px', 
                    border: '2px solid #F3F4F6',
                    fontSize: '0.95rem',
                    outline: 'none'
                  }}
                />
              </div>
            </div>
            <div>
              <label style={{ fontSize: '0.85rem', fontWeight: '800', color: '#374151', marginBottom: '6px', display: 'block' }}>{t('location')}</label>
              <div style={{ position: 'relative' }}>
                <MapPin size={18} style={{ position: 'absolute', left: '15px', top: '50%', transform: 'translateY(-50%)', color: '#9CA3AF' }} />
                <input 
                  type="text" 
                  placeholder="Central Valley"
                  style={{ 
                    width: '100%', 
                    padding: '12px 12px 12px 45px', 
                    borderRadius: '14px', 
                    border: '2px solid #F3F4F6',
                    fontSize: '0.95rem',
                    outline: 'none'
                  }}
                />
              </div>
            </div>
          </div>

          <div>
            <label style={{ fontSize: '0.85rem', fontWeight: '800', color: '#374151', marginBottom: '6px', display: 'block' }}>{t('password_label')}</label>
            <div style={{ position: 'relative' }}>
              <Lock size={18} style={{ position: 'absolute', left: '15px', top: '50%', transform: 'translateY(-50%)', color: '#9CA3AF' }} />
              <input 
                type="password" 
                placeholder="Create a strong password"
                style={{ 
                  width: '100%', 
                  padding: '12px 12px 12px 45px', 
                  borderRadius: '14px', 
                  border: '2px solid #F3F4F6',
                  fontSize: '0.95rem',
                  outline: 'none'
                }}
              />
            </div>
          </div>

          <motion.button 
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={onRegister}
            style={{
              width: '100%',
              padding: '16px',
              background: '#2D5A27',
              color: 'white',
              border: 'none',
              borderRadius: '16px',
              fontSize: '1.1rem',
              fontWeight: '900',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '10px',
              marginTop: '15px',
              boxShadow: '0 8px 20px rgba(45, 90, 39, 0.3)'
            }}
          >
            {t('register')} <ArrowRight size={20} />
          </motion.button>
        </div>

        <p style={{ marginTop: '25px', color: '#9CA3AF', fontSize: '0.85rem', lineHeight: '1.4' }}>
          {t('terms_agreement')}
        </p>
      </motion.div>
    </div>
  );
};

export default Register;
