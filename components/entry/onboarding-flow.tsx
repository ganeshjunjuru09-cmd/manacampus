'use client';

import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  BellRing,
  BriefcaseBusiness,
  type LucideIcon,
  Check,
  GraduationCap,
  HandHeart,
  Landmark,
  Loader2,
  Megaphone,
  Network,
  PartyPopper,
  RefreshCw,
  Sparkles,
  Users,
} from 'lucide-react';
import { useAuth, type OnboardingAnswers } from '@/lib/auth-context';
import { cn } from '@/lib/utils';

type OnboardingOption = {
  value: string;
  label: string;
  description: string;
  icon: LucideIcon;
};

type OnboardingQuestion = {
  id: string;
  eyebrow: string;
  title: string;
  description: string;
  multiple: boolean;
  options: OnboardingOption[];
};

const questions: OnboardingQuestion[] = [
  {
    id: 'purpose',
    eyebrow: 'Your ManaCampus journey',
    title: 'What brings you here?',
    description: 'Choose the path that best matches what you want from ManaCampus.',
    multiple: false,
    options: [
      { value: 'student', label: 'Grow as a student', description: 'Education, admissions and campus resources', icon: GraduationCap },
      { value: 'career', label: 'Find my next opportunity', description: 'Jobs, internships and career guidance', icon: BriefcaseBusiness },
      { value: 'volunteer', label: 'Make a difference', description: 'Volunteer, donate and support local causes', icon: HandHeart },
      { value: 'explore', label: 'Explore my community', description: 'Discover useful services, people and updates', icon: Sparkles },
    ],
  },
  {
    id: 'opportunities',
    eyebrow: 'What would help most?',
    title: 'Which opportunities interest you?',
    description: 'Select as many as you like. We will use this to shape your recommendations.',
    multiple: true,
    options: [
      { value: 'jobs', label: 'Jobs', description: 'Roles and hiring updates', icon: BriefcaseBusiness },
      { value: 'internships', label: 'Internships', description: 'Practical experience and placements', icon: GraduationCap },
      { value: 'scholarships', label: 'Scholarships', description: 'Financial support for education', icon: Landmark },
      { value: 'courses', label: 'Courses', description: 'Skills and certificate learning', icon: Sparkles },
    ],
  },
  {
    id: 'work',
    eyebrow: 'Career direction',
    title: 'Are internships or jobs on your radar?',
    description: 'This helps us prioritize career updates without filling your feed with noise.',
    multiple: false,
    options: [
      { value: 'both', label: 'Both', description: 'I am open to internships and jobs', icon: Sparkles },
      { value: 'internships', label: 'Internships first', description: 'I want to build experience', icon: GraduationCap },
      { value: 'jobs', label: 'Jobs first', description: 'I am ready for my next role', icon: BriefcaseBusiness },
      { value: 'later', label: 'Not right now', description: 'I may explore this later', icon: RefreshCw },
    ],
  },
  {
    id: 'events',
    eyebrow: 'Stay connected',
    title: 'What would you like to join?',
    description: 'Pick the campus and community activities you would enjoy seeing.',
    multiple: true,
    options: [
      { value: 'campus-events', label: 'Campus events', description: 'Talks, fairs and student activities', icon: GraduationCap },
      { value: 'community-drives', label: 'Community drives', description: 'Blood, food and service drives', icon: HandHeart },
      { value: 'workshops', label: 'Workshops', description: 'Hands-on learning and meetups', icon: PartyPopper },
      { value: 'local-updates', label: 'Local updates', description: 'Useful news from nearby', icon: Landmark },
    ],
  },
  {
    id: 'community',
    eyebrow: 'Find your people',
    title: 'How would you like to connect?',
    description: 'Choose the kind of community experience that feels useful to you.',
    multiple: true,
    options: [
      { value: 'student-communities', label: 'Student communities', description: 'Learn with people like you', icon: Users },
      { value: 'networking', label: 'Networking', description: 'Meet mentors and collaborators', icon: Network },
      { value: 'volunteer-teams', label: 'Volunteer teams', description: 'Take action together', icon: HandHeart },
      { value: 'ask-and-share', label: 'Ask and share', description: 'Exchange helpful local knowledge', icon: Megaphone },
    ],
  },
  {
    id: 'updates',
    eyebrow: 'Your updates',
    title: 'What should we keep you posted about?',
    description: 'Select the updates you want to see most often.',
    multiple: true,
    options: [
      { value: 'opportunities', label: 'Opportunities', description: 'Jobs, internships and scholarships', icon: BriefcaseBusiness },
      { value: 'education', label: 'Education', description: 'Admissions, courses and exams', icon: GraduationCap },
      { value: 'community', label: 'Community', description: 'Events, drives and volunteering', icon: HandHeart },
      { value: 'important', label: 'Important alerts', description: 'Essential public and local updates', icon: BellRing },
    ],
  },
];

const STORAGE_PREFIX = 'manacampus-onboarding-';

function readLocalProgress(userId: string): { answers: OnboardingAnswers; step: number } | null {
  try {
    const raw = localStorage.getItem(`${STORAGE_PREFIX}${userId}`);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as { answers?: OnboardingAnswers; step?: number };
    if (!parsed.answers || typeof parsed.step !== 'number') return null;
    return { answers: parsed.answers, step: Math.max(0, Math.min(questions.length, parsed.step)) };
  } catch {
    return null;
  }
}

function writeLocalProgress(userId: string, answers: OnboardingAnswers, step: number) {
  try {
    localStorage.setItem(`${STORAGE_PREFIX}${userId}`, JSON.stringify({ answers, step }));
  } catch {
    return;
  }
}

export function OnboardingFlow() {
  const { state, saveOnboarding } = useAuth();
  const profile = state.profile;
  const localProgress = profile?.userId ? readLocalProgress(profile.userId) : null;
  const [answers, setAnswers] = useState<OnboardingAnswers>(profile?.onboardingAnswers ?? localProgress?.answers ?? {});
  const [step, setStep] = useState(Math.min(questions.length, Math.max(0, profile?.onboardingStep ?? localProgress?.step ?? 0)));
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  if (!profile?.userId || !state.mobileNumber) return null;

  const userId = profile.userId;
  const question = questions[step];
  const selected = question ? answers[question.id] ?? [] : [];
  const progress = Math.round((Math.min(step, questions.length) / questions.length) * 100);

  const saveAndMove = async (nextAnswers: OnboardingAnswers, nextStep: number) => {
    setSaving(true);
    setError('');
    const saved = await saveOnboarding(nextAnswers, nextStep, false);
    setSaving(false);
    if (!saved) {
      setError('We could not save your progress. Please try again.');
      return;
    }
    setAnswers(nextAnswers);
    setStep(nextStep);
    writeLocalProgress(userId, nextAnswers, nextStep);
  };

  const handleSelect = (value: string) => {
    if (saving || !question) return;
    const nextAnswers = question.multiple
      ? {
          ...answers,
          [question.id]: selected.includes(value)
            ? selected.filter((item) => item !== value)
            : [...selected, value],
        }
      : { ...answers, [question.id]: [value] };

    if (question.multiple) {
      setAnswers(nextAnswers);
      writeLocalProgress(userId, nextAnswers, step);
      return;
    }

    void saveAndMove(nextAnswers, step + 1);
  };

  const handleNext = () => {
    if (saving || !question || selected.length === 0) return;
    void saveAndMove(answers, step + 1);
  };

  const handleSkip = () => {
    if (saving || !question) return;
    void saveAndMove(answers, step + 1);
  };

  const handleBack = () => {
    if (saving || step === 0) return;
    setError('');
    setStep((current) => current - 1);
  };

  const handleEnter = async () => {
    setSaving(true);
    setError('');
    const saved = await saveOnboarding(answers, questions.length, true);
    setSaving(false);
    if (!saved) {
      setError('We could not finish setting up your preferences. Please try again.');
      return;
    }
    if (profile.userId) {
      try {
        localStorage.removeItem(`${STORAGE_PREFIX}${userId}`);
      } catch {
        return;
      }
    }
  };

  return (
    <div className="fixed inset-0 z-[240] overflow-y-auto bg-background">
      <div className="mx-auto flex min-h-full w-full max-w-3xl flex-col px-5 py-6 sm:px-8 sm:py-10">
        <header className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary text-primary-foreground">
              <Sparkles className="h-4 w-4" />
            </span>
            <div>
              <p className="text-sm font-bold tracking-tight text-foreground">ManaCampus</p>
              <p className="text-[0.65rem] font-medium text-muted-foreground">Make it yours</p>
            </div>
          </div>
          <span className="rounded-full bg-primary/10 px-3 py-1.5 text-xs font-semibold text-primary">
            {step < questions.length ? `${step + 1} of ${questions.length}` : 'All set'}
          </span>
        </header>

        <div className="mt-7 h-1.5 overflow-hidden rounded-full bg-muted">
          <motion.div
            className="h-full rounded-full bg-primary"
            animate={{ width: `${step === questions.length ? 100 : Math.max(8, progress)}%` }}
            transition={{ duration: 0.35, ease: 'easeOut' }}
          />
        </div>

        <main className="flex flex-1 items-center py-8 sm:py-12">
          <AnimatePresence mode="wait" initial={false}>
            {question ? (
              <motion.section
                key={question.id}
                className="w-full"
                initial={{ opacity: 0, x: 24 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -24 }}
                transition={{ duration: 0.24, ease: 'easeOut' }}
              >
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-primary">{question.eyebrow}</p>
                <h1 className="mt-3 max-w-2xl text-3xl font-extrabold tracking-tight text-foreground sm:text-5xl">{question.title}</h1>
                <p className="mt-3 max-w-xl text-sm leading-6 text-muted-foreground sm:text-base">{question.description}</p>

                <div className="mt-8 grid gap-3 sm:grid-cols-2">
                  {question.options.map((option) => {
                    const Icon = option.icon;
                    const isSelected = selected.includes(option.value);
                    return (
                      <button
                        key={option.value}
                        type="button"
                        aria-pressed={isSelected}
                        onClick={() => handleSelect(option.value)}
                        className={cn(
                          'group flex min-h-[88px] items-center gap-4 rounded-2xl border p-4 text-left transition-all duration-200',
                          isSelected
                            ? 'border-primary bg-primary/10 shadow-md shadow-primary/10'
                            : 'border-border bg-card hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-md',
                          saving && 'pointer-events-none opacity-70'
                        )}
                      >
                        <span className={cn('flex h-11 w-11 shrink-0 items-center justify-center rounded-xl transition-colors', isSelected ? 'bg-primary text-primary-foreground' : 'bg-muted text-primary group-hover:bg-primary/10')}>
                          <Icon className="h-5 w-5" />
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="block text-sm font-bold text-foreground">{option.label}</span>
                          <span className="mt-1 block text-xs leading-5 text-muted-foreground">{option.description}</span>
                        </span>
                        <span className={cn('flex h-6 w-6 shrink-0 items-center justify-center rounded-full border transition-colors', isSelected ? 'border-primary bg-primary text-primary-foreground' : 'border-border text-transparent')}>
                          <Check className="h-3.5 w-3.5" />
                        </span>
                      </button>
                    );
                  })}
                </div>

                {error && <p className="mt-4 text-sm font-medium text-destructive" role="alert">{error}</p>}

                <div className="mt-8 flex flex-wrap items-center justify-between gap-3">
                  <button type="button" onClick={handleBack} disabled={step === 0 || saving} className="inline-flex items-center gap-2 rounded-xl px-3 py-2 text-sm font-semibold text-muted-foreground transition hover:bg-muted hover:text-foreground disabled:invisible">
                    <ArrowLeft className="h-4 w-4" />
                    Back
                  </button>
                  <div className="flex items-center gap-2">
                    <button type="button" onClick={handleSkip} disabled={saving} className="rounded-xl px-3 py-2 text-sm font-semibold text-muted-foreground transition hover:bg-muted hover:text-foreground">
                      Skip
                    </button>
                    {question.multiple && (
                      <button type="button" onClick={handleNext} disabled={saving || selected.length === 0} className="inline-flex items-center gap-2 rounded-xl bg-primary px-5 py-2.5 text-sm font-bold text-primary-foreground shadow-sm transition hover:shadow-md disabled:cursor-not-allowed disabled:opacity-40">
                        {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
                        Continue
                        <ArrowRight className="h-4 w-4" />
                      </button>
                    )}
                  </div>
                </div>
              </motion.section>
            ) : (
              <motion.section key="complete" className="w-full max-w-xl" initial={{ opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.3 }}>
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
                  <PartyPopper className="h-7 w-7" />
                </div>
                <p className="mt-7 text-xs font-bold uppercase tracking-[0.18em] text-primary">Your space is ready</p>
                <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-foreground sm:text-5xl">A better ManaCampus starts here.</h1>
                <p className="mt-4 text-sm leading-6 text-muted-foreground sm:text-base">Your preferences are saved. We will use them to make opportunities, updates and community connections more relevant to you.</p>
                {error && <p className="mt-4 text-sm font-medium text-destructive" role="alert">{error}</p>}
                <button type="button" onClick={handleEnter} disabled={saving} className="mt-8 inline-flex items-center gap-2 rounded-xl bg-primary px-5 py-3 text-sm font-bold text-primary-foreground shadow-sm transition hover:shadow-md disabled:opacity-50">
                  {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
                  Enter ManaCampus
                  <ArrowRight className="h-4 w-4" />
                </button>
              </motion.section>
            )}
          </AnimatePresence>
        </main>

        <p className="text-center text-xs text-muted-foreground">You can update these preferences later from your profile.</p>
      </div>
    </div>
  );
}
