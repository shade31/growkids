import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Settings, CreditCard, HelpCircle, ChevronRight, LogOut } from 'lucide-react';
import { supabase } from '../lib/supabase';

export default function Profile() {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setUser(session?.user ?? null);
    });

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
    });

    return () => subscription.unsubscribe();
  }, []);

  const handleLogout = async () => {
    await supabase.auth.signOut();
    navigate('/login');
  };

  if (!user) {
    return (
      <div className="page-content" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
        <h2 style={{ marginBottom: '16px' }}>Вы не авторизованы</h2>
        <button className="btn" onClick={() => navigate('/login')}>Войти в профиль</button>
      </div>
    );
  }

  return (
    <div className="page-content">
      <h1 style={{ marginBottom: '24px' }}>Профиль</h1>
      
      <div className="card" style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '32px' }}>
        <div style={{ width: '64px', height: '64px', borderRadius: '32px', background: 'var(--primary-light)', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '24px', fontWeight: 'bold', textTransform: 'uppercase' }}>
          {user.email?.[0] || 'П'}
        </div>
        <div style={{ overflow: 'hidden' }}>
          <h2 style={{ margin: '0 0 4px 0', fontSize: '20px', textOverflow: 'ellipsis', overflow: 'hidden' }}>{user.email}</h2>
          <p style={{ margin: 0, color: 'var(--text-muted)', fontSize: '14px' }}>Родитель</p>
        </div>
      </div>

      <h3 style={{ marginBottom: '16px' }}>Дети</h3>
      <div className="card" style={{ marginBottom: '12px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <div style={{ width: '40px', height: '40px', borderRadius: '20px', background: '#FFD166', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold' }}>С</div>
          <div>
            <p style={{ margin: 0, fontWeight: '700' }}>Санжар (Пример)</p>
            <p style={{ margin: 0, fontSize: '12px', color: 'var(--text-muted)' }}>6 лет</p>
          </div>
        </div>
        <ChevronRight size={20} color="var(--text-muted)" />
      </div>
      
      <button className="btn btn-secondary" style={{ marginBottom: '32px' }}>+ Добавить ребенка</button>

      <div className="card" style={{ padding: '0', marginBottom: '24px' }}>
        <div style={{ padding: '16px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderBottom: '1px solid var(--border-color)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <CreditCard size={20} color="var(--text-muted)" />
            <span style={{ fontWeight: '600' }}>Способы оплаты</span>
          </div>
          <ChevronRight size={20} color="var(--text-muted)" />
        </div>
        <div style={{ padding: '16px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <HelpCircle size={20} color="var(--text-muted)" />
            <span style={{ fontWeight: '600' }}>Поддержка</span>
          </div>
          <ChevronRight size={20} color="var(--text-muted)" />
        </div>
      </div>

      <button 
        onClick={handleLogout}
        className="btn" 
        style={{ background: 'transparent', color: '#FF3B30', border: '1px solid #FF3B30' }}
      >
        <LogOut size={20} />
        Выйти из аккаунта
      </button>
      
    </div>
  );
}
