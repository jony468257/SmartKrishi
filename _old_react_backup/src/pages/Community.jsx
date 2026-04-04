import React, { useState } from 'react';
import { 
  MessageSquare, 
  ThumbsUp, 
  Share2, 
  Award, 
  Search, 
  User,
  Plus,
  Send,
  MoreHorizontal,
  ChevronDown,
  ChevronUp
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import mockData from '../data/mock_data.json';

import { useLanguage } from '../context/LanguageContext';

const Community = () => {
  const { t } = useLanguage();
  const [expandedPosts, setExpandedPosts] = useState([1, 2, 3]); 
  const [likes, setLikes] = useState({}); 

  const toggleExpand = (id) => {
    setExpandedPosts(prev => 
      prev.includes(id) ? prev.filter(p => p !== id) : [...prev, id]
    );
  };

  const handleLike = (id, type) => {
    const key = `${type}-${id}`;
    setLikes(prev => ({
      ...prev,
      [key]: (prev[key] || 0) + 1
    }));
  };

  return (
    <div className="community" style={{ paddingBottom: '100px' }}>
      <header style={{ marginBottom: '25px' }}>
        <h2 style={{ fontSize: '2rem', color: '#2D5A27', fontWeight: '800' }}>{t('community_forum')}</h2>
        <p style={{ color: '#6B7280', fontSize: '1.1rem' }}>{t('community_subtitle')}</p>
      </header>

      {/* Global Search */}
      <div style={{ position: 'relative', marginBottom: '30px' }}>
        <Search size={20} style={{ position: 'absolute', left: '15px', top: '50%', transform: 'translateY(-50%)', color: '#8D6E63' }} />
        <input 
          type="text" 
          placeholder={t('search')} 
          style={{ 
            width: '100%', 
            padding: '16px 16px 16px 50px', 
            borderRadius: '18px', 
            border: '2px solid #EADDD7',
            background: 'white',
            fontSize: '1rem',
            outline: 'none',
            boxShadow: '0 4px 12px rgba(93, 64, 55, 0.05)'
          }}
        />
      </div>

      {/* Posts List */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '25px' }}>
        {mockData.forum_posts.map((post) => {
          const postComments = mockData.forum_comments.filter(c => c.post_id === post.id);
          const isExpanded = expandedPosts.includes(post.id);
          const postLikeCount = (post.likes || 0) + (likes[`post-${post.id}`] || 0);

          return (
            <motion.div 
              key={post.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="card"
              style={{ 
                padding: '0', 
                overflow: 'hidden', 
                background: 'white',
                border: '1px solid #EADDD7',
                borderRadius: '24px'
              }}
            >
              {/* Post Content */}
              <div style={{ padding: '24px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '16px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <div style={{ 
                      width: '44px', 
                      height: '44px', 
                      borderRadius: '14px', 
                      background: post.user_id === 2 ? '#FEF3C7' : '#F1F8E9', 
                      display: 'flex', 
                      alignItems: 'center', 
                      justifyContent: 'center',
                      fontSize: '1.2rem',
                      border: `1px solid ${post.user_id === 2 ? '#FBC02D' : '#2D5A27'}`
                    }}>
                      {post.user_id === 2 ? '🎓' : '👨‍🌾'}
                    </div>
                    <div>
                      <h4 style={{ fontSize: '1rem', fontWeight: '800', color: '#5D4037', display: 'flex', alignItems: 'center', gap: '6px' }}>
                        {post.user_name}
                        {post.user_id === 2 && <Award size={14} color="#FBC02D" fill="#FBC02D" />}
                      </h4>
                      <span style={{ fontSize: '0.8rem', color: '#9CA3AF' }}>{new Date(post.created_at).toLocaleDateString()}</span>
                    </div>
                  </div>
                  <MoreHorizontal size={20} color="#9CA3AF" />
                </div>

                <h3 style={{ fontSize: '1.3rem', fontWeight: '900', color: '#1F2937', marginBottom: '12px', lineHeight: '1.4' }}>
                  {post.title}
                </h3>
                <p style={{ fontSize: '1rem', color: '#4B5563', marginBottom: '20px', lineHeight: '1.6' }}>
                  {post.content}
                </p>

                <div style={{ display: 'flex', gap: '20px', borderTop: '1px solid #F3F4F6', paddingTop: '20px' }}>
                  <motion.button 
                    whileTap={{ scale: 0.9 }}
                    onClick={() => handleLike(post.id, 'post')}
                    style={{ display: 'flex', alignItems: 'center', gap: '8px', background: 'none', border: 'none', color: likes[`post-${post.id}`] ? '#2D5A27' : '#6B7280', fontSize: '0.9rem', fontWeight: '800', cursor: 'pointer' }}
                  >
                    <ThumbsUp size={18} fill={likes[`post-${post.id}`] ? '#2D5A27' : 'none'} /> {postLikeCount}
                  </motion.button>
                  <button 
                    onClick={() => toggleExpand(post.id)}
                    style={{ display: 'flex', alignItems: 'center', gap: '8px', background: 'none', border: 'none', color: '#6B7280', fontSize: '0.9rem', fontWeight: '800', cursor: 'pointer' }}
                  >
                    <MessageSquare size={18} /> {postComments.length}
                  </button>
                  <button style={{ display: 'flex', alignItems: 'center', gap: '8px', background: 'none', border: 'none', color: '#6B7280', fontSize: '0.9rem', fontWeight: '800', cursor: 'pointer' }}>
                    <Share2 size={18} />
                  </button>
                </div>
              </div>

              {/* Nested Comments Area */}
              <AnimatePresence>
                {isExpanded && (
                  <motion.div 
                    initial={{ height: 0 }}
                    animate={{ height: 'auto' }}
                    exit={{ height: 0 }}
                    style={{ overflow: 'hidden', background: '#F9FAFB', borderTop: '1px solid #F3F4F6' }}
                  >
                    <div style={{ padding: '20px 24px' }}>
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                        {postComments.map((comment) => (
                          <div key={comment.id} style={{ display: 'flex', gap: '12px' }}>
                            <div style={{ 
                              width: '32px', 
                              height: '32px', 
                              borderRadius: '10px', 
                              background: comment.user_id === 2 ? '#FEF3C7' : '#F1F8E9', 
                              display: 'flex', 
                              alignItems: 'center', 
                              justifyContent: 'center',
                              fontSize: '0.9rem',
                              flexShrink: 0
                            }}>
                              {comment.user_id === 2 ? '🎓' : (comment.user_id === 3 ? '🧪' : '👨‍🌾')}
                            </div>
                            <div style={{ flex: 1 }}>
                              <div style={{ background: 'white', padding: '12px 16px', borderRadius: '0 16px 16px 16px', boxShadow: '0 2px 4px rgba(0,0,0,0.02)' }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
                                  <span style={{ fontSize: '0.85rem', fontWeight: '800', color: '#5D4037' }}>{comment.user_name}</span>
                                  <span style={{ fontSize: '0.7rem', color: '#9CA3AF' }}>{new Date(comment.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                                </div>
                                <p style={{ fontSize: '0.9rem', color: '#4B5563', lineHeight: '1.4' }}>{comment.comment}</p>
                              </div>
                              <div style={{ display: 'flex', gap: '15px', marginTop: '6px', marginLeft: '4px' }}>
                                <button 
                                  onClick={() => handleLike(comment.id, 'comment')}
                                  style={{ background: 'none', border: 'none', padding: 0, fontSize: '0.75rem', fontWeight: '800', color: likes[`comment-${comment.id}`] ? '#2D5A27' : '#9CA3AF', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '4px' }}
                                >
                                  {(comment.likes || 0) + (likes[`comment-${comment.id}`] || 0)}
                                </button>
                                <button style={{ background: 'none', border: 'none', padding: 0, fontSize: '0.75rem', fontWeight: '800', color: '#9CA3AF', cursor: 'pointer' }}>
                                  {t('reply')}
                                </button>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>

                      {/* Comment Input */}
                      <div style={{ marginTop: '25px', display: 'flex', gap: '12px', alignItems: 'center' }}>
                         <div style={{ width: '32px', height: '32px', borderRadius: '10px', background: '#2D5A27', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.8rem', fontWeight: 'bold' }}>J</div>
                         <div style={{ flex: 1, position: 'relative' }}>
                            <input 
                              type="text" 
                              placeholder={t('write_comment')}
                              style={{ 
                                width: '100%', 
                                padding: '12px 45px 12px 15px', 
                                borderRadius: '14px', 
                                border: '1px solid #E5E7EB',
                                fontSize: '0.9rem',
                                outline: 'none'
                              }}
                            />
                            <Send size={18} style={{ position: 'absolute', right: '15px', top: '50%', transform: 'translateY(-50%)', color: '#2D5A27', cursor: 'pointer' }} />
                         </div>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          );
        })}
      </div>

      {/* Floating Action Button for New Post */}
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
          background: 'linear-gradient(135deg, #2D5A27, #4A7C44)',
          color: 'white',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          boxShadow: '0 8px 30px rgba(45, 90, 39, 0.4)',
          border: 'none',
          cursor: 'pointer',
          zIndex: 1000
        }}
      >
        <Plus size={32} strokeWidth={3} />
      </motion.button>
    </div>
  );
};

export default Community;
