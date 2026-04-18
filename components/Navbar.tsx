import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { User, Wallet, LogOut } from 'lucide-react';

const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    // Check auth state from localStorage
    const checkAuth = () => {
      const auth = localStorage.getItem('isAuthenticated');
      setIsLoggedIn(auth === 'true');
    };

    checkAuth();
    window.addEventListener('scroll', handleScroll);
    
    return () => window.removeEventListener('scroll', handleScroll);
  }, [location]); 

  const handleLogout = (e: React.MouseEvent) => {
    e.preventDefault();
    localStorage.removeItem('isAuthenticated');
    setIsLoggedIn(false);
    navigate('/');
  };

  const isAuthPage = location.pathname === '/login' || location.pathname === '/register';

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ease-in-out ${
        scrolled ? 'py-4 bg-black/80 backdrop-blur-md border-b border-white/5' : 'py-8 bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        {/* Logo Area */}
        <Link to="/" className="group flex items-center gap-3">
          <div className="relative w-10 h-10 flex items-center justify-center bg-white/5 border border-white/10 rounded-xl group-hover:border-anver-accent/50 transition-all duration-300 overflow-hidden p-1.5">
             {/* Logo Icon stays as image or placeholder because it's the brand symbol */}
             <img 
               src="/assets/logo.png" 
               alt="Logo" 
               className="w-full h-full object-contain opacity-90 group-hover:opacity-100 transition-opacity"
               onError={(e) => {
                 e.currentTarget.src = "https://api.dicebear.com/9.x/identicon/svg?seed=Anver";
               }}
             />
          </div>
          <div className="flex flex-col justify-center h-10">
            {/* CSS BASED TEXT LOGO INSTEAD OF IMAGE */}
            <div className="flex items-baseline gap-1">
              <span className="font-display font-black text-xl text-white tracking-tighter leading-none group-hover:text-anver-accent transition-colors">
                ANVER
              </span>
              <div className="w-1.5 h-1.5 bg-anver-accent rounded-full animate-pulse"></div>
            </div>
            <span className="font-sans text-[9px] tracking-[0.3em] text-anver-dim uppercase leading-none pl-0.5">Medya</span>
          </div>
        </Link>

        {/* Actions */}
        {!isAuthPage && (
          <div className="flex items-center gap-4">
            {isLoggedIn && (
              <Link 
                to="/balance" 
                className="hidden md:flex items-center gap-2 px-5 py-2.5 rounded-lg bg-anver-accent/10 border border-anver-accent/20 text-anver-accent text-sm font-bold uppercase tracking-wider transition-all duration-300 hover:bg-anver-accent hover:text-black hover:scale-105"
              >
                <Wallet size={16} />
                <span>Bakiye / Market</span>
              </Link>
            )}

            {isLoggedIn ? (
              <button 
                onClick={handleLogout}
                className="flex items-center gap-2 px-5 py-2.5 rounded-lg bg-red-900/20 border border-red-900/30 text-red-400 text-sm font-medium transition-all duration-300 hover:bg-red-600 hover:text-white hover:scale-105"
              >
                <LogOut size={16} />
                <span>Çıkış Yap</span>
              </button>
            ) : (
              <Link 
                to="/login" 
                className="flex items-center gap-2 px-5 py-2.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-sm font-medium transition-all duration-300 hover:scale-105 text-white"
              >
                <User size={16} />
                <span>Giriş Yap</span>
              </Link>
            )}
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;