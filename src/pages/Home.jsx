import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { supabase } from '../lib/supabase';

export default function Home() {
  const [venues, setVenues] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchVenues() {
      const { data, error } = await supabase.from('venues').select('*');
      if (!error && data) {
        setVenues(data);
      }
      setLoading(false);
    }
    fetchVenues();
  }, []);

  return (
    <div className="page-content">
      <h1>Куда пойдем?</h1>
      
      <div className="categories" style={{ display: 'flex', gap: '12px', overflowX: 'auto', paddingBottom: '16px', margin: '0 -20px', padding: '0 20px 16px' }}>
        <div className="category-pill active" style={{ padding: '8px 16px', background: 'var(--primary)', color: '#fff', borderRadius: '20px', fontWeight: '700', whiteSpace: 'nowrap' }}>Все</div>
        <div className="category-pill" style={{ padding: '8px 16px', background: '#fff', border: '1px solid var(--border-color)', borderRadius: '20px', fontWeight: '600', whiteSpace: 'nowrap' }}>Спорт</div>
        <div className="category-pill" style={{ padding: '8px 16px', background: '#fff', border: '1px solid var(--border-color)', borderRadius: '20px', fontWeight: '600', whiteSpace: 'nowrap' }}>Бассейн</div>
        <div className="category-pill" style={{ padding: '8px 16px', background: '#fff', border: '1px solid var(--border-color)', borderRadius: '20px', fontWeight: '600', whiteSpace: 'nowrap' }}>Творчество</div>
      </div>

      <div className="venues-list" style={{ display: 'flex', flexDirection: 'column', gap: '16px', marginTop: '16px' }}>
        {loading && <p style={{ textAlign: 'center', color: 'var(--text-muted)' }}>Загрузка заведений из базы...</p>}
        
        {!loading && venues.length === 0 && (
          <p style={{ textAlign: 'center', color: 'var(--text-muted)' }}>В базе пока нет заведений.</p>
        )}

        {venues.map((venue) => (
          <Link key={venue.id} to={`/venue/${venue.id}`} style={{ textDecoration: 'none', color: 'inherit' }}>
            <div className="card venue-card" style={{ padding: 0, overflow: 'hidden' }}>
              <div style={{ height: '140px', background: venue.category === 'Бассейн' ? 'linear-gradient(120deg, #84fab0 0%, #8fd3f4 100%)' : 'linear-gradient(45deg, #FF9A9E 0%, #FECFEF 100%)', position: 'relative' }}>
                <div style={{ position: 'absolute', top: '12px', right: '12px', background: 'rgba(255,255,255,0.9)', padding: '4px 8px', borderRadius: '12px', fontSize: '12px', fontWeight: '700' }}>⭐ {venue.rating}</div>
              </div>
              <div style={{ padding: '16px' }}>
                <h3 style={{ margin: '0 0 4px 0', fontSize: '18px' }}>{venue.name}</h3>
                <p style={{ fontSize: '14px', color: 'var(--text-muted)', marginBottom: '8px' }}>{venue.category}</p>
                <p style={{ fontSize: '12px', color: 'var(--primary)', fontWeight: '700' }}>{venue.address}</p>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
