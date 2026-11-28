import React, { useState } from 'react';

interface UpiLogoProps {
  size?: 'xs' | 'sm' | 'md' | 'lg';
  className?: string;
}

const SIZE_CLASSES: Record<NonNullable<UpiLogoProps['size']>, string> = {
  xs: 'h-6 sm:h-7 w-auto',
  sm: 'h-7 sm:h-8 w-auto',
  md: 'h-9 sm:h-11 w-auto',
  lg: 'h-12 sm:h-16 w-auto',
};

export const UpiLogo: React.FC<UpiLogoProps> = ({ size = 'sm', className = '' }) => {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <span
        className={`inline-flex items-center gap-1.5 font-display font-bold text-[#B91C1C] whitespace-nowrap ${className}`}
      >
        <span className="inline-block w-2.5 h-2.5 rounded-full bg-[#B91C1C]" aria-hidden="true" />
        <span className="text-xs sm:text-sm">UPI Kampus Cibiru</span>
      </span>
    );
  }

  return (
    <img
      src={`${import.meta.env.BASE_URL}assets/aistudio/images_7e1314bc.png`}
      alt="Logo Resmi Universitas Pendidikan Indonesia (UPI) Kampus Daerah Cibiru"
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={`${SIZE_CLASSES[size]} object-contain shrink-0 select-none ${className}`}
    />
  );
};
