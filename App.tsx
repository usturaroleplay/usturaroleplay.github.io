import React from 'react';
import { MemoryRouter, Routes, Route, useLocation } from 'react-router-dom';
import Landing from './views/Landing';
import Login from './views/Login';
import Register from './views/Register';
import Balance from './views/Balance';
import Navbar from './components/Navbar';

// Layout wrapper to conditionally render Navbar
const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const location = useLocation();
  const isDashboard = location.pathname === '/balance';
  const isAuthPage = location.pathname === '/login' || location.pathname === '/register';
  
  return (
    <div className="min-h-screen bg-[#050505] text-white selection:bg-anver-accent selection:text-black font-sans">
      {!isDashboard && <Navbar />}
      {children}
    </div>
  );
};

const App: React.FC = () => {
  return (
    <MemoryRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/balance" element={<Balance />} />
        </Routes>
      </Layout>
    </MemoryRouter>
  );
};

export default App;