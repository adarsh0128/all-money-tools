import Link from 'next/link';
import { Logo } from '@/components/logo';

export default function HomePage() {
  return (
    <main className="mx-auto max-w-[1200px] px-4 py-16 md:py-24">
      <header className="mb-10 flex items-center justify-between">
        <Logo tagline />
      </header>
      <h1 className="mt-4 text-4xl font-semibold tracking-tight md:text-5xl">
        Every Financial Calculator. One Platform.
      </h1>
      <p className="mt-4 max-w-2xl text-lg text-text-secondary">
        Your Money. Your Tools. One Place. Accurate calculators with breakdowns, charts, formulas
        and plain-language explanations — no login, mobile-first.
      </p>

      <div className="mt-8 flex flex-wrap gap-3">
        <Link
          href="/calculators"
          className="rounded-[10px] bg-brand px-5 py-3 font-medium text-white transition-colors hover:opacity-90"
        >
          Explore Calculators
        </Link>
        <Link
          href="/design"
          className="rounded-[10px] border border-border px-5 py-3 font-medium transition-colors hover:bg-surface"
        >
          Design System
        </Link>
      </div>

      <p className="mt-12 text-sm text-text-secondary">
        Scaffold deployed — this page is the Stage 1 proof that the app builds and deploys. Real
        sections land in Stage 6.
      </p>
    </main>
  );
}
