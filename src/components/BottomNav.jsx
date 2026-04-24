import React from 'react';
import { NavLink } from 'react-router-dom';
import { Home, QrCode, User } from 'lucide-react';
import './BottomNav.css';

export default function BottomNav() {
  return (
    <div className="bottom-nav glass">
      <NavLink to="/" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
        <Home size={24} />
        <span>Каталог</span>
      </NavLink>
      <NavLink to="/subscription" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
        <QrCode size={24} />
        <span>Абонемент</span>
      </NavLink>
      <NavLink to="/profile" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
        <User size={24} />
        <span>Профиль</span>
      </NavLink>
    </div>
  );
}
