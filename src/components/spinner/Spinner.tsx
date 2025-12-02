import React from 'react';

interface SpinnerProps {
  size?: 'sm' | 'md' | 'lg';
  color?: string; // Accepts any Tailwind-compatible text color (e.g., 'text-blue-500')
  className?: string;
}

const sizeMap = {
  sm: 'h-4 w-4 border-2',
  md: 'h-8 w-8 border-4',
  lg: 'h-12 w-12 border-4',
};

export const Spinner: React.FC<SpinnerProps> = ({
  size = 'md',
  color = 'border-blue-500',
  className = '',
}) => {
  const sizeClass = sizeMap[size];

  return (
    <div
      className={`inline-block animate-spin rounded-full border-solid border-t-transparent ${sizeClass} ${color} ${className}`}
    />
  );
};

export default Spinner;
