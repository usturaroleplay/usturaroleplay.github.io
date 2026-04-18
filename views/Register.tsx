import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Lock, User, ArrowRight, AlertCircle, Mail, Database } from 'lucide-react';
import Captcha from '../components/Captcha';

const Register: React.FC = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    setTimeout(() => {
      setLoading(false);
      navigate('/login');
    }, 1500);
  };

  return (
    <div className="min-h-screen w-full flex items-center justify-center relative bg-[#050505] overflow-hidden">
      
      {/* Background Image & Overlay */}
      <div className="absolute inset-0 z-0">
        {/* YOL: /assets/login-bg.jpg */}
        <img 
          src="/assets/login-bg.jpg" 
          alt="Register Background" 
          className="w-full h-full object-cover opacity-20"
          onError={(e) => { e.currentTarget.src = "https://picsum.photos/1920/1080?grayscale&blur=2" }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-[#050505]/80 to-transparent" />
        <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=\'0 0 200 200\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cfilter id=\'noiseFilter\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'0.65\' numOctaves=\'3\' stitchTiles=\'stitch\'/%3E%3C/filter%3E%3Crect width=\'100%25\' height=\'100%25\' filter=\'url(%23noiseFilter)\'/%3E%3C/svg%3E")' }} />
      </div>

      <div className="relative z-10 w-full max-w-[420px] p-6">
        
        {/* Main Card */}
        <div className="relative bg-black/40 backdrop-blur-2xl border border-white/10 p-10 overflow-hidden group rounded-[2.5rem] shadow-[0_0_60px_rgba(0,0,0,0.6)]">
          
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1/2 h-1 bg-gradient-to-r from-transparent via-anver-accent/50 to-transparent blur-sm"></div>
          
          <div className="text-center mb-10">
            <div className="inline-flex items-center justify-center w-20 h-20 bg-anver-accent/10 border border-anver-accent/50 rounded-2xl mb-6 shadow-[0_0_30px_rgba(204,255,0,0.1)] p-4">
              {/* YOL: /assets/logo.png */}
              <img 
                src="/assets/logo.png" 
                alt="Logo"
                className="w-full h-full object-contain"
                onError={(e) => { e.currentTarget.src = "https://api.dicebear.com/9.x/identicon/svg?seed=Anver" }}
              />
            </div>
            <h1 className="font-display font-black text-3xl text-white uppercase tracking-tighter mb-1">
              KAYIT <span className="text-anver-accent">OL</span>
            </h1>
            <div className="flex items-center justify-center gap-2 text-anver-dim text-[10px] tracking-widest uppercase mt-2">
                <Database size={12} className="text-anver-accent" />
                <span>MTA Hesabı Entegre</span>
            </div>
          </div>

          <form onSubmit={handleRegister} className="space-y-4">
            
            <div className="space-y-1">
              <label className="text-[10px] uppercase tracking-[0.2em] text-anver-dim font-bold block mb-2 pl-2">Kullanıcı Adı</label>
              <div className="relative group/input">
                <User className="absolute left-5 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500 group-focus-within/input:text-anver-accent transition-colors" />
                <input 
                  type="text" 
                  required
                  className="w-full bg-black/30 border border-white/10 rounded-2xl py-4 pl-12 pr-4 text-white text-sm placeholder-zinc-700 focus:outline-none focus:border-anver-accent/50 focus:bg-white/[0.05] transition-all font-medium"
                  placeholder="Oyun İçi İsim"
                />
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-[10px] uppercase tracking-[0.2em] text-anver-dim font-bold block mb-2 pl-2">E-Posta</label>
              <div className="relative group/input">
                <Mail className="absolute left-5 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500 group-focus-within/input:text-anver-accent transition-colors" />
                <input 
                  type="email" 
                  required
                  className="w-full bg-black/30 border border-white/10 rounded-2xl py-4 pl-12 pr-4 text-white text-sm placeholder-zinc-700 focus:outline-none focus:border-anver-accent/50 focus:bg-white/[0.05] transition-all font-medium"
                  placeholder="E-Posta Adresi"
                />
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-[10px] uppercase tracking-[0.2em] text-anver-dim font-bold block mb-2 pl-2">Şifre</label>
              <div className="relative group/input">
                <Lock className="absolute left-5 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500 group-focus-within/input:text-anver-accent transition-colors" />
                <input 
                  type="password" 
                  required
                  className="w-full bg-black/30 border border-white/10 rounded-2xl py-4 pl-12 pr-4 text-white text-sm placeholder-zinc-700 focus:outline-none focus:border-anver-accent/50 focus:bg-white/[0.05] transition-all font-medium"
                  placeholder="Güçlü Şifre"
                />
              </div>
            </div>

            <div className="pt-2 rounded-2xl overflow-hidden">
                <Captcha />
            </div>

            {error && (
              <div className="flex items-center gap-2 text-red-400 text-xs uppercase tracking-wider bg-red-900/10 p-3 border border-red-900/20 rounded-xl">
                <AlertCircle size={14} />
                {error}
              </div>
            )}

            <button 
              type="submit"
              disabled={loading}
              className="
                relative w-full bg-anver-accent text-black font-display font-black uppercase tracking-widest py-4 rounded-2xl
                hover:bg-white hover:shadow-[0_0_30px_rgba(255,255,255,0.3)]
                transition-all duration-300 
                disabled:opacity-50 disabled:cursor-not-allowed 
                flex items-center justify-center gap-2 group/btn mt-6
              "
            >
              {loading ? 'KAYIT YAPILIYOR...' : 'HESAP OLUŞTUR'}
              {!loading && <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />}
            </button>
          </form>

          <div className="mt-8 text-center pt-6 border-t border-white/5">
            <p className="text-zinc-500 text-xs uppercase tracking-wider mb-2">Zaten hesabın var mı?</p>
            <Link to="/login" className="font-bold text-white hover:text-anver-accent transition-colors uppercase text-sm tracking-widest">
              Giriş Yap
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Register;