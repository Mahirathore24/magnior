import React from 'react';
import brandLogoImage from '../../Asset 3@4x-8 (1).png';

function BrandLogo({ compact = false }) {
  return (
    <div className={`flex items-center ${compact ? 'space-x-3' : 'space-x-4'}`}>
      <img
        src={brandLogoImage}
        alt="Magnion logo"
        className={`${compact ? 'w-56 h-56' : 'w-[22rem] h-[22rem]'} shrink-0 object-contain`}
      />
      <div className="leading-none">
        <p
          className={`uppercase ${compact ? 'text-xl' : 'text-[1.9rem]'} font-light tracking-[0.24em] bg-gradient-to-r from-[#5ecdf7] via-[#3e73dc] to-[#3350d4] bg-clip-text text-transparent`}
          style={{ fontFamily: 'Arial, Helvetica, sans-serif' }}
        >
         
        </p>
      </div>
    </div>
  );
}

export default BrandLogo;
