import Link from 'next/link';
import { Sparkles, ArrowRight } from 'lucide-react';

export function LokacoreIntro() {
  return (
    <section className="bg-background">
      <div className="mx-auto max-w-screen-xl px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-4 rounded-2xl bg-gradient-to-br from-primary/[0.05] via-primary/[0.02] to-secondary/[0.04] px-5 py-4">
          {/* Icon */}
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary text-primary-foreground">
            <Sparkles className="h-6 w-6" />
          </div>

          {/* Content */}
          <div className="flex-1 min-w-0">
            <h2 className="text-sm font-bold text-foreground">
              LokaCore
              <span className="ml-2 font-telugu text-xs font-normal text-primary/60">లోకాకోర్</span>
            </h2>
            <p className="mt-0.5 truncate text-xs text-muted-foreground">
              Find the right information, service or opportunity faster.
            </p>
          </div>

          {/* CTA */}
          <Link
            href="/ai"
            className="inline-flex shrink-0 items-center gap-1.5 rounded-lg bg-primary px-4 py-2 text-xs font-semibold text-primary-foreground transition hover:bg-primary/90"
          >
            Ask LokaCore
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
    </section>
  );
}
