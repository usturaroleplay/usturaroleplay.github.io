import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { 
  CreditCard, 
  History, 
  LogOut, 
  Wallet,
  ArrowUpRight,
  ArrowDownLeft,
  Bell,
  ShoppingCart,
  CornerDownLeft,
  Zap,
  Hammer,
  Construction
} from 'lucide-react';

const Balance: React.FC = () => {
  const [activeModal, setActiveModal] = useState<'default' | 'history' | null>(null);
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem('isAuthenticated');
    navigate('/');
  };

  const transactions = [
    { id: 1, type: 'deposit', amount: '', date: '12 Aralık 2025', status: 'Hesap Oluşturuldu' },
  ];

  return (
    <div className="flex min-h-screen bg-[#050505] overflow-hidden relative">
      
      <div className="absolute inset-0 pointer-events-none">
         <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-anver-accent/5 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/2"></div>
         <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-white/5 rounded-full blur-[100px] translate-y-1/2 -translate-x-1/2"></div>
         <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=\'0 0 200 200\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cfilter id=\'noiseFilter\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'0.65\' numOctaves=\'3\' stitchTiles=\'stitch\'/%3E%3C/filter%3E%3Crect width=\'100%25\' height=\'100%25\' filter=\'url(%23noiseFilter)\'/%3E%3C/svg%3E")' }} />
      </div>

      {activeModal && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-6">
          <div 
            className="absolute inset-0 bg-black/90 backdrop-blur-xl transition-opacity duration-300"
            onClick={() => setActiveModal(null)}
          ></div>
          
          <div className="relative z-10 flex flex-col items-center justify-center text-center animate-in zoom-in-95 fade-in duration-300 max-w-xl w-full">
             
             {/* AUTOMATIC MODAL ICON (CSS/SVG) */}
             <div className="w-24 h-24 bg-gradient-to-br from-anver-accent/20 to-transparent rounded-3xl flex items-center justify-center mb-8 border border-anver-accent/30 shadow-[0_0_50px_rgba(204,255,0,0.15)] p-5 rotate-3 hover:rotate-6 transition-transform duration-500">
                <Construction size={48} className="text-anver-accent animate-pulse" />
             </div>

             <h2 className="font-display font-black text-5xl md:text-7xl text-white mb-4 tracking-tighter drop-shadow-2xl uppercase leading-none">
               {activeModal === 'history' ? 'Yakında Eklenecek!' : 'YAKINDA!'}
             </h2>
             
             <p className="text-xl text-anver-dim font-light mb-10 tracking-wide max-w-md mx-auto">
               {activeModal === 'history' 
                 ? 'Bakiye sistemi aktif olmadığı için aktif değil.' 
                 : 'Ooops! Burası daha sonra açılacak.'}
             </p>

             <button 
                onClick={() => setActiveModal(null)}
                className="group relative px-10 py-4 bg-anver-accent text-black font-display font-black text-lg uppercase tracking-widest rounded-2xl hover:bg-white transition-all duration-300 hover:scale-105 shadow-[0_0_30px_rgba(204,255,0,0.3)] hover:shadow-white/30"
             >
                <span className="flex items-center gap-2">
                  <CornerDownLeft size={20} strokeWidth={2.5} className="group-hover:-translate-x-1 transition-transform" />
                  Geri Dön
                </span>
             </button>
          </div>
        </div>
      )}

      {/* Sidebar (Desktop) */}
      <aside className="hidden md:flex flex-col w-80 border-r border-white/5 bg-black/40 backdrop-blur-2xl p-8 fixed h-full z-40">
        <div className="mb-12 flex items-center gap-4">
          <div className="w-12 h-12 flex items-center justify-center bg-anver-accent rounded-2xl shadow-[0_0_20px_rgba(204,255,0,0.2)] p-2">
             {/* YOL: /assets/logo.png */}
             <img 
               src="/assets/logo.png" 
               alt="Anver Logo" 
               className="w-full h-full object-contain"
               onError={(e) => { e.currentTarget.src = "https://api.dicebear.com/9.x/identicon/svg?seed=Anver" }}
             />
          </div>
          <div>
            <h2 className="font-display font-black text-white text-xl leading-none tracking-tight">ANVER</h2>
            <p className="text-[10px] text-anver-dim uppercase tracking-[0.2em] mt-1">Dashboard</p>
          </div>
        </div>

        <nav className="space-y-3 flex-1">
          <div className="group flex items-center gap-4 px-5 py-4 bg-anver-accent text-black rounded-2xl transition-all shadow-[0_0_20px_rgba(204,255,0,0.1)] cursor-pointer">
            <Wallet size={20} className="group-hover:scale-110 transition-transform" />
            <span className="font-bold tracking-wide uppercase text-xs">Cüzdanım</span>
          </div>
          
          <button 
            onClick={() => setActiveModal('default')}
            className="w-full group flex items-center gap-4 px-5 py-4 text-gray-400 hover:text-white hover:bg-white/5 rounded-2xl transition-all cursor-pointer text-left"
          >
            <ShoppingCart size={20} className="group-hover:text-anver-accent transition-colors" />
            <span className="font-bold tracking-wide uppercase text-xs">Market</span>
          </button>

          <button 
            onClick={() => setActiveModal('history')}
            className="w-full group flex items-center gap-4 px-5 py-4 text-gray-400 hover:text-white hover:bg-white/5 rounded-2xl transition-all cursor-pointer text-left"
          >
            <History size={20} className="group-hover:text-anver-accent transition-colors" />
            <span className="font-bold tracking-wide uppercase text-xs">Geçmiş</span>
          </button>
          
          <button 
            onClick={() => setActiveModal('default')}
            className="w-full group flex items-center gap-4 px-5 py-4 text-gray-400 hover:text-white hover:bg-white/5 rounded-2xl transition-all cursor-pointer text-left"
          >
            <CreditCard size={20} className="group-hover:text-anver-accent transition-colors" />
            <span className="font-bold tracking-wide uppercase text-xs">Bakiye Yükle</span>
          </button>
        </nav>

        <button 
          onClick={handleLogout}
          className="flex items-center gap-3 px-5 py-4 text-red-400 hover:bg-red-900/10 rounded-2xl transition-colors mt-auto group border border-transparent hover:border-red-900/20 text-left w-full"
        >
          <LogOut size={20} className="group-hover:-translate-x-1 transition-transform" />
          <span className="font-bold tracking-wide uppercase text-xs">Çıkış Yap</span>
        </button>
      </aside>

      {/* Main Content */}
      <main className="flex-1 md:ml-80 p-6 md:p-12 relative z-10 overflow-y-auto h-screen">
        
        <header className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12 gap-6">
          <div>
            <h1 className="font-display font-black text-4xl text-white uppercase tracking-tight">Hesap <span className="text-anver-accent">Özeti</span></h1>
            <p className="text-anver-dim mt-2 text-sm font-medium tracking-wide">Sentinel Deathplay Evrenine Hoşgeldin.</p>
          </div>
          
          <div className="flex items-center gap-4">
             <div className="px-4 py-2 bg-white/5 border border-white/10 rounded-full flex items-center gap-2">
                <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
                <span className="text-xs font-bold text-white uppercase tracking-wider">Sunucu Aktif</span>
             </div>
             <div className="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-white/10 cursor-pointer transition-colors relative">
               <Bell size={20} className="text-white" />
               <span className="absolute top-3 right-3 w-2 h-2 bg-anver-accent rounded-full border border-black"></span>
             </div>
             <div className="w-12 h-12 rounded-full border-2 border-anver-accent p-0.5">
                {/* YOL: /assets/user-avatar.png */}
                <img 
                   src="/assets/user-avatar.png" 
                   alt="User" 
                   className="w-full h-full rounded-full bg-zinc-800 object-cover" 
                   onError={(e) => { e.currentTarget.src = "https://api.dicebear.com/9.x/avataaars/svg?seed=User" }}
                />
             </div>
          </div>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
          
          <div className="col-span-1 lg:col-span-2 relative overflow-hidden rounded-[2.5rem] bg-[#0a0a0a] border border-white/10 p-10 flex flex-col justify-between min-h-[300px] group shadow-[0_20px_50px_rgba(0,0,0,0.5)]">
            
            <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-gradient-to-b from-anver-accent/10 to-transparent rounded-full blur-[80px] -translate-y-1/2 translate-x-1/2 pointer-events-none" />
            
            <div className="relative z-10 flex justify-between items-start">
              <div>
                <div className="flex items-center gap-2 mb-3">
                   <Wallet className="text-anver-accent w-4 h-4" />
                   <p className="text-anver-dim uppercase tracking-[0.2em] text-xs font-bold">Toplam Bakiye</p>
                </div>
                <h2 className="font-display font-black text-6xl md:text-7xl text-white tracking-tighter">
                  0<span className="text-3xl text-anver-dim/50 font-normal">.00 ₺</span>
                </h2>
              </div>
              
              {/* AUTOMATIC DASHBOARD ICON (CSS/SVG) */}
              <div className="w-16 h-16 bg-gradient-to-br from-anver-accent to-yellow-500 text-black rounded-2xl shadow-[0_0_30px_rgba(204,255,0,0.5)] flex items-center justify-center transform group-hover:scale-110 transition-transform duration-300">
                <Zap size={32} strokeWidth={2.5} className="fill-black" />
              </div>
            </div>

            <div className="relative z-10 mt-auto pt-8">
               <div className="flex gap-4">
                  <button 
                    onClick={() => setActiveModal('default')}
                    className="flex-1 bg-white text-black font-display font-black py-4 px-8 rounded-2xl hover:bg-anver-accent hover:shadow-[0_0_30px_rgba(204,255,0,0.4)] transition-all duration-300 flex items-center justify-center gap-2 uppercase tracking-wider text-sm"
                  >
                     <ArrowUpRight size={20} strokeWidth={2.5} />
                     Bakiye Yükle
                  </button>
                  <button 
                     onClick={() => setActiveModal('default')}
                     className="flex-1 bg-white/5 text-white border border-white/10 font-display font-black py-4 px-8 rounded-2xl hover:bg-white/10 hover:border-white/20 transition-all duration-300 flex items-center justify-center gap-2 uppercase tracking-wider text-sm"
                  >
                     <ShoppingCart size={20} strokeWidth={2.5} />
                     Markete Git
                  </button>
               </div>
               
               <div className="mt-8 pt-6 border-t border-white/5 flex items-center justify-center opacity-60 grayscale hover:grayscale-0 transition-all duration-500">
                  {/* YOL: /assets/payment-methods.png */}
                  <img 
                    src="/assets/payment-methods.png" 
                    alt="Payment Methods" 
                    className="h-8 object-contain"
                    onError={(e) => { e.currentTarget.style.display = 'none' }}
                  />
               </div>
            </div>
          </div>

          <div className="rounded-[2.5rem] bg-[#0f0f0f] border border-white/5 p-10 flex flex-col justify-center items-center text-center relative overflow-hidden group">
             <div className="absolute inset-0 bg-[url('https://picsum.photos/400/400?grayscale')] bg-cover opacity-[0.05] group-hover:scale-110 transition-transform duration-700" />
             <div className="relative z-10">
                <div className="w-24 h-24 mx-auto bg-gradient-to-br from-anver-accent to-yellow-600 rounded-[2rem] flex items-center justify-center mb-6 shadow-[0_0_30px_rgba(204,255,0,0.2)] rotate-3 hover:rotate-6 transition-transform duration-300 p-4">
                  {/* YOL: /assets/logo.png */}
                  <img 
                    src="/assets/logo.png" 
                    alt="Sentinel" 
                    className="w-full h-full object-contain" 
                  />
                </div>
                <h3 className="font-display font-black text-2xl text-white uppercase tracking-tight">Sentinel</h3>
                <p className="text-anver-dim text-sm mt-2 font-medium tracking-wide">Hesap Durumu: <span className="text-green-400">Aktif</span></p>
                
                <div className="mt-8 w-full bg-white/5 rounded-full h-2 overflow-hidden">
                   <div className="bg-anver-accent h-full w-[75%] shadow-[0_0_10px_rgba(204,255,0,0.5)]"></div>
                </div>
                <div className="flex justify-between w-full mt-2 text-[10px] uppercase font-bold text-anver-dim tracking-wider">
                   <span>XP</span>
                   <span>Lvl 75</span>
                </div>
             </div>
          </div>
        </div>

        <div className="bg-[#0a0a0a] border border-white/5 rounded-[2.5rem] p-8 md:p-10">
          <div className="flex justify-between items-end mb-8">
            <h3 className="font-display font-black text-2xl text-white uppercase tracking-tight">Son <span className="text-anver-dim">İşlemler</span></h3>
            <button className="text-xs text-anver-accent hover:text-white transition-colors uppercase tracking-[0.2em] font-bold flex items-center gap-1 group">
               Tümünü Gör <ArrowUpRight size={12} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"/>
            </button>
          </div>

          <div className="space-y-4">
            {transactions.map((tx) => (
              <div key={tx.id} className="group flex flex-col md:flex-row md:items-center justify-between p-6 rounded-3xl bg-white/[0.02] border border-white/5 hover:bg-white/[0.04] hover:border-anver-accent/20 transition-all duration-300">
                <div className="flex items-center gap-5">
                  <div className={`w-14 h-14 rounded-2xl flex items-center justify-center transition-colors ${tx.type === 'deposit' ? 'bg-anver-accent/10 text-anver-accent group-hover:bg-anver-accent group-hover:text-black' : 'bg-white/5 text-white group-hover:bg-white/10'}`}>
                    {tx.type === 'deposit' ? <ArrowDownLeft size={24} /> : <ShoppingCart size={24} />}
                  </div>
                  <div>
                    <h4 className="font-display font-bold text-white text-lg">{tx.status}</h4>
                    <p className="text-xs text-anver-dim mt-1 font-medium tracking-wide uppercase">{tx.date}</p>
                  </div>
                </div>
                <div className="mt-4 md:mt-0 text-right">
                   {tx.amount && (
                     <span className={`font-display font-black text-xl tracking-tight ${tx.type === 'deposit' ? 'text-anver-accent' : 'text-white/60'}`}>
                       {tx.amount}
                     </span>
                   )}
                </div>
              </div>
            ))}
          </div>
        </div>

      </main>
    </div>
  );
};

export default Balance;