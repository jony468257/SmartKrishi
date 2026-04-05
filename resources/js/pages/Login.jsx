import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { LogIn, UserPlus, Sprout, ArrowRight, Mail, Lock } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const Login = ({ onLogin, onNavigateRegister }) => {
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
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        style={{
          width: '100%',
          maxWidth: '400px',
          background: 'white',
          padding: '40px 30px',
          borderRadius: '32px',
          boxShadow: '0 20px 50px rgba(45, 90, 39, 0.1)',
          textAlign: 'center'
        }}
      >
        <div style={{ 
          width: '80px', 
          height: '80px', 
          background: '#2D5A27', 
          borderRadius: '24px', 
          display: 'flex', 
          alignItems: 'center', 
          justifyContent: 'center', 
          margin: '0 auto 24px',
          boxShadow: '0 10px 20px rgba(45, 90, 39, 0.2)'
        }}>
          <Sprout color="white" size={40} />
        </div>

        <h2 style={{ fontSize: '2rem', color: '#111827', fontWeight: '900', marginBottom: '8px' }}>AgriConnect</h2>
        <p style={{ color: '#6B7280', fontSize: '1.1rem', marginBottom: '32px' }}>{t('welcome_message')}</p>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', textAlign: 'left' }}>
          <div>
            <label style={{ fontSize: '0.9rem', fontWeight: '800', color: '#374151', marginBottom: '8px', display: 'block' }}>{t('email_label')}</label>
            <div style={{ position: 'relative' }}>
              <Mail size={18} style={{ position: 'absolute', left: '15px', top: '50%', transform: 'translateY(-50%)', color: '#9CA3AF' }} />
              <input 
                type="email" 
                placeholder="jony@farm.com"
                defaultValue="jony@farm.com"
                style={{ 
                  width: '100%', 
                  padding: '14px 14px 14px 45px', 
                  borderRadius: '16px', 
                  border: '2px solid #F3F4F6',
                  fontSize: '1rem',
                  outline: 'none'
                }}
              />
            </div>
          </div>

          <div>
            <label style={{ fontSize: '0.9rem', fontWeight: '800', color: '#374151', marginBottom: '8px', display: 'block' }}>{t('password_label')}</label>
            <div style={{ position: 'relative' }}>
              <Lock size={18} style={{ position: 'absolute', left: '15px', top: '50%', transform: 'translateY(-50%)', color: '#9CA3AF' }} />
              <input 
                type="password" 
                placeholder="••••••••"
                defaultValue="password123"
                style={{ 
                  width: '100%', 
                  padding: '14px 14px 14px 45px', 
                  borderRadius: '16px', 
                  border: '2px solid #F3F4F6',
                  fontSize: '1rem',
                  outline: 'none'
                }}
              />
            </div>
          </div>

          <motion.button 
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={onLogin}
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
              marginTop: '10px',
              boxShadow: '0 8px 20px rgba(45, 90, 39, 0.3)'
            }}
          >
            {t('sign_in')} <ArrowRight size={20} />
          </motion.button>
        </div>

        <div style={{ marginTop: '30px', color: '#6B7280', fontSize: '0.95rem', fontWeight: '600' }}>
          {t('no_account')} {' '}
          <span 
            onClick={onNavigateRegister}
            style={{ color: '#FBC02D', cursor: 'pointer', fontWeight: '800' }}>
            {t('register')}
          </span>
        </div>
      </motion.div>
    </div>
  );
};

export default Login;
