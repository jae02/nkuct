'use client';

import { ReactNode } from 'react';

interface GlassCardProps {
  children: ReactNode;
  className?: string;
  hover?: boolean;
  padding?: 'sm' | 'md' | 'lg';
}

export default function GlassCard({
  children,
  className = '',
  hover = true,
  padding = 'md',
}: GlassCardProps) {
  const paddingMap = {
    sm: 'p-5',
    md: 'p-7',
    lg: 'p-9 md:p-10',
  };

  return (
    <div
      className={`
        ${hover ? 'glass-card' : 'glass-panel'}
        ${paddingMap[padding]}
        ${className}
      `}
    >
      {children}
    </div>
  );
}
