import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ChevronLeft, Star, MapPin, Clock, AlertCircle } from 'lucide-react';
import { supabase } from '../lib/supabase';

export default function Venue() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [venue, setVenue] = useState(null);
  const [loading, setLoading] = useState(true);
  const [bookingLoading, setBookingLoading] = useState(false);

  useEffect(() => {
    async function fetchVenue() {
      const { data, error } = await supabase.from('venues').select('*').eq('id', id).single();
      if (data) setVenue(data);
      setLoading(false);
    }
    fetchVenue();
  }, [id]);

  const handleBooking = async () => {
    setBookingLoading(true);
    try {
      const { data: { session } } = await supabase.auth.getSession();
      if (!session) {
        alert('Пожалуйста, войдите в аккаунт, чтобы записаться.');
        navigate('/login');
        return;
      }

      const userId = session.user.id;

      // 1. Проверяем абонемент
      let { data: sub } = await supabase.from('subscriptions').select('*').eq('user_id', userId).single();
      
      if (!sub) {
        // Для MVP: если абонемента нет, автоматически дарим тестовый на 8 занятий
        const { data: newSub } = await supabase.from('subscriptions').insert({ user_id: userId, visits_left: 8 }).select().single();
        sub = newSub;
        alert('Мы подарили вам тестовый абонемент на 8 занятий!');
      }

      if (sub && sub.visits_left > 0) {
        // 2. Списываем занятие
        await supabase.from('subscriptions').update({ visits_left: sub.visits_left - 1 }).eq('id', sub.id);
        
        // 3. Создаем запись (мокаем время на завтрашний день)
        const tomorrow = new Date();
        tomorrow.setDate(tomorrow.getDate() + 1);
        tomorrow.setHours(15, 0, 0, 0);

        await supabase.from('bookings').insert({
          user_id: userId,
          venue_id: venue.id,
          booking_time: tomorrow.toISOString()
        });

        alert('Вы успешно записаны! 1 занятие списано с абонемента.');
        navigate('/subscription');
      } else {
        alert('У вас закончились занятия в абонементе.');
      }
    } catch (error) {
      console.error(error);
      alert('Произошла ошибка при записи.');
    } finally {
      setBookingLoading(false);
    }
  };

  if (loading) return <div className="page-content" style={{ padding: '20px' }}>Загрузка...</div>;
  if (!venue) return <div className="page-content" style={{ padding: '20px' }}>Заведение не найдено</div>;

  return (
    <div style={{ paddingBottom: '100px', backgroundColor: 'var(--bg-color)', minHeight: '100dvh' }}>
      {/* Header Image */}
      <div style={{ height: '250px', background: venue.category === 'Бассейн' ? 'linear-gradient(120deg, #84fab0 0%, #8fd3f4 100%)' : 'linear-gradient(45deg, #FF9A9E 0%, #FECFEF 100%)', position: 'relative' }}>
        <button 
          onClick={() => navigate(-1)}
          style={{ position: 'absolute', top: '24px', left: '20px', background: 'rgba(255,255,255,0.9)', border: 'none', borderRadius: '50%', width: '40px', height: '40px', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}>
          <ChevronLeft size={24} />
        </button>
      </div>

      {/* Content */}
      <div style={{ padding: '20px', marginTop: '-24px', background: 'var(--bg-color)', borderRadius: '24px 24px 0 0', position: 'relative' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '16px' }}>
          <h1 style={{ fontSize: '24px', margin: 0, flex: 1 }}>{venue.name}</h1>
          <div style={{ display: 'flex', alignItems: 'center', gap: '4px', background: 'white', padding: '4px 8px', borderRadius: '12px', boxShadow: 'var(--shadow-sm)' }}>
            <Star size={16} color="#FFD166" fill="#FFD166" />
            <span style={{ fontWeight: '700', fontSize: '14px' }}>{venue.rating}</span>
          </div>
        </div>

        <p style={{ color: 'var(--text-muted)', marginBottom: '24px' }}>{venue.category} • От 3 до 14 лет</p>

        <div className="card" style={{ marginBottom: '24px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div style={{ display: 'flex', gap: '12px', alignItems: 'flex-start' }}>
            <MapPin size={20} color="var(--primary)" />
            <div>
              <h3 style={{ margin: '0 0 4px 0', fontSize: '16px' }}>Адрес</h3>
              <p style={{ margin: 0, fontSize: '14px', color: 'var(--text-muted)' }}>{venue.address}</p>
            </div>
          </div>
          <div style={{ display: 'flex', gap: '12px', alignItems: 'flex-start' }}>
            <Clock size={20} color="var(--primary)" />
            <div>
              <h3 style={{ margin: '0 0 4px 0', fontSize: '16px' }}>Время работы</h3>
              <p style={{ margin: 0, fontSize: '14px', color: 'var(--text-muted)' }}>Ежедневно 09:00 - 21:00</p>
            </div>
          </div>
        </div>

        <h2 style={{ fontSize: '20px', marginBottom: '12px' }}>О заведении</h2>
        <p style={{ color: 'var(--text-muted)', lineHeight: '1.6', marginBottom: '24px' }}>
          {venue.description || 'Описание пока не добавлено.'}
        </p>

        <div style={{ background: 'var(--secondary-bg)', padding: '16px', borderRadius: '16px', display: 'flex', gap: '12px', alignItems: 'flex-start' }}>
          <AlertCircle size={20} color="var(--secondary)" style={{ flexShrink: 0 }} />
          <div>
            <h3 style={{ margin: '0 0 4px 0', fontSize: '14px', color: 'var(--secondary)' }}>Требования</h3>
            <p style={{ margin: 0, fontSize: '14px', color: 'var(--text-main)' }}>{venue.requirements || 'Специфических требований нет.'}</p>
          </div>
        </div>
      </div>

      {/* Sticky Bottom Bar */}
      <div style={{ position: 'fixed', bottom: 0, maxWidth: '480px', width: '100%', padding: '20px', background: 'white', borderTop: '1px solid var(--border-color)', zIndex: 10 }}>
        <button onClick={handleBooking} disabled={bookingLoading} className="btn">
          {bookingLoading ? 'Оформляем...' : 'Записаться на занятие'}
        </button>
      </div>
    </div>
  );
}
