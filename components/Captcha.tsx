import React, { useState } from 'react';
import { Check, RefreshCw } from 'lucide-react';

const Captcha: React.FC = () => {
  const [checked, setChecked] = useState(false);

  return (
    <div 
      className="w-full bg-[#1a1a1a] border border-white/10 rounded-sm p-3 flex items-center justify-between select-none cursor-pointer hover:border-white/20 transition-colors"
      onClick={() => setChecked(!checked)}
    >
      <div className="flex items-center gap-3">
        <div className={`w-6 h-6 border-2 flex items-center justify-center transition-all duration-300 ${checked ? 'bg-anver-accent border-anver-accent' : 'bg-transparent border-zinc-500'}`}>
          {checked && <Check size={16} className="text-black" strokeWidth={4} />}
        </div>
        <span className="text-sm font-medium text-white/80">Ben robot değilim</span>
      </div>
      
      <div className="flex flex-col items-center justify-center gap-1">
         <RefreshCw size={16} className="text-zinc-600" />
         <span className="text-[8px] text-zinc-600 uppercase font-bold tracking-wider">reCAPTCHA</span>
      </div>
    </div>
  );
};

export default Captcha;