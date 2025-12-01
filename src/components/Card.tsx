import { ReactNode } from 'react';

interface CardProps {
  children: ReactNode;
  className?: string;
  onClick?: () => void;
}

export function Card({ children, className = '', onClick }: CardProps) {
  const clickableClass = onClick ? 'cursor-pointer hover:shadow-high-contrast-lg active:scale-[0.98]' : '';

  return (
    <div
      className={`bg-white rounded-xl shadow-high-contrast p-4 transition-all ${clickableClass} ${className}`}
      onClick={onClick}
    >
      {children}
    </div>
  );
}
