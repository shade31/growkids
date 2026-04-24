import React, { useEffect, useState } from 'react';
import { QrCode, Calendar, MapPin } from 'lucide-react';
import { supabase } from '../lib/supabase';
import { useNavigate } from 'react-router-dom';

export default function Subscription() {
  const navigate = useNavigate();
  const [sub, setSub] = useState(null);
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchData() {
      const { data: { session } } = await supabase.auth.getSession();
      if (!session) {
        setLoading(false);
        return;
      }

      const userId = session.user.id;

      // Получаем абонемент
      const { data: subscription } = await supabase.from('subscriptions').select('*').eq('user_id', userId).single();
      setSub(subscription);

      // Получаем бронирования (с JOIN'ом названия заведения)
      const { data: userBookings } = await supabase
        .from('bookings')
        .select(`
          id,
          booking_time,
          venues ( name )
        `)
        .eq('user_id', userId)
        .order('booking_time', { ascending: true });

      if (userBookings) setBookings(userBookings);
      setLoading(false);
    }
    fetchData();
  }, []);

  if (loading) return <div className="page-content" style={{ padding: '20px' }}>Загрузка...</div>;

  if (!sub) return (
    <div className="page-content" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: '100dvh' }}>
      <h2 style={{ marginBottom: '16px' }}>Нет активного абонемента</h2>
      <p style={{ textAlign: 'center', color: 'var(--text-muted)', marginBottom: '24px' }}>У вас пока нет абонемента или вы не авторизованы.</p>
      <button className="btn" onClick={() => navigate('/')}>Перейти в каталог</button>
    </div>
  );

  return (
    <div className="page-content" style={{ background: 'linear-gradient(180deg, var(--primary) 0%, var(--bg-color) 40%)', minHeight: '100dvh' }}>
      <h1 style={{ color: 'white', textAlign: 'center', marginBottom: '24px' }}>Абонемент</h1>
      
      <div className="card" style={{ padding: '32px 20px', textAlign: 'center', boxShadow: 'var(--shadow-md)' }}>
        <h2 style={{ fontSize: '24px', marginBottom: '4px' }}>KidsFit Базовый</h2>
        <p style={{ color: 'var(--text-muted)', marginBottom: '24px' }}>
          Действует до {new Date(sub.valid_until).toLocaleDateString('ru-RU')}
        </p>
        
        <div style={{ background: '#f0f0f0', width: '200px', height: '200px', margin: '0 auto', borderRadius: '16px', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '24px' }}>
          <QrCode size={150} color="var(--text-main)" />
        </div>
        
        <p style={{ fontSize: '14px', color: 'var(--text-muted)', marginBottom: '24px' }}>Покажите этот код на ресепшене</p>
        
        <div style={{ display: 'flex', justifyContent: 'center', borderTop: '1px solid var(--border-color)', paddingTop: '20px' }}>
          <div style={{ textAlign: 'center' }}>
            <p style={{ fontSize: '12px', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '1px' }}>Осталось занятий</p>
            <p style={{ fontSize: '32px', margin: 0, fontWeight: '800', color: 'var(--primary)' }}>{sub.visits_left}</p>
          </div>
        </div>
      </div>

      <h3 style={{ marginTop: '32px', marginBottom: '16px' }}>Мои записи ({bookings.length})</h3>
      
      {bookings.length === 0 ? (
        <p style={{ color: 'var(--text-muted)' }}>У вас нет предстоящих занятий.</p>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          {bookings.map(b => (
            <div key={b.id} className="card" style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
              <div style={{ background: 'var(--secondary-bg)', color: 'var(--secondary)', padding: '12px', borderRadius: '12px' }}>
                <Calendar size={24} />
              </div>
              <div style={{ flex: 1 }}>
                <h4 style={{ margin: '0 0 4px 0', fontSize: '16px' }}>{b.venues?.name || 'Заведение'}</h4>
                <p style={{ margin: 0, fontSize: '14px', color: 'var(--text-muted)' }}>
                  {new Date(b.booking_time).toLocaleString('ru-RU', { day: 'numeric', month: 'long', hour: '2-digit', minute: '2-digit' })}
                </p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
