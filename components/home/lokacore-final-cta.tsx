import { Sparkles } from 'lucide-react';

export function LokacoreFinalCta() {
  return (
    <section className="bg-background">
      <div className="mx-auto max-w-screen-xl px-4 py-6 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center gap-2 rounded-lg border border-primary/15 bg-primary/[0.03] px-6 py-5 text-center sm:flex-row sm:justify-center sm:gap-3 sm:text-left">
          <span className="flex h-8 w-8 items-center justify-center rounded-md bg-primary/10 text-primary">
            <Sparkles className="h-4 w-4" />
          </span>
          <div className="sm:mr-auto">
            <p className="text-sm font-medium text-foreground">
              Not sure where to start?
            </p>
            <p className="text-xs text-muted-foreground">
              Tell LokaCore what you need — tap the floating button.
            </p>
          </div>
          <p className="font-telugu text-2xs text-primary/70">
            ఎక్కడ ప్రారంభించాలో తెలియడం లేదా? లోకాకోర్‌కు చెప్పండి.
          </p>
        </div>
      </div>
    </section>
  );
}
