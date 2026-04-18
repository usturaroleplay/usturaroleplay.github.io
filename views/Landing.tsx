import React from 'react';
import Button from '../components/Button';
import { ArrowUpRight, Users, Server, Play, Crown, Shield, ShieldCheck, Cpu, Siren, ChevronUp, Terminal, Zap, Crosshair, Skull } from 'lucide-react';

const Landing: React.FC = () => {
  
  const scrollToSentinel = () => {
    const element = document.getElementById('sentinel');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Helper to render role icon based on role name
  // Increased size and stroke width for better visibility without background
  const getRoleIcon = (role: string) => {
    const props = { size: 32, strokeWidth: 2.5 };
    
    if (role.includes('Founder')) return <Crown {...props} />;
    if (role.includes('Co-Owner')) return <Shield {...props} />;
    if (role.includes('Owner')) return <ShieldCheck {...props} />;
    if (role.includes('Developer') || role.includes('Geliştirici')) return <Cpu {...props} />;
    if (role.includes('Yetkili') || role.includes('Sorumlu')) return <Siren {...props} />;
    return <Terminal {...props} />;
  };

  // Helper to get role style (Text Color + Neon Glow Drop Shadow)
  // Removed background colors, replaced with specific neon glows
  const getRoleStyle = (role: string) => {
     if (role.includes('Founder')) return 'text-purple-500 drop-shadow-[0_0_15px_rgba(168,85,247,0.9)]'; // Purple Glow
     if (role.includes('Co-Owner')) return 'text-amber-500 drop-shadow-[0_0_15px_rgba(245,158,11,0.9)]'; // Amber Glow
     if (role.includes('Owner')) return 'text-red-600 drop-shadow-[0_0_15px_rgba(220,38,38,0.9)]'; // Red Glow
     if (role.includes('Developer')) return 'text-cyan-400 drop-shadow-[0_0_15px_rgba(34,211,238,0.9)]'; // Cyan Glow
     if (role.includes('Yetkili') || role.includes('Sorumlu')) return 'text-emerald-500 drop-shadow-[0_0_15px_rgba(16,185,129,0.9)]'; // Green Glow
     return 'text-anver-accent drop-shadow-[0_0_15px_rgba(204,255,0,0.8)]'; // Default Lime Glow
  };

  // Updated Data
  const teamMembers = [
    { name: 'iCosmay', role: 'Project Founder', avatar: '/assets/team/member-1.png' },
    { name: 'Moreno', role: 'Project Owner', avatar: '/assets/team/member-2.png' },
    { name: 'Cfx.exe', role: 'Genel Sorumlu', avatar: '/assets/team/member-3.png' },
    { name: 'Canyv', role: 'Project Owner', avatar: '/assets/team/member-4.png' },
    { name: 'Navenbiaca', role: 'Co-Owner', avatar: '/assets/team/member-5.png' },
    { name: 'Patrol.devv', role: 'Site Geliştiricisi', avatar: '/assets/team/member-6.png' },
  ];

  return (
    <div className="w-full">
      
      {/* 1️⃣ HERO BÖLÜMÜ */}
      <section className="relative w-full h-screen min-h-[800px] flex items-center justify-center overflow-hidden">
        
        {/* Cinematic Background */}
        <div className="absolute inset-0 z-0">
          {/* YOL: /assets/hero-bg.jpg */}
          <img 
            src="/assets/hero-bg.jpg" 
            alt="Background" 
            className="w-full h-full object-cover opacity-30 scale-105 animate-pulse-slow"
            onError={(e) => { e.currentTarget.src = "https://picsum.photos/1920/1080?grayscale&blur=2" }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-[#050505]/60 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#050505] via-transparent to-[#050505]" />
          <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=\'0 0 200 200\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cfilter id=\'noiseFilter\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'0.65\' numOctaves=\'3\' stitchTiles=\'stitch\'/%3E%3C/filter%3E%3Crect width=\'100%25\' height=\'100%25\' filter=\'url(%23noiseFilter)\'/%3E%3C/svg%3E")' }} />
        </div>

        {/* Content */}
        <div className="relative z-10 max-w-7xl mx-auto px-6 w-full pt-20">
          <div className="flex flex-col items-start max-w-4xl">
            
            <div className="mb-6 flex items-center gap-3 overflow-hidden">
               <div className="w-12 h-[1px] bg-anver-accent"></div>
               <span className="text-anver-accent font-display font-bold tracking-[0.3em] text-sm uppercase">Official Landing</span>
            </div>

            <h1 className="font-display font-black text-6xl md:text-8xl lg:text-9xl tracking-tighter text-white leading-[0.9] mb-4">
              ANVER <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-b from-white to-white/40">MEDYA</span>
            </h1>
            
            <h2 className="font-display font-bold text-3xl md:text-5xl text-white/90 mb-8 tracking-tight">
              SENTINEL DEATHPLAY
            </h2>

            <p className="font-sans text-xl md:text-2xl text-anver-dim font-light tracking-wide border-l-2 border-anver-accent pl-6 mb-12">
              Yeni nesil anarşi.
            </p>

            <div className="flex flex-wrap gap-6">
              <Button href="mtasa://31.58.236.30:22003">
                Sunucuya Git
              </Button>
            </div>

          </div>
        </div>

        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-bounce opacity-50">
          <span className="text-[10px] tracking-[0.2em] uppercase text-white/60">Kaydır</span>
          <div className="w-[1px] h-12 bg-gradient-to-b from-white to-transparent"></div>
        </div>
      </section>

      {/* 2️⃣ SENTINEL DEATHPLAY BÖLÜMÜ */}
      <section id="sentinel" className="relative w-full py-32 px-6 bg-[#050505]">
        <div className="max-w-7xl mx-auto">
          
          <div className="group relative w-full rounded-[2rem] overflow-hidden border border-white/10 bg-zinc-900/40">
            
            <div className="absolute inset-0 bg-anver-accent/5 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />
            
            <div className="flex flex-col lg:flex-row h-full min-h-[600px]">
              
              {/* IMAGE / CSS HYBRID FEATURE */}
              <div className="relative w-full lg:w-3/5 h-[400px] lg:h-auto overflow-hidden bg-[#111] flex items-center justify-center">
                {/* Background Pattern */}
                <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, rgba(255,255,255,0.15) 1px, transparent 0)', backgroundSize: '24px 24px' }}></div>
                <div className="absolute inset-0 bg-gradient-to-tr from-black via-transparent to-anver-accent/5"></div>
                
                {/* Try loading the asset first, fallback to CSS graphic */}
                <div className="absolute inset-0 z-10 flex items-center justify-center">
                   <img 
                      src="/assets/sentinel-feature.jpg" 
                      alt="Sentinel Feature" 
                      className="w-full h-full object-cover opacity-80"
                      onError={(e) => {
                         e.currentTarget.style.display = 'none';
                         const fallback = document.getElementById('sentinel-fallback');
                         if(fallback) fallback.style.display = 'flex';
                      }}
                   />
                </div>

                {/* CSS Fallback Graphic */}
                <div id="sentinel-fallback" className="hidden relative z-0 flex-col items-center gap-6">
                   <div className="relative">
                      <div className="absolute inset-0 bg-anver-accent blur-[60px] opacity-20 animate-pulse"></div>
                      <Shield size={120} strokeWidth={1} className="text-white relative z-10 drop-shadow-2xl" />
                      <div className="absolute -bottom-4 -right-4 bg-anver-accent text-black font-bold px-3 py-1 rounded-full text-xs uppercase tracking-widest border border-black shadow-lg">
                         Deathplay
                      </div>
                   </div>
                </div>

                 {/* Floating Badges */}
                 <div className="absolute bottom-8 left-8 z-20">
                    <div className="flex gap-4">
                       <div className="w-12 h-12 p-3 bg-black/60 backdrop-blur-md border border-white/10 rounded-xl flex items-center justify-center hover:border-anver-accent/50 transition-colors">
                          <Zap className="text-anver-accent w-6 h-6" />
                       </div>
                       <div className="w-12 h-12 p-3 bg-black/60 backdrop-blur-md border border-white/10 rounded-xl flex items-center justify-center hover:border-white/40 transition-colors">
                          <Crosshair className="text-white w-6 h-6" />
                       </div>
                       <div className="w-12 h-12 p-3 bg-black/60 backdrop-blur-md border border-white/10 rounded-xl flex items-center justify-center hover:border-red-500/50 transition-colors">
                          <Skull className="text-white w-6 h-6 group-hover:text-red-500 transition-colors" />
                       </div>
                    </div>
                 </div>
              </div>

              <div className="relative w-full lg:w-2/5 p-10 lg:p-16 flex flex-col justify-center border-t lg:border-t-0 lg:border-l border-white/10 glass-panel">
                
                <h3 className="font-display font-bold text-4xl lg:text-5xl text-white mb-6 leading-tight">
                  Sentinel Deathplay
                </h3>
                
                <p className="font-sans text-lg text-gray-400 mb-12 leading-relaxed">
                  Yeni nesil anarşi. Kuralsızlık, kaos ve gerçek sokak düzeni.
                </p>

                <div className="mt-auto">
                   <Button variant="outline" className="w-full py-6 text-lg border-anver-accent/30 hover:border-anver-accent text-white" href="mtasa://31.58.236.30:22003">
                      Sunucuya Git
                   </Button>
                </div>
              </div>

            </div>
          </div>
        </div>
      </section>

      {/* 3️⃣ YÖNETİM KADROSU (TEAM SECTION) */}
      <section className="relative w-full py-24 px-6 bg-[#080808] border-t border-white/5">
         
         <div className="absolute left-0 top-1/2 -translate-y-1/2 w-96 h-96 bg-anver-accent/5 rounded-full blur-[120px] pointer-events-none"></div>

         <div className="max-w-7xl mx-auto">
            
            <div className="flex flex-col items-center justify-center text-center mb-20">
              <div className="w-12 h-12 bg-white/5 border border-white/10 rounded-full flex items-center justify-center mb-6">
                 <Users className="w-6 h-6 text-anver-accent" />
              </div>
              <h3 className="font-display font-black text-4xl md:text-5xl text-white mb-4 uppercase tracking-tighter">
                Yönetim <span className="text-anver-accent">Kadrosu</span>
              </h3>
              <p className="font-sans text-anver-dim max-w-lg mx-auto">
                Anver Medya'nın arkasındaki beyin takımı. Kaosu yönetenler.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
              {teamMembers.map((member, index) => (
                <div 
                  key={index} 
                  className="group relative bg-[#111] border border-white/5 rounded-2xl p-8 overflow-hidden transition-all duration-500 hover:scale-[1.03] hover:border-anver-accent/50 hover:shadow-[0_0_30px_rgba(204,255,0,0.1)]"
                >
                   <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-anver-accent/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

                   <div className="relative mx-auto w-32 h-32 mb-6">
                      <div className="absolute inset-0 bg-anver-accent/10 rounded-full blur-xl scale-75 group-hover:scale-110 transition-transform duration-500 opacity-0 group-hover:opacity-100"></div>
                      <div className="relative w-full h-full rounded-full border-2 border-white/10 bg-[#1a1a1a] overflow-hidden group-hover:border-anver-accent/50 transition-colors duration-300">
                         {/* YOL: /assets/team/member-x.png */}
                         <img 
                           src={member.avatar}
                           alt={member.name}
                           className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                           onError={(e) => { e.currentTarget.src = `https://api.dicebear.com/9.x/avataaars/svg?seed=${member.name}` }}
                         />
                      </div>
                      
                      {/* DYNAMIC ROLE ICON (NO BACKGROUND - NEON GLOW) */}
                      <div className={`absolute -bottom-2 -right-2 ${getRoleStyle(member.role)} z-10 transform group-hover:scale-125 transition-transform duration-300`}>
                        {getRoleIcon(member.role)}
                      </div>
                   </div>

                   <div className="text-center">
                      <h4 className="font-display font-bold text-2xl text-white mb-1 uppercase tracking-tight group-hover:text-anver-accent transition-colors duration-300">
                        {member.name}
                      </h4>
                      <div className="inline-block px-3 py-1 bg-white/5 rounded-full border border-white/5 mt-2">
                        <p className="font-sans text-xs font-medium text-white/70 uppercase tracking-widest">
                          {member.role}
                        </p>
                      </div>
                   </div>
                </div>
              ))}
            </div>

         </div>
      </section>

      {/* NEW SECTION: ANVER MEDYA AİLESİ */}
      <section className="relative w-full py-24 px-6 bg-[#0a0a0a] border-t border-white/5 overflow-hidden">
        <div className="absolute right-0 bottom-0 w-[500px] h-[500px] bg-white/5 rounded-full blur-[150px] pointer-events-none translate-x-1/2 translate-y-1/2"></div>
        
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-16 items-center">
          
          <div className="w-full lg:w-1/2 relative z-10 text-center lg:text-left">
            <div className="mb-6 flex items-center justify-center gap-3">
               <div className="w-12 h-[1px] bg-anver-accent"></div>
               <span className="text-anver-accent font-display font-bold tracking-[0.3em] text-sm uppercase">Sunucu Listesi</span>
               <div className="w-12 h-[1px] bg-anver-accent"></div>
            </div>
            
            <h2 className="font-display font-black text-4xl md:text-6xl text-white mb-6 leading-tight">
              ANVER MEDYA <br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-600">AİLESİ</span>
            </h2>
            
            <p className="font-sans text-lg text-gray-400 mb-10 leading-relaxed border-l-0 lg:border-l-2 lg:border-white/10 pl-0 lg:pl-6 max-w-lg mx-auto lg:mx-0">
              Yandaki listeden Anver Medya bünyesinde bulunan sunucuların detaylı özellik karşılaştırmasını takip edebilir, aksiyona dahil olabilirsin.
            </p>

            <div className="hidden lg:flex items-center gap-4 text-anver-dim opacity-50">
               <Server size={32} />
               <span className="text-sm uppercase tracking-widest">Server Status Interface</span>
            </div>
          </div>

          <div className="w-full lg:w-1/2 flex flex-col gap-4 relative z-10">
             
             <div className="group relative bg-[#111] border border-anver-accent/30 p-6 md:p-8 rounded-2xl transition-all duration-300 hover:bg-zinc-900 overflow-hidden shadow-[0_0_50px_rgba(0,0,0,0.5)]">
                <div className="absolute inset-0 bg-anver-accent/5 opacity-0 group-hover:opacity-100 transition-opacity" />
                
                <div className="flex justify-between items-center relative z-10 mb-6">
                   <div className="flex items-center gap-4">
                      {/* UPDATED LOGO CONTAINER: White by default, Accent on hover. Image inverted on white. */}
                      <div className="w-14 h-14 bg-white group-hover:bg-anver-accent transition-colors duration-300 rounded-xl flex items-center justify-center shadow-lg shadow-white/10 group-hover:shadow-anver-accent/20 p-3">
                         {/* YOL: /assets/logo.png */}
                         <img 
                           src="/assets/logo.png" 
                           alt="Logo" 
                           className="w-full h-full object-contain filter invert group-hover:invert-0 transition-all duration-300" 
                         />
                      </div>
                      <div>
                         <h3 className="font-display font-bold text-2xl text-white">SENTINEL</h3>
                         <span className="text-xs text-anver-accent font-bold uppercase tracking-wider flex items-center gap-2">
                            <span className="w-2 h-2 rounded-full bg-anver-accent animate-pulse"></span> 
                            Deathplay
                         </span>
                      </div>
                   </div>
                   <div className="text-right bg-white/5 px-3 py-1 rounded-lg border border-white/5">
                      <div className="text-xl font-display font-bold text-white">1<span className="text-gray-500 text-sm">/500</span></div>
                      <div className="text-[10px] text-gray-500 uppercase tracking-wider">Oyuncu</div>
                   </div>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 border-t border-white/5 pt-6">
                   <div>
                      <span className="text-[10px] text-gray-500 uppercase tracking-widest block mb-1">Sezon</span>
                      <p className="font-bold text-white text-sm">Winter</p>
                   </div>
                   <div>
                      <span className="text-[10px] text-gray-500 uppercase tracking-widest block mb-1">Ekonomi</span>
                      <p className="font-bold text-white text-sm">Hızlı</p>
                   </div>
                   <div>
                      <span className="text-[10px] text-gray-500 uppercase tracking-widest block mb-1">FPS</span>
                      <p className="font-bold text-white text-sm">Optimize</p>
                   </div>
                   <div>
                      <span className="text-[10px] text-gray-500 uppercase tracking-widest block mb-1">Ping</span>
                      <p className="font-bold text-green-400 text-sm">12ms</p>
                   </div>
                </div>
                
                <div className="mt-6 pt-2">
                   {/* Direct link to MTA server */}
                   <a href="mtasa://31.58.236.30:22003" className="w-full py-3 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl text-white text-sm font-bold uppercase tracking-widest transition-colors flex items-center justify-center gap-2 cursor-pointer">
                      İNCELE <ArrowUpRight size={14} />
                   </a>
                </div>
             </div>

          </div>
          
        </div>
      </section>

      {/* 4️⃣ DISCORD SECTION */}
      <section className="relative w-full py-32 flex items-center justify-center overflow-hidden bg-black border-t border-white/5">
        
        <div className="absolute inset-0 z-0">
          {/* YOL: /assets/discord-bg.jpg */}
          <img 
            src="/assets/discord-bg.jpg" 
            alt="Discord Background" 
            className="w-full h-full object-cover opacity-40"
            onError={(e) => { e.currentTarget.src = "https://picsum.photos/1920/1080?grayscale&blur=4" }}
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black via-black/80 to-black" />
        </div>

        <div className="relative z-10 flex flex-col items-center text-center px-6 max-w-4xl mx-auto">
          
          <a 
            href="https://discord.gg/KSGYgrWdbr"
            target="_blank"
            rel="noopener noreferrer"
            className="w-24 h-24 bg-white/10 backdrop-blur-md rounded-full flex items-center justify-center mb-10 shadow-[0_0_50px_rgba(255,255,255,0.1)] group hover:scale-110 hover:shadow-[0_0_70px_rgba(204,255,0,0.4)] transition-all duration-500 cursor-pointer p-0 border border-white/20 overflow-hidden"
          >
             {/* AUTOMATIC PLAY ICON (Image + Fallback) */}
             <div className="relative w-full h-full flex items-center justify-center">
                 <div className="absolute inset-0 bg-white group-hover:bg-anver-accent transition-colors duration-300"></div>
                 
                 <img 
                   src="/assets/play-icon.png" 
                   alt="Play"
                   className="relative z-10 w-12 h-12 object-contain"
                   onError={(e) => {
                      e.currentTarget.style.display = 'none';
                      // Fallback SVG if image fails
                      const svg = document.getElementById('play-fallback');
                      if(svg) svg.style.display = 'block';
                   }}
                 />
                 
                 <Play id="play-fallback" size={32} className="hidden absolute z-10 text-black fill-black" strokeWidth={0} />
             </div>
          </a>

          <h2 className="font-display font-black text-5xl md:text-7xl text-white tracking-tighter mb-6 uppercase drop-shadow-2xl">
            Aramıza <span className="text-anver-accent">Katıl</span>
          </h2>

          <p className="font-sans text-xl md:text-2xl text-gray-300 mb-12 font-light max-w-2xl mx-auto">
            Topluluğumuza katıl, gelişmelerden haberdar ol ve sohbete başla.
          </p>

          <Button 
            href="https://discord.gg/KSGYgrWdbr" 
            target="_blank" 
            className="bg-white text-black hover:bg-anver-accent hover:text-black shadow-xl shadow-white/10 border-none"
          >
            DISCORD'A KATIL
          </Button>

        </div>
      </section>

      {/* FOOTER */}
      <footer className="w-full bg-black py-12 border-t border-white/10">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
          <button 
             onClick={scrollToTop}
             className="flex items-center gap-3 group cursor-pointer"
          >
             <div className="w-10 h-10 bg-white/5 border border-white/10 rounded-lg flex items-center justify-center group-hover:bg-anver-accent group-hover:border-anver-accent transition-all duration-300">
                <ChevronUp className="w-5 h-5 text-white/50 group-hover:text-black transition-colors" />
             </div>
             <div className="flex flex-col items-start">
                <span className="text-white/50 font-display font-bold tracking-widest text-sm group-hover:text-white transition-colors">ANVER MEDYA</span>
                <span className="text-[10px] text-white/20 uppercase tracking-widest group-hover:text-anver-accent transition-colors">Yukarı Dön</span>
             </div>
          </button>
          
          <div className="text-white/30 text-xs font-sans">
             &copy; 2025 Sentinel Deathplay. Tüm hakları saklıdır.
          </div>
        </div>
      </footer>

    </div>
  );
};

export default Landing;