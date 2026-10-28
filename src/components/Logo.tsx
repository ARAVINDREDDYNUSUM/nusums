import React from 'react';
import logoDark from '../assets/nusums-logo-dark.png';
import logoLight from '../assets/nusums-logo-light.png';
import markDark from '../assets/nusums-mark-dark.png';
import markLight from '../assets/nusums-mark-light.png';

interface LogoProps {
  variant?: 'dark' | 'light';
  size?: 'sm' | 'md' | 'lg' | 'signature';
  className?: string;
  markOnly?: boolean;
}

const Logo: React.FC<LogoProps> = ({
  variant = 'dark',
  size = 'md',
  className = '',
  markOnly = false,
}) => {
  const heights = { sm: 26, md: 32, lg: 42, signature: 80 };
  const h = heights[size];
  const isSignature = size === 'signature';

  const src = markOnly
    ? variant === 'light'
      ? markLight
      : markDark
    : variant === 'light'
    ? logoLight
    : logoDark;

  return (
    <div
      className={className}
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        userSelect: 'none',
      }}
    >
      <img
        src={src}
        alt="Nusums"
        draggable={false}
        style={{
          height: isSignature ? 'var(--logo-h, 80px)' : `${h}px`,
          width: 'auto',
          maxHeight: '100%',
          maxWidth: isSignature ? '100%' : undefined,
          objectFit: 'contain',
          display: 'block',
        }}
      />
    </div>
  );
};

export default Logo;
