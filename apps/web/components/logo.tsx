import type { SVGProps } from 'react';

type LogoProps = {
  className?: string;
  tagline?: boolean;
  decorative?: boolean;
};

/** Responsive AllMoneyTools wordmark using the app's semantic theme tokens. */
export function Logo({ className = '', tagline = false, decorative = false }: LogoProps) {
  const accessibleProps: SVGProps<SVGSVGElement> = decorative
    ? { 'aria-hidden': true }
    : { role: 'img', 'aria-labelledby': 'allmoneytools-logo-title' };

  return (
    <span className={`inline-flex items-center gap-3 ${className}`}>
      <svg
        viewBox="0 0 48 48"
        fill="none"
        className="size-10 shrink-0 sm:size-11"
        {...accessibleProps}
      >
        {!decorative ? <title id="allmoneytools-logo-title">AllMoneyTools</title> : null}
        <rect x="1" y="1" width="46" height="46" rx="14" fill="var(--brand)" />
        <path
          d="M11 15h17M11 22h12M11 29h8"
          stroke="var(--surface)"
          strokeWidth="3.2"
          strokeLinecap="round"
        />
        <path
          d="m27 33 4.5-8.5L36 33m-6.8-3.1h4.7"
          stroke="var(--surface)"
          strokeWidth="2.7"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="36.5" cy="14.5" r="4.5" fill="var(--positive)" />
      </svg>
      <span className="min-w-0">
        <span className="block whitespace-nowrap text-lg font-semibold leading-tight tracking-tight text-text-primary sm:text-xl">
          AllMoneyTools
        </span>
        {tagline ? (
          <span className="mt-1 hidden text-xs text-text-secondary sm:block">
            Your Money. Your Tools. One Place.
          </span>
        ) : null}
      </span>
    </span>
  );
}
