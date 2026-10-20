'use client';

import { Lightbulb } from 'lucide-react';
import { QuizPost } from '@/components/feeds/quiz-post';

interface InlineQuizSlideProps {
  image: string;
  title: string;
  subtitle: string;
  quiz: {
    question: string;
    options: { id: string; label: string; isCorrect: boolean }[];
    explanation: string;
  };
  active: boolean;
}

export function InlineQuizSlide({ image, title, subtitle, quiz, active }: InlineQuizSlideProps) {
  return (
    <div className="ls-quiz-inline-slide">
      <div className="ls-quiz-inline-bg">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={image} alt={title} loading={active ? 'eager' : 'lazy'} />
      </div>
      <div className="ls-quiz-inline-overlay" />
      <div className="ls-quiz-inline-content">
        <span className="ls-quiz-inline-badge">
          <Lightbulb className="h-3 w-3" />
          Quiz
        </span>
        <h2 className="ls-quiz-inline-title">{title}</h2>
        <p className="ls-quiz-inline-subtitle">{subtitle}</p>
        <div className="ls-quiz-inline-body">
          <QuizPost quiz={quiz} />
        </div>
      </div>
    </div>
  );
}
