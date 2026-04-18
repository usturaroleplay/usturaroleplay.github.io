import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Lock, User, ArrowRight, AlertCircle, CornerDownLeft } from 'lucide-react';
import Captcha from '../components/Captcha';

const Login: React.FC = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    setTimeout(() => {
      setLoading(false);
      localStorage.setItem('isAuthenticated', 'true');
      navigate('/balance');
    }, 1500);
  };

  return (
    <div className="min-h-screen w-full flex items-center justify-center relative bg-[#050505] overflow-hidden">
      
      {/* Background Image & Overlay */}
      <div className="absolute inset-0 z-0">
        {/* YOL: /assets/login-bg.jpg */}
        <img 
          src="/assets/login-bg.jpg" 
          alt="Login Background" 
          className="w-full h-full object-cover opacity-20"
          onError={(e) => { e.currentTarget.src = "https://picsum.photos/1920/1080?grayscale&blur=2" }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-[#050505]/80 to-transparent" />
        <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=\'0 0 200 200\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cfilter id=\'noiseFilter\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'0.65\' numOctaves=\'3\' stitchTiles=\'stitch\'/%3E%3C/filter%3E%3Crect width=\'100%25\' height=\'100%25\' filter=\'url(%23noiseFilter)\'/%3E%3C/svg%3E")' }} />
      </div>

      <div className="relative z-10 w-full max-w-[420px] p-6">
        
        <div className="relative bg-black/40 backdrop-blur-2xl border border-white/10 p-10 overflow-hidden group rounded-[2.5rem] shadow-[0_0_60px_rgba(0,0,0,0.6)]">
          
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1/2 h-1 bg-gradient-to-r from-transparent via-anver-accent/50 to-transparent blur-sm"></div>

          <div className="text-center mb-10">
            <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-white/10 to-transparent border border-white/10 rounded-2xl mb-6 group-hover:border-anver-accent/50 transition-all duration-500 shadow-xl p-4">
              {/* YOL: /assets/logo.png */}
              <img 
                src="/assets/logo.png" 
                alt="Logo" 
                className="w-full h-full object-contain drop-shadow-[0_0_10px_rgba(255,255,255,0.3)]"
                onError={(e) => { e.currentTarget.src = "https://api.dicebear.com/9.x/identicon/svg?seed=Anver" }}
              />
            </div>
            <h1 className="font-display font-black text-3xl text-white uppercase tracking-tighter mb-1">
              Giriş <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-500">Yap</span>
            </h1>
            <p className="text-anver-dim text-xs tracking-widest uppercase">Sentinel Deathplay</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-6">
            
            <div className="space-y-2">
              <label className="text-[10px] uppercase tracking-[0.2em] text-anver-dim font-bold block mb-2 pl-2">Kullanıcı Adı</label>
              <div className="relative group/input">
                <User className="absolute left-5 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500 group-focus-within/input:text-anver-accent transition-colors" />
                <input 
                  type="text" 
                  required
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="w-full bg-black/30 border border-white/10 rounded-2xl py-4 pl-12 pr-4 text-white text-sm placeholder-zinc-700 focus:outline-none focus:border-anver-accent/50 focus:bg-white/[0.05] transition-all font-medium"
                  placeholder="Kullanıcı Adı"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-[10px] uppercase tracking-[0.2em] text-anver-dim font-bold block mb-2 pl-2">Şifre</label>
              <div className="relative group/input">
                <Lock className="absolute left-5 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500 group-focus-within/input:text-anver-accent transition-colors" />
                <input 
                  type="password" 
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full bg-black/30 border border-white/10 rounded-2xl py-4 pl-12 pr-4 text-white text-sm placeholder-zinc-700 focus:outline-none focus:border-anver-accent/50 focus:bg-white/[0.05] transition-all font-medium"
                  placeholder="••••••••"
                />
              </div>
            </div>

            <div className="rounded-2xl overflow-hidden border border-white/5">
               <Captcha />
            </div>

            {error && (
              <div className="flex items-center gap-2 text-red-400 text-xs uppercase tracking-wider bg-red-900/10 p-3 border border-red-900/20 rounded-xl animate-pulse">
                <AlertCircle size={14} />
                {error}
              </div>
            )}

            <button 
              type="submit"
              disabled={loading}
              className="
                relative w-full bg-white text-black font-display font-black uppercase tracking-widest py-4 rounded-2xl
                hover:bg-anver-accent hover:shadow-[0_0_30px_rgba(204,255,0,0.3)]
                transition-all duration-300 
                disabled:opacity-50 disabled:cursor-not-allowed 
                flex items-center justify-center gap-2 group/btn mt-4
              "
            >
              {loading ? 'YÜKLENİYOR...' : 'GİRİŞ YAP'}
              {!loading && <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />}
            </button>
          </form>

          <div className="mt-8 text-center pt-6 border-t border-white/5 flex flex-col gap-4">
            <p className="text-zinc-500 text-xs uppercase tracking-wider">
              Hala bir hesabın yok mu?
            </p>
            <Link 
              to="/register" 
              className="font-display font-bold text-lg text-anver-accent uppercase tracking-widest hover:text-white transition-colors duration-300 hover:tracking-[0.2em]"
            >
              KAYIT OL
            </Link>
          </div>

          <div className="mt-6 text-center">
            <Link to="/" className="inline-flex items-center gap-2 text-[10px] uppercase tracking-widest text-zinc-600 hover:text-white transition-colors">
              <CornerDownLeft size={12} />
              Ana Sayfaya Dön
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;