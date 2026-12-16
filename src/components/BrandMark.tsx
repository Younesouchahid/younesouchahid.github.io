import React from 'react';

interface BrandMarkProps {
  size?: number;
  className?: string;
}

export const BrandMark: React.FC<BrandMarkProps> = ({ size = 34, className = '' }) => (
  <img
    src="./images/singlevisual-logo.png"
    alt="Single Visual"
    className={`sv-brand-logo ${className}`}
    style={{
      height: `${size}px`,
      width: 'auto',
      objectFit: 'contain',
      display: 'block',
    }}
  />
);
