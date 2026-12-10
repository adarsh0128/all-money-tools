import type { InputHTMLAttributes } from 'react';

type SliderProps = Omit<InputHTMLAttributes<HTMLInputElement>, 'type'>;
export function Slider({ className = '', ...props }: SliderProps) {
  return (
    <input
      type="range"
      className={`h-2 w-full cursor-pointer accent-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 ${className}`}
      {...props}
    />
  );
}
