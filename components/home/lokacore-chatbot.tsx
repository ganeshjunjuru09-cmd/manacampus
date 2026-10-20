'use client';

import { useState, useRef, useEffect, useCallback } from 'react';
import Link from 'next/link';
import { Sparkles, X, Send, ArrowRight } from 'lucide-react';
import { cn } from '@/lib/utils';
import {
  getLokacoreResponse,
  chatSuggestions,
  type LokacoreResponse,
  type ChatSuggestion,
} from '@/lib/lokacore-chat';

interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  teluguContent?: string;
  resources?: LokacoreResponse['resources'];
  suggestions?: ChatSuggestion[];
  isDemo?: boolean;
}

let messageIdCounter = 0;
function nextId() {
  messageIdCounter += 1;
  return `msg-${messageIdCounter}`;
}

export function LokacoreChatbot() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  useEffect(() => {
    if (open && inputRef.current) {
      inputRef.current.focus();
    }
  }, [open]);

  const handleSend = useCallback(
    (text?: string) => {
      const message = (text ?? input).trim();
      if (!message) return;

      const userMsg: ChatMessage = {
        id: nextId(),
        role: 'user',
        content: message,
      };
      setMessages((prev) => [...prev, userMsg]);
      setInput('');
      setIsTyping(true);

      const response = getLokacoreResponse(message);
      window.setTimeout(() => {
        const assistantMsg: ChatMessage = {
          id: nextId(),
          role: 'assistant',
          content: response.text,
          teluguContent: response.teluguText,
          resources: response.resources,
          suggestions: response.suggestions,
          isDemo: response.isDemo,
        };
        setMessages((prev) => [...prev, assistantMsg]);
        setIsTyping(false);
      }, 600);
    },
    [input]
  );

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <>
      {/* Floating button */}
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-label={open ? 'Close LokaCore chat' : 'Ask LokaCore'}
        className={cn(
          'fixed right-4 z-50 flex items-center gap-2 rounded-full bg-primary px-4 py-3 text-sm font-medium text-primary-foreground shadow-lg transition-all hover:bg-primary/90 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2',
          'bottom-20 lg:bottom-6',
          open ? 'translate-y-2 opacity-0 pointer-events-none' : 'opacity-100'
        )}
      >
        <Sparkles className="h-5 w-5" />
        <span className="hidden sm:inline">Ask LokaCore</span>
      </button>

      {/* Chat panel — desktop floating window */}
      {open && (
        <>
          {/* Mobile backdrop */}
          <div
            className="fixed inset-0 z-40 bg-foreground/20 lg:hidden"
            onClick={() => setOpen(false)}
            aria-hidden="true"
          />

          {/* Chat window */}
          <div
            className={cn(
              'fixed z-50 flex flex-col bg-card border border-border shadow-xl',
              'left-2 right-2 bottom-2 top-16 rounded-lg',
              'lg:left-auto lg:right-4 lg:top-auto lg:bottom-6 lg:w-96 lg:h-[32rem] lg:rounded-lg'
            )}
            role="dialog"
            aria-label="LokaCore chat"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-border bg-primary/5 px-4 py-3 rounded-t-lg">
              <div className="flex items-center gap-2">
                <span className="flex h-8 w-8 items-center justify-center rounded-md bg-primary text-primary-foreground">
                  <Sparkles className="h-4 w-4" />
                </span>
                <div>
                  <p className="text-sm font-semibold text-foreground">LokaCore</p>
                  <p className="text-2xs text-muted-foreground">Your civic assistant</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close chat"
                className="flex h-8 w-8 items-center justify-center rounded-md text-muted-foreground transition hover:bg-muted hover:text-foreground"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Messages area */}
            <div
              ref={scrollRef}
              className="flex-1 overflow-y-auto px-4 py-4 space-y-4"
            >
              {messages.length === 0 ? (
                <WelcomeScreen onSuggestionClick={(label) => handleSend(label)} />
              ) : (
                messages.map((msg) => (
                  <MessageBubble key={msg.id} message={msg} />
                ))
              )}
              {isTyping && <TypingIndicator />}
            </div>

            {/* Input area */}
            <div className="border-t border-border p-3">
              <div className="flex items-center gap-2">
                <input
                  ref={inputRef}
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={handleKeyDown}
                  placeholder="Ask about scholarships, blood, schemes..."
                  className="h-10 flex-1 rounded-md border border-border bg-background px-3 text-sm placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                  aria-label="Type your message"
                />
                <button
                  type="button"
                  onClick={() => handleSend()}
                  disabled={!input.trim() || isTyping}
                  aria-label="Send message"
                  className="flex h-10 w-10 items-center justify-center rounded-md bg-primary text-primary-foreground transition hover:bg-primary/90 disabled:opacity-40 disabled:cursor-not-allowed focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-1"
                >
                  <Send className="h-4 w-4" />
                </button>
              </div>
              <p className="mt-1.5 text-2xs text-muted-foreground">
                Demo mode — responses are simulated. Real AI coming soon.
              </p>
            </div>
          </div>
        </>
      )}
    </>
  );
}

function WelcomeScreen({
  onSuggestionClick,
}: {
  onSuggestionClick: (text: string) => void;
}) {
  return (
    <div className="flex flex-col items-center gap-4 py-6 text-center">
      <span className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary">
        <Sparkles className="h-6 w-6" />
      </span>
      <div>
        <p className="text-sm font-semibold text-foreground">
          How can LokaCore help you?
        </p>
        <p className="mt-1 text-xs text-muted-foreground">
          Ask about scholarships, blood, government schemes, legal help, medical camps, and more.
        </p>
        <p className="mt-1 font-telugu text-2xs text-primary/70">
          లోకాకోర్ మీకు ఎలా సహాయపడగలదు?
        </p>
      </div>
      <div className="flex w-full flex-col gap-2">
        {chatSuggestions.map((sug) => {
          const Icon = sug.icon;
          return (
            <button
              key={sug.label}
              type="button"
              onClick={() => onSuggestionClick(sug.label)}
              className="flex items-center gap-2.5 rounded-md border border-border bg-background px-3 py-2.5 text-left text-xs text-foreground transition hover:border-primary/30 hover:bg-primary/[0.02]"
            >
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded bg-primary/10 text-primary">
                <Icon className="h-3.5 w-3.5" />
              </span>
              {sug.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}

function MessageBubble({ message }: { message: ChatMessage }) {
  const isUser = message.role === 'user';

  if (isUser) {
    return (
      <div className="flex justify-end">
        <div className="max-w-[80%] rounded-lg rounded-br-sm bg-primary px-3 py-2 text-sm text-primary-foreground">
          {message.content}
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-2">
      <div className="flex gap-2">
        <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-primary/10 text-primary">
          <Sparkles className="h-3.5 w-3.5" />
        </span>
        <div className="flex-1 space-y-1.5">
          <p className="text-sm text-foreground leading-relaxed">{message.content}</p>
          {message.teluguContent && (
            <p className="font-telugu text-xs text-primary/70">{message.teluguContent}</p>
          )}
        </div>
      </div>

      {/* Resource cards */}
      {message.resources && message.resources.length > 0 && (
        <div className="ml-9 space-y-2">
          {message.resources.map((res) => (
            <Link
              key={res.title}
              href={res.href}
              className="block rounded-md border border-border bg-background p-2.5 transition hover:border-primary/30 hover:shadow-sm"
            >
              <div className="flex items-center justify-between gap-2">
                <p className="text-xs font-medium text-foreground">{res.title}</p>
                <span className="shrink-0 rounded bg-muted px-1.5 py-0.5 text-2xs text-muted-foreground">
                  {res.badge}
                </span>
              </div>
              <p className="mt-0.5 text-2xs text-muted-foreground">{res.description}</p>
            </Link>
          ))}
        </div>
      )}

      {/* Suggestion buttons */}
      {message.suggestions && message.suggestions.length > 0 && (
        <div className="ml-9 flex flex-wrap gap-1.5">
          {message.suggestions.map((sug) => {
            const Icon = sug.icon;
            return (
              <Link
                key={sug.label}
                href={sug.href}
                className="inline-flex items-center gap-1 rounded-full border border-border bg-background px-2.5 py-1 text-2xs text-muted-foreground transition hover:border-primary/30 hover:text-foreground"
              >
                <Icon className="h-3 w-3" />
                {sug.label}
                <ArrowRight className="h-2.5 w-2.5" />
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
}

function TypingIndicator() {
  return (
    <div className="flex items-center gap-2">
      <span className="flex h-7 w-7 items-center justify-center rounded-md bg-primary/10 text-primary">
        <Sparkles className="h-3.5 w-3.5" />
      </span>
      <div className="flex gap-1">
        <span className="h-2 w-2 animate-bounce rounded-full bg-muted-foreground/60" style={{ animationDelay: '0ms' }} />
        <span className="h-2 w-2 animate-bounce rounded-full bg-muted-foreground/60" style={{ animationDelay: '150ms' }} />
        <span className="h-2 w-2 animate-bounce rounded-full bg-muted-foreground/60" style={{ animationDelay: '300ms' }} />
      </div>
    </div>
  );
}
