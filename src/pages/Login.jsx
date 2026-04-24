import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { supabase } from '../lib/supabase';

export default function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [isRegister, setIsRegister] = useState(false);

  const handleAuth = async (e) => {
    e.preventDefault();
    setLoading(true);
    
    try {
      if (isRegister) {
        // Регистрация
        const { error } = await supabase.auth.signUp({ email, password });
        if (error) throw error;
        alert('Регистрация успешна! Теперь вы можете войти.');
        setIsRegister(false);
      } else {
        // Вход
        const { error } = await supabase.auth.signInWithPassword({ email, password });
        if (error) throw error;
        navigate('/');
      }
    } catch (error) {
      alert(error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page-content" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', minHeight: '100dvh', background: 'white' }}>
      <div style={{ textAlign: 'center', marginBottom: '40px' }}>
        <h1 style={{ color: 'var(--primary)', fontSize: '36px', marginBottom: '8px' }}>KidsFit</h1>
        <p style={{ color: 'var(--text-muted)' }}>Единый абонемент для детей</p>
      </div>

      <form onSubmit={handleAuth} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
        <div className="input-group">
          <label>Email</label>
          <input 
            type="email" 
            placeholder="ваш@email.com" 
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>
        <div className="input-group">
          <label>Пароль</label>
          <input 
            type="password" 
            placeholder="Минимум 6 символов" 
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>
        
        <button type="submit" className="btn" disabled={loading} style={{ marginTop: '16px' }}>
          {loading ? 'Загрузка...' : (isRegister ? 'Зарегистрироваться' : 'Войти')}
        </button>
      </form>
      
      <p style={{ textAlign: 'center', marginTop: '24px', color: 'var(--text-muted)', fontSize: '14px' }}>
        {isRegister ? 'Уже есть аккаунт?' : 'Нет аккаунта?'}
        <span 
          onClick={() => setIsRegister(!isRegister)} 
          style={{ color: 'var(--primary)', fontWeight: '700', cursor: 'pointer', marginLeft: '6px' }}
        >
          {isRegister ? 'Войти' : 'Зарегистрироваться'}
        </span>
      </p>
    </div>
  );
}
