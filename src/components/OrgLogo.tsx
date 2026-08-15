import React, { useState } from 'react';

interface OrgLogoProps {
  organization: string;
  logoUrl?: string;
  className?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
}

export const OrgLogo: React.FC<OrgLogoProps> = ({
  organization,
  logoUrl,
  className = '',
  size = 'md'
}) => {
  const [hasError, setHasError] = useState(false);

  const org = (organization || '').toLowerCase().trim();

  // Size dimensions
  const sizeClasses = {
    sm: 'w-8 h-8 text-[10px] rounded-xl',
    md: 'w-12 h-12 text-xs rounded-2xl',
    lg: 'w-14 h-14 text-sm rounded-2xl',
    xl: 'w-16 h-16 text-base rounded-2xl'
  }[size];

  // If user provided a valid logoUrl and it didn't error out, use it
  if (logoUrl && !hasError) {
    return (
      <div
        className={`${sizeClasses} bg-white shadow-sm border border-slate-200/80 flex items-center justify-center p-1.5 shrink-0 overflow-hidden ${className}`}
      >
        <img
          src={logoUrl}
          alt={`${organization} logo`}
          className="w-full h-full object-contain"
          onError={() => setHasError(true)}
          loading="lazy"
        />
      </div>
    );
  }

  // Authentic Built-in Vector Logos for Major Organizations & Companies
  if (org.includes('google')) {
    return (
      <div className={`${sizeClasses} bg-white shadow-sm border border-slate-200 flex items-center justify-center p-2 shrink-0 ${className}`}>
        <svg viewBox="0 0 24 24" className="w-full h-full">
          <path
            fill="#4285F4"
            d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
          />
          <path
            fill="#34A853"
            d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
          />
          <path
            fill="#FBBC05"
            d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
          />
          <path
            fill="#EA4335"
            d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
          />
        </svg>
      </div>
    );
  }

  if (org.includes('microsoft')) {
    return (
      <div className={`${sizeClasses} bg-white shadow-sm border border-slate-200 flex items-center justify-center p-2 shrink-0 ${className}`}>
        <div className="grid grid-cols-2 gap-1 w-full h-full p-0.5">
          <div className="bg-[#f25022] rounded-[2px]"></div>
          <div className="bg-[#7fba00] rounded-[2px]"></div>
          <div className="bg-[#00a4ef] rounded-[2px]"></div>
          <div className="bg-[#ffb900] rounded-[2px]"></div>
        </div>
      </div>
    );
  }

  if (org.includes('amazon')) {
    return (
      <div className={`${sizeClasses} bg-[#131921] shadow-sm flex items-center justify-center p-2 shrink-0 ${className}`}>
        <span className="text-white font-black tracking-tighter text-xs">
          a<span className="text-[#ff9900]">mazon</span>
        </span>
      </div>
    );
  }

  if (org.includes('tcs') || org.includes('tata')) {
    return (
      <div className={`${sizeClasses} bg-gradient-to-br from-[#00529b] to-[#002f6c] shadow-sm flex flex-col items-center justify-center p-1 shrink-0 text-white ${className}`}>
        <span className="font-black tracking-widest text-[11px] leading-tight">TATA</span>
        <span className="text-[8px] font-extrabold text-sky-200 tracking-wider">TCS</span>
      </div>
    );
  }

  if (org.includes('infosys')) {
    return (
      <div className={`${sizeClasses} bg-[#007cc3] shadow-sm flex items-center justify-center p-1 shrink-0 text-white ${className}`}>
        <span className="font-black italic tracking-tight text-xs">Infosys</span>
      </div>
    );
  }

  if (org.includes('sbi') || org.includes('state bank')) {
    return (
      <div className={`${sizeClasses} bg-[#003366] shadow-sm flex flex-col items-center justify-center p-1 shrink-0 text-white ${className}`}>
        <div className="w-5 h-5 rounded-full bg-[#00a8e8] flex items-center justify-center relative">
          <div className="w-2 h-2 rounded-full bg-[#003366]"></div>
          <div className="w-1 h-3 bg-[#003366] absolute bottom-0"></div>
        </div>
        <span className="text-[8px] font-black tracking-widest mt-0.5 text-sky-200">SBI</span>
      </div>
    );
  }

  if (org.includes('isro')) {
    return (
      <div className={`${sizeClasses} bg-[#f37021] shadow-sm flex flex-col items-center justify-center p-1 shrink-0 text-white ${className}`}>
        <svg viewBox="0 0 24 24" className="w-5 h-5 fill-white">
          <path d="M12 2L4 20h3.5l1.5-4h6l1.5 4H20L12 2zm0 5l2.2 6H9.8L12 7z" />
        </svg>
        <span className="text-[8px] font-black tracking-wider leading-none mt-0.5">ISRO</span>
      </div>
    );
  }

  if (org.includes('upsc') || org.includes('civil services')) {
    return (
      <div className={`${sizeClasses} bg-[#8b0000] shadow-sm flex flex-col items-center justify-center p-1 shrink-0 text-white ${className}`}>
        <div className="w-5 h-5 rounded-full border border-amber-300 flex items-center justify-center">
          <span className="text-[8px] font-black text-amber-300">★</span>
        </div>
        <span className="text-[8px] font-black tracking-wider text-amber-200 leading-none mt-0.5">UPSC</span>
      </div>
    );
  }

  if (org.includes('ssc') || org.includes('staff selection')) {
    return (
      <div className={`${sizeClasses} bg-[#0b3c5d] shadow-sm flex flex-col items-center justify-center p-1 shrink-0 text-white ${className}`}>
        <div className="w-5 h-5 rounded-full bg-amber-400 text-slate-900 font-black text-[9px] flex items-center justify-center">
          SSC
        </div>
        <span className="text-[7px] font-extrabold text-blue-200 leading-none mt-0.5">GOVT</span>
      </div>
    );
  }

  if (org.includes('ibps')) {
    return (
      <div className={`${sizeClasses} bg-[#d35400] shadow-sm flex flex-col items-center justify-center p-1 shrink-0 text-white ${className}`}>
        <span className="font-black text-xs tracking-tighter">IBPS</span>
        <span className="text-[7px] font-bold text-amber-200 leading-none">BANKING</span>
      </div>
    );
  }

  if (org.includes('railway') || org.includes('rrb')) {
    return (
      <div className={`${sizeClasses} bg-[#004d40] shadow-sm flex flex-col items-center justify-center p-1 shrink-0 text-white ${className}`}>
        <svg viewBox="0 0 24 24" className="w-5 h-5 fill-amber-400">
          <path d="M12 2c-4 0-8 .5-8 4v10c0 1.5 1 2.5 2.5 2.5l-1.5 1.5v1h14v-1l-1.5-1.5c1.5 0 2.5-1 2.5-2.5V6c0-3.5-4-4-8-4zm-4 13a1.5 1.5 0 110-3 1.5 1.5 0 010 3zm8 0a1.5 1.5 0 110-3 1.5 1.5 0 010 3zm1-6H7V6h10v3z"/>
        </svg>
        <span className="text-[7px] font-black text-amber-300 leading-none mt-0.5">RRB</span>
      </div>
    );
  }

  if (org.includes('drdo')) {
    return (
      <div className={`${sizeClasses} bg-[#1a237e] shadow-sm flex flex-col items-center justify-center p-1 shrink-0 text-white ${className}`}>
        <span className="font-black text-[11px] tracking-wider text-amber-300">DRDO</span>
        <span className="text-[6px] font-bold text-blue-200 uppercase">Defence</span>
      </div>
    );
  }

  if (org.includes('rbi') || org.includes('reserve bank')) {
    return (
      <div className={`${sizeClasses} bg-[#1b3b6f] shadow-sm flex flex-col items-center justify-center p-1 shrink-0 text-white ${className}`}>
        <div className="w-5 h-5 rounded-full border border-amber-400 flex items-center justify-center">
          <span className="text-[8px] font-black text-amber-300">₹</span>
        </div>
        <span className="text-[8px] font-black tracking-wider text-amber-200 leading-none mt-0.5">RBI</span>
      </div>
    );
  }

  if (org.includes('nabard')) {
    return (
      <div className={`${sizeClasses} bg-[#2e7d32] shadow-sm flex flex-col items-center justify-center p-1 shrink-0 text-white ${className}`}>
        <span className="font-black text-[10px] tracking-tight text-white">NABARD</span>
        <span className="text-[6px] font-bold text-emerald-200">AGRI BANK</span>
      </div>
    );
  }

  if (org.includes('lic') || org.includes('insurance')) {
    return (
      <div className={`${sizeClasses} bg-[#b71c1c] shadow-sm flex flex-col items-center justify-center p-1 shrink-0 text-white ${className}`}>
        <span className="font-black text-xs tracking-wider text-amber-300">LIC</span>
        <span className="text-[6px] font-bold text-white">INSURANCE</span>
      </div>
    );
  }

  if (org.includes('aiims') || org.includes('medical') || org.includes('health')) {
    return (
      <div className={`${sizeClasses} bg-[#00695c] shadow-sm flex flex-col items-center justify-center p-1 shrink-0 text-white ${className}`}>
        <div className="w-5 h-5 rounded-full bg-white flex items-center justify-center">
          <span className="text-rose-600 font-black text-xs">+</span>
        </div>
        <span className="text-[7px] font-black tracking-wider text-white mt-0.5">AIIMS</span>
      </div>
    );
  }

  if (org.includes('defence') || org.includes('army') || org.includes('navy') || org.includes('air force') || org.includes('capf')) {
    return (
      <div className={`${sizeClasses} bg-[#263238] shadow-sm flex flex-col items-center justify-center p-1 shrink-0 text-white ${className}`}>
        <span className="text-amber-400 text-xs font-black">★</span>
        <span className="text-[7px] font-black tracking-wider text-amber-200 leading-none">ARMED FORCES</span>
      </div>
    );
  }

  // Fallback Initials Badge with smart color scheme
  const clean = organization.replace(/\(.*\)/g, '').trim();
  const words = clean.split(' ').filter(Boolean);
  const initials = words.length === 1 
    ? words[0].substring(0, 3).toUpperCase() 
    : (words[0][0] + words[1][0]).toUpperCase();

  return (
    <div
      className={`${sizeClasses} bg-gradient-to-br from-slate-900 to-blue-950 text-white shadow-md flex items-center justify-center font-black shrink-0 border border-white/20 ${className}`}
    >
      <span>{initials}</span>
    </div>
  );
};
