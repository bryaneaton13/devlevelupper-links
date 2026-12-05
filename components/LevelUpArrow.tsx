import type { SVGProps } from 'react';

interface LevelUpArrowProps extends SVGProps<SVGSVGElement> {
  variant?: 'bold' | 'fine';
}

export function LevelUpArrow({ variant = 'bold', ...props }: LevelUpArrowProps) {
  const strokeWidth = variant === 'bold' ? 6.5 : 4.2;

  return (
    <svg viewBox="0 0 64 112" fill="none" aria-hidden="true" {...props}>
      <path
        d={variant === 'bold' ? 'M32.4 103.5C31.6 80.5 32.8 54 32.1 17.5' : 'M32.2 101C31.8 78 32.5 52 32 18'}
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d={
          variant === 'bold'
            ? 'M11.5 39.5C18.5 31.2 25.4 22.8 32 13.8C38.8 22.5 45.6 31.2 52.5 39.2'
            : 'M13.5 38.5C20 30.8 26.2 23 32 14.5C38 22.8 44.2 30.6 50.5 38.2'
        }
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
