import React from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import BottomNav from './components/BottomNav';
import Home from './pages/Home';
import Subscription from './pages/Subscription';
import Profile from './pages/Profile';
import Login from './pages/Login';
import Venue from './pages/Venue';

function Layout() {
  const location = useLocation();
  const hideNavRoutes = ['/login', '/venue'];
  const shouldHideNav = hideNavRoutes.some(route => location.pathname.includes(route));

  return (
    <>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/" element={<Home />} />
        <Route path="/subscription" element={<Subscription />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/venue/:id" element={<Venue />} />
      </Routes>
      {!shouldHideNav && <BottomNav />}
    </>
  );
}

function App() {
  return (
    <Router>
      <Layout />
    </Router>
  );
}

export default App;
