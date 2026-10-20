'use client';

import { useState, useCallback } from 'react';
import { Check, X, Lightbulb, RotateCcw } from 'lucide-react';
import { cn } from '@/lib/utils';
import { hapticLight, hapticMedium } from '@/lib/haptics';
import { type QuizData } from '@/lib/feeds-data';

interface QuizPostProps {
  quiz: QuizData;
}

export function QuizPost({ quiz }: QuizPostProps) {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const handleSelect = useCallback((id: string) => {
    if (submitted) return;
    hapticLight();
    setSelectedId(id);
  }, [submitted]);

  const handleSubmit = useCallback(() => {
    if (!selectedId) return;
    hapticMedium();
    setSubmitted(true);
  }, [selectedId]);

  const handleReset = useCallback(() => {
    hapticLight();
    setSelectedId(null);
    setSubmitted(false);
  }, []);

  const selectedOption = quiz.options.find((o) => o.id === selectedId);
  const isCorrect = selectedOption?.isCorrect ?? false;

  return (
    <div className="ls-quiz-container" data-interactive="true">
      <div className="ls-quiz-question">
        <Lightbulb className="h-4 w-4 text-primary shrink-0" />
        <p className="text-sm font-medium text-foreground">{quiz.question}</p>
      </div>

      <div className="ls-quiz-options">
        {quiz.options.map((option) => {
          const isSelected = option.id === selectedId;
          const showCorrect = submitted && option.isCorrect;
          const showWrong = submitted && isSelected && !option.isCorrect;

          return (
            <button
              key={option.id}
              type="button"
              onClick={() => handleSelect(option.id)}
              disabled={submitted}
              className={cn(
                'ls-quiz-option',
                isSelected && !submitted && 'ls-quiz-option--selected',
                showCorrect && 'ls-quiz-option--correct',
                showWrong && 'ls-quiz-option--wrong',
                submitted && !isSelected && !option.isCorrect && 'ls-quiz-option--dimmed'
              )}
            >
              <span className="ls-quiz-option-label">{option.label}</span>
              {showCorrect && <Check className="h-4 w-4 text-success" />}
              {showWrong && <X className="h-4 w-4 text-destructive" />}
            </button>
          );
        })}
      </div>

      {!submitted ? (
        <button
          type="button"
          onClick={handleSubmit}
          disabled={!selectedId}
          className="ls-quiz-submit-btn"
        >
          Submit Answer
        </button>
      ) : (
        <div className="ls-quiz-result">
          <div className={cn(
            'ls-quiz-result-banner',
            isCorrect ? 'ls-quiz-result-banner--correct' : 'ls-quiz-result-banner--wrong'
          )}>
            {isCorrect ? (
              <><Check className="h-4 w-4" /> Correct!</>
            ) : (
              <><X className="h-4 w-4" /> Not quite right</>
            )}
          </div>
          <p className="ls-quiz-explanation">{quiz.explanation}</p>
          <button
            type="button"
            onClick={handleReset}
            className="ls-quiz-reset-btn"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Try Again
          </button>
        </div>
      )}
    </div>
  );
}
