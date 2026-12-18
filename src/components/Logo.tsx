import React from 'react';
import { Tv } from 'lucide-react';

interface LogoProps {
  className?: string;
  variant?: 'light' | 'dark';
  size?: 'sm' | 'md' | 'lg';
  showSubtitle?: boolean;
}

export const Logo: React.FC<LogoProps> = ({
  className = '',
  variant = 'light',
  size = 'md',
  showSubtitle = false,
}) => {
  const isLight = variant === 'light';

  const iconBoxSizes = {
    sm: 'w-8 h-8 rounded-lg',
    md: 'w-10 h-10 rounded-xl',
    lg: 'w-12 h-12 rounded-xl',
  };

  const iconSizes = {
    sm: 'w-4 h-4',
    md: 'w-5 h-5',
    lg: 'w-6 h-6',
  };

  const textSizes = {
    sm: 'text-lg',
    md: 'text-xl',
    lg: 'text-2xl',
  };

  return (
    <div
      id="leandro-tv-logo"
      className={`inline-flex items-center gap-2.5 select-none ${className}`}
    >
      <div
        className={`flex items-center justify-center shrink-0 ${iconBoxSizes[size]} ${
          isLight
            ? 'bg-slate-950 text-white'
            : 'bg-white text-slate-950'
        }`}
      >
        <Tv className={iconSizes[size]} aria-hidden="true" />
      </div>

      <div className="flex flex-col leading-none">
        <span
          className={`font-black tracking-tight whitespace-nowrap ${textSizes[size]} ${
            isLight ? 'text-slate-950' : 'text-white'
          }`}
        >
          Leandro<span className="text-emerald-600">TV</span>
        </span>
        {showSubtitle && (
          <span
            className={`text-[10px] font-semibold tracking-wider uppercase mt-1 whitespace-nowrap ${
              isLight ? 'text-slate-500' : 'text-slate-400'
            }`}
          >
            TVs Usadas e Seminovas
          </span>
        )}
      </div>
    </div>
  );
};
