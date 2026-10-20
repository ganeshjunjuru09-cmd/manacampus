import { Check, X, ShieldCheck, HandHeart, MessageCircle, Camera, Flag } from 'lucide-react';

export const metadata = {
  title: 'Community Guidelines',
  description: 'ManaCampus community guidelines.',
};

const dos = [
  { icon: HandHeart, text: 'Share verified opportunities, camps, and drives that help others' },
  { icon: MessageCircle, text: 'Be respectful in discussions — disagree with ideas, not people' },
  { icon: Camera, text: 'Post your own photos, and credit sources when sharing news' },
  { icon: Flag, text: 'Report misinformation, spam, or anything unsafe' },
];

const donts = [
  { icon: X, text: 'No fake deadlines, fake schemes, or misleading claims' },
  { icon: X, text: 'No harassment, hate speech, or personal attacks' },
  { icon: X, text: 'No sharing of private information (yours or anyone else\u2019s)' },
  { icon: X, text: 'No political campaigning, ads, or paid promotions' },
];

export default function CommunityGuidelinesPage() {
  return (
    <div className="min-h-full bg-background pb-10">
      <div className="bg-background px-4 pb-3 pt-4">
        <div className="mx-auto max-w-xl">
          <h1 className="flex items-center gap-2 text-xl font-bold text-foreground">
            <ShieldCheck className="h-5 w-5 text-primary" />
            Community guidelines
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Simple rules that keep ManaCampus helpful and safe for everyone.
          </p>
        </div>
      </div>

      <div className="mx-auto w-full max-w-xl space-y-4 px-4">
        <section className="overflow-hidden rounded-2xl border border-emerald-500/30 bg-card shadow-sm">
          <h2 className="flex items-center gap-2 border-b border-border/60 bg-emerald-500/10 px-4 py-3 text-sm font-bold text-emerald-700 dark:text-emerald-400">
            <Check className="h-4 w-4" />
            Do
          </h2>
          {dos.map((d, i) => {
            const Icon = d.icon;
            return (
              <div
                key={d.text}
                className={`flex items-start gap-3 px-4 py-3 ${i < dos.length - 1 ? 'border-b border-border/40' : ''}`}
              >
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
                  <Icon className="h-3.5 w-3.5" />
                </span>
                <p className="pt-1 text-sm leading-relaxed text-foreground">{d.text}</p>
              </div>
            );
          })}
        </section>

        <section className="overflow-hidden rounded-2xl border border-rose-500/30 bg-card shadow-sm">
          <h2 className="flex items-center gap-2 border-b border-border/60 bg-rose-500/10 px-4 py-3 text-sm font-bold text-rose-700 dark:text-rose-400">
            <X className="h-4 w-4" />
            Don&apos;t
          </h2>
          {donts.map((d, i) => (
            <div
              key={d.text}
              className={`flex items-start gap-3 px-4 py-3 ${i < donts.length - 1 ? 'border-b border-border/40' : ''}`}
            >
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-rose-500/10 text-rose-600 dark:text-rose-400">
                <X className="h-3.5 w-3.5" />
              </span>
              <p className="pt-1 text-sm leading-relaxed text-foreground">{d.text}</p>
            </div>
          ))}
        </section>

        <p className="pb-2 text-center text-xs text-muted-foreground">
          Breaking these rules can lead to removed posts or account suspension. Repeated serious violations are permanent.
        </p>
      </div>
    </div>
  );
}
