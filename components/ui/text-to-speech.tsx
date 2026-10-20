'use client';

import { useState, useEffect, useRef, useCallback } from 'react';
import { Volume2, Square, Play, Pause, Languages } from 'lucide-react';
import { cn } from '@/lib/utils';

type SpeechState = 'idle' | 'speaking' | 'paused';

type DetectedLanguage = {
  label: string;
  lang: string;
};

const TELUGU_SCRIPT_RE = /[\u0C00-\u0C7F]/;
const DEVANAGARI_SCRIPT_RE = /[\u0900-\u097F]/;
const TELUGLISH_WORDS = [
  'ela', 'unnavu', 'bagundhi', 'namaste', 'ekkada',
  'cheppu', 'avunu', 'kadhu', 'nuvvu', 'meeru', 'baga',
];

function detectLanguage(text: string): DetectedLanguage {
  if (TELUGU_SCRIPT_RE.test(text)) {
    return { label: 'Telugu', lang: 'te-IN' };
  }
  if (DEVANAGARI_SCRIPT_RE.test(text)) {
    return { label: 'Hindi', lang: 'hi-IN' };
  }
  const lower = text.toLowerCase();
  const isTeluglish = TELUGLISH_WORDS.some((w) => {
    const re = new RegExp(`\\b${w}\\b`, 'i');
    return re.test(lower);
  });
  if (isTeluglish) {
    return { label: 'Teluglish', lang: 'en-IN' };
  }
  return { label: 'English', lang: 'en-US' };
}

function pickVoiceForLang(voices: SpeechSynthesisVoice[], lang: string): SpeechSynthesisVoice | null {
  const langPrefix = lang.split('-')[0].toLowerCase();
  const exact = voices.find((v) => v.lang.toLowerCase() === lang.toLowerCase());
  if (exact) return exact;
  const prefixMatch = voices.find((v) => v.lang.toLowerCase().startsWith(langPrefix));
  if (prefixMatch) return prefixMatch;
  const enFallback = voices.find((v) => v.lang.toLowerCase().startsWith('en'));
  return enFallback ?? voices[0] ?? null;
}

export function TextToSpeech() {
  const [text, setText] = useState('');
  const [voices, setVoices] = useState<SpeechSynthesisVoice[]>([]);
  const [state, setState] = useState<SpeechState>('idle');
  const [supported, setSupported] = useState(true);
  const [detectedLang, setDetectedLang] = useState<DetectedLanguage | null>(null);
  const utteranceRef = useRef<SpeechSynthesisUtterance | null>(null);

  useEffect(() => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
      setSupported(false);
      return;
    }

    const loadVoices = () => {
      const available = window.speechSynthesis.getVoices();
      if (available.length > 0) {
        setVoices(available);
      }
    };

    loadVoices();
    window.speechSynthesis.onvoiceschanged = loadVoices;

    return () => {
      window.speechSynthesis.onvoiceschanged = null;
      window.speechSynthesis.cancel();
    };
  }, []);

  const handleSpeak = useCallback(() => {
    if (!supported || !text.trim()) return;
    window.speechSynthesis.cancel();

    const detected = detectLanguage(text);
    setDetectedLang(detected);

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = detected.lang;
    const voice = pickVoiceForLang(voices, detected.lang);
    if (voice) utterance.voice = voice;
    utterance.rate = 1;
    utterance.pitch = 1;

    utterance.onstart = () => setState('speaking');
    utterance.onend = () => {
      setState('idle');
      setDetectedLang(null);
    };
    utterance.onerror = () => {
      setState('idle');
      setDetectedLang(null);
    };

    utteranceRef.current = utterance;
    window.speechSynthesis.speak(utterance);
  }, [supported, text, voices]);

  const handlePause = useCallback(() => {
    if (!supported) return;
    window.speechSynthesis.pause();
    setState('paused');
  }, [supported]);

  const handleResume = useCallback(() => {
    if (!supported) return;
    window.speechSynthesis.resume();
    setState('speaking');
  }, [supported]);

  const handleStop = useCallback(() => {
    if (!supported) return;
    window.speechSynthesis.cancel();
    setState('idle');
    setDetectedLang(null);
  }, [supported]);

  if (!supported) {
    return (
      <div className="mx-auto w-full max-w-lg rounded-2xl border border-border bg-card p-6 text-center">
        <Volume2 className="mx-auto mb-2 h-8 w-8 text-muted-foreground" />
        <p className="text-sm text-muted-foreground">
          Text-to-speech is not supported in this browser.
        </p>
      </div>
    );
  }

  const isIdle = state === 'idle';
  const isSpeaking = state === 'speaking';
  const isPaused = state === 'paused';

  return (
    <div className="mx-auto w-full max-w-lg rounded-2xl border border-border bg-card p-5 shadow-sm sm:p-6">
      <div className="mb-4 flex items-center gap-2">
        <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary/10">
          <Volume2 className="h-5 w-5 text-primary" />
        </div>
        <div>
          <h2 className="text-base font-semibold text-foreground">Offline Text to Speech</h2>
          <p className="text-xs text-muted-foreground">Auto-detects Telugu, Hindi, Teluglish &amp; English</p>
        </div>
      </div>

      <textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Type or paste text in Telugu, Hindi, or English..."
        rows={4}
        className="mb-4 w-full resize-none rounded-xl border border-input bg-background px-3 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
      />

      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={handleSpeak}
          disabled={!text.trim() || isSpeaking}
          className={cn(
            'inline-flex items-center gap-1.5 rounded-lg px-4 py-2 text-sm font-medium transition-colors',
            'bg-primary text-primary-foreground hover:bg-primary/90',
            'disabled:cursor-not-allowed disabled:opacity-40'
          )}
        >
          {isSpeaking ? <Square className="h-4 w-4" /> : <Play className="h-4 w-4" />}
          {isSpeaking ? 'Speaking...' : 'Speak'}
        </button>

        <button
          type="button"
          onClick={handlePause}
          disabled={!isSpeaking}
          className={cn(
            'inline-flex items-center gap-1.5 rounded-lg border border-border bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-muted',
            'disabled:cursor-not-allowed disabled:opacity-40'
          )}
        >
          <Pause className="h-4 w-4" />
          Pause
        </button>

        <button
          type="button"
          onClick={handleResume}
          disabled={!isPaused}
          className={cn(
            'inline-flex items-center gap-1.5 rounded-lg border border-border bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-muted',
            'disabled:cursor-not-allowed disabled:opacity-40'
          )}
        >
          <Play className="h-4 w-4" />
          Resume
        </button>

        <button
          type="button"
          onClick={handleStop}
          disabled={isIdle}
          className={cn(
            'inline-flex items-center gap-1.5 rounded-lg border border-destructive/30 bg-destructive/5 px-4 py-2 text-sm font-medium text-destructive transition-colors hover:bg-destructive/10',
            'disabled:cursor-not-allowed disabled:opacity-40'
          )}
        >
          <Square className="h-4 w-4" />
          Stop
        </button>
      </div>

      {state !== 'idle' && (
        <div className="mt-3 flex items-center gap-2 text-xs text-muted-foreground">
          <span
            className={cn(
              'inline-block h-2 w-2 rounded-full',
              isSpeaking ? 'animate-pulse bg-primary' : 'bg-warning'
            )}
          />
          {isSpeaking ? 'Speaking...' : 'Paused'}
        </div>
      )}

      {detectedLang && state !== 'idle' && (
        <div className="mt-2 inline-flex items-center gap-1.5 rounded-md bg-primary/5 px-2.5 py-1 text-xs font-medium text-primary">
          <Languages className="h-3 w-3" />
          Detected Language: {detectedLang.label}
        </div>
      )}
    </div>
  );
}
