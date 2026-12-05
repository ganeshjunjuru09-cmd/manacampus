'use client';

import { memo, useState, useRef, useCallback, useEffect, useMemo } from 'react';
import {
  ThumbsUp,
  ThumbsDown,
  Bookmark,
  Share2,
  MapPin,
  Info,
  AlertCircle,
  MessageCircle,
  GraduationCap,
  Briefcase,
  FileText,
  Droplet,
  Stethoscope,
  CalendarDays,
  PawPrint,
  UtensilsCrossed,
  Megaphone,
  HeartPulse,
  Landmark,
  Copy,
  Check,
  ArrowRight,
  Download,
  Volume2,
  Square,
  Eye,
  X,
  ChevronDown,
  Gauge,
  Languages,
  Building2,
  Wallet,
  CalendarClock,
  type LucideIcon,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { hapticLight } from '@/lib/haptics';
import {
  type FeedPost,
  type FeedItemType,
  type FeedDisplayMode,
} from '@/lib/feeds-data';
import { VerifiedTick } from '@/components/feeds/verified-tick';
import { useFeedInteraction } from '@/components/feeds/feed-interaction-context';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog';
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from '@/components/ui/sheet';
import { PostContentRenderer } from '@/components/feeds/post-content-renderer';
import { CommentSheet } from '@/components/feeds/comment-sheet';
import { ImageViewer } from '@/components/feeds/image-viewer';
import { confirmExternalLink, isExternalLink } from '@/components/feeds/external-link-confirm';
import { RevealImage } from '@/components/feeds/reveal-image';
import { useAuth } from '@/lib/auth-context';

const typeIconMap: Record<FeedItemType, LucideIcon> = {
  'government-update': Landmark,
  scholarship: GraduationCap,
  job: Briefcase,
  internship: Briefcase,
  'college-update': FileText,
  'blood-request': Droplet,
  'medical-camp': Stethoscope,
  'community-event': CalendarDays,
  'animal-welfare': PawPrint,
  annadanam: UtensilsCrossed,
  announcement: Megaphone,
  'health-resource': HeartPulse,
};

const placeholderImages: Record<string, string> = {
  scholarship: 'https://images.pexels.com/photos/5212317/pexels-photo-5212317.jpeg?auto=compress&cs=tinysrgb&h=400&w=800',
  job: 'https://images.pexels.com/photos/3184292/pexels-photo-3184292.jpeg?auto=compress&cs=tinysrgb&h=400&w=800',
  internship: 'https://images.pexels.com/photos/3184292/pexels-photo-3184292.jpeg?auto=compress&cs=tinysrgb&h=400&w=800',
  'blood-request': 'https://images.pexels.com/photos/3881113/pexels-photo-3881113.jpeg?auto=compress&cs=tinysrgb&h=400&w=800',
  'medical-camp': 'https://images.pexels.com/photos/263402/pexels-photo-263402.jpeg?auto=compress&cs=tinysrgb&h=400&w=800',
  'community-event': 'https://images.pexels.com/photos/2168974/pexels-photo-2168974.jpeg?auto=compress&cs=tinysrgb&h=400&w=800',
  'animal-welfare': 'https://images.pexels.com/photos/4587955/pexels-photo-4587955.jpeg?auto=compress&cs=tinysrgb&h=400&w=800',
  annadanam: 'https://images.pexels.com/photos/6489663/pexels-photo-6489663.jpeg?auto=compress&cs=tinysrgb&h=400&w=800',
  'government-update': 'https://images.pexels.com/photos/8875626/pexels-photo-8875626.jpeg?auto=compress&cs=tinysrgb&h=400&w=800',
  'college-update': 'https://images.pexels.com/photos/207692/pexels-photo-207692.jpeg?auto=compress&cs=tinysrgb&h=400&w=800',
  announcement: 'https://images.pexels.com/photos/7210733/pexels-photo-7210733.jpeg?auto=compress&cs=tinysrgb&h=400&w=800',
  'health-resource': 'https://images.pexels.com/photos/263402/pexels-photo-263402.jpeg?auto=compress&cs=tinysrgb&h=400&w=800',
};

function getPlaceholderImage(type: FeedItemType): string {
  return placeholderImages[type] ?? placeholderImages['announcement'];
}

function getInitials(name: string): string {
  return name
    .split(' ')
    .map((w) => w[0])
    .slice(0, 2)
    .join('')
    .toUpperCase();
}

function formatCount(n: number): string {
  if (n >= 1000) return `${(n / 1000).toFixed(1).replace(/\.0$/, '')}k`;
  return String(n);
}

// Determine if a post should use the dark (black background) mode
function isDarkMode(post: FeedPost): boolean {
  return post.type === 'blood-request' || post.displayMode === 'quiz';
}

interface FullScreenFeedPostProps {
  post: FeedPost;
  active: boolean;
  sortMode?: 'latest' | 'trending' | 'unread';
  postIndex?: number;
  totalPosts?: number;
}

const TELUGU_SCRIPT_RE = /[\u0C00-\u0C7F]/;
const DEVANAGARI_SCRIPT_RE = /[\u0900-\u097F]/;
const TELUGLISH_WORDS = [
  'ela', 'unnavu', 'bagundhi', 'namaste', 'ekkada',
  'cheppu', 'avunu', 'kadhu', 'nuvvu', 'meeru', 'baga',
];

type DetectedLang = { label: string; lang: string };

function detectLang(text: string): DetectedLang {
  if (TELUGU_SCRIPT_RE.test(text)) return { label: 'Telugu', lang: 'te-IN' };
  if (DEVANAGARI_SCRIPT_RE.test(text)) return { label: 'Hindi', lang: 'hi-IN' };
  const lower = text.toLowerCase();
  if (TELUGLISH_WORDS.some((w) => new RegExp(`\\b${w}\\b`, 'i').test(lower))) {
    return { label: 'Teluglish', lang: 'en-IN' };
  }
  return { label: 'English', lang: 'en-US' };
}

function pickVoice(voices: SpeechSynthesisVoice[], lang: string): SpeechSynthesisVoice | null {
  const prefix = lang.split('-')[0].toLowerCase();
  return voices.find((v) => v.lang.toLowerCase() === lang.toLowerCase())
    ?? voices.find((v) => v.lang.toLowerCase().startsWith(prefix))
    ?? voices.find((v) => v.lang.toLowerCase().startsWith('en'))
    ?? voices[0]
    ?? null;
}

const SPEED_OPTIONS = [0.5, 0.75, 1, 1.25, 1.5, 2] as const;
type Speed = typeof SPEED_OPTIONS[number];

function formatTime(seconds: number): string {
  const m = Math.floor(seconds / 60);
  const s = Math.floor(seconds % 60);
  return `${m}:${s.toString().padStart(2, '0')}`;
}

function SpeakButton({ post, active = true }: { post: FeedPost; active?: boolean }) {
  const [speaking, setSpeaking] = useState(false);
  const [paused, setPaused] = useState(false);
  const [currentWordIdx, setCurrentWordIdx] = useState(-1);
  const [voices, setVoices] = useState<SpeechSynthesisVoice[]>([]);
  const [speed, setSpeed] = useState<Speed>(1);
  const [elapsed, setElapsed] = useState(0);
  const [detectedLabel, setDetectedLabel] = useState<string | null>(null);
  const utteranceRef = useRef<SpeechSynthesisUtterance | null>(null);
  const textRef = useRef<string>('');
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const speedRef = useRef<Speed>(1);

  const fullText = useMemo(
    () => `${post.title}. ${post.description}${post.fullContent ? '. ' + post.fullContent : ''}`,
    [post]
  );
  const words = useMemo(() => fullText.split(/\s+/), [fullText]);

  useEffect(() => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    const loadVoices = () => {
      const v = window.speechSynthesis.getVoices();
      if (v.length > 0) setVoices(v);
    };
    loadVoices();
    window.speechSynthesis.onvoiceschanged = loadVoices;
    return () => {
      window.speechSynthesis.onvoiceschanged = null;
    };
  }, []);

  const stopTimer = useCallback(() => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
  }, []);

  const startTimer = useCallback(() => {
    stopTimer();
    timerRef.current = setInterval(() => {
      setElapsed((e) => e + 1);
    }, 1000);
  }, [stopTimer]);

  const resetState = useCallback(() => {
    setSpeaking(false);
    setPaused(false);
    setCurrentWordIdx(-1);
    setElapsed(0);
    setDetectedLabel(null);
    stopTimer();
  }, [stopTimer]);

  const handleStop = useCallback(() => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();
    resetState();
  }, [resetState]);

  const doSpeak = useCallback(() => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();
    const detected = detectLang(fullText);
    setDetectedLabel(detected.label);
    textRef.current = fullText;
    const utterance = new SpeechSynthesisUtterance(fullText);
    utterance.lang = detected.lang;
    const voice = pickVoice(voices, detected.lang);
    if (voice) utterance.voice = voice;
    utterance.rate = speedRef.current;
    utterance.pitch = 1;
    utterance.onboundary = (e: SpeechSynthesisEvent) => {
      if (e.name !== 'word') return;
      const charIndex = e.charIndex;
      const upTo = textRef.current.slice(0, charIndex);
      const wordIndex = upTo.split(/\s+/).length - 1;
      setCurrentWordIdx(wordIndex);
    };
    utterance.onend = () => resetState();
    utterance.onerror = () => resetState();
    utteranceRef.current = utterance;
    setElapsed(0);
    window.speechSynthesis.speak(utterance);
    setSpeaking(true);
    setPaused(false);
    startTimer();
  }, [fullText, voices, resetState, startTimer]);

  const handleSpeak = useCallback(() => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    if (speaking && !paused) {
      window.speechSynthesis.pause();
      setPaused(true);
      stopTimer();
      return;
    }
    if (speaking && paused) {
      window.speechSynthesis.resume();
      setPaused(false);
      startTimer();
      return;
    }
    doSpeak();
  }, [speaking, paused, doSpeak, stopTimer, startTimer]);

  const changeSpeed = useCallback((newSpeed: Speed) => {
    speedRef.current = newSpeed;
    setSpeed(newSpeed);
    if (speaking) {
      const wasPaused = paused;
      doSpeak();
      if (wasPaused) {
        window.speechSynthesis.pause();
        setPaused(true);
        stopTimer();
      }
    }
  }, [speaking, paused, doSpeak, stopTimer]);

  useEffect(() => {
    if (!active && speaking) {
      handleStop();
    }
  }, [active, speaking, handleStop]);

  useEffect(() => {
    return () => {
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
      stopTimer();
    };
  }, [stopTimer]);

  const highlightedText = useMemo(() => {
    if (!speaking || currentWordIdx < 0) return null;
    return (
      <div className="ls-speak-highlight-box" data-interactive="true">
        {words.map((w, i) => (
          <span
            key={i}
            className={i === currentWordIdx ? 'ls-speak-word ls-speak-word--active' : 'ls-speak-word'}
          >
            {w}{' '}
          </span>
        ))}
      </div>
    );
  }, [speaking, currentWordIdx, words]);

  const buttonLabel = speaking ? (paused ? 'Resume' : 'Pause') : 'Listen';

  return (
    <>
      <button
        type="button"
        className={`ls-speak-btn ${speaking ? 'ls-speak-btn--speaking' : ''}`}
        onClick={handleSpeak}
        aria-label={speaking ? (paused ? 'Resume reading' : 'Pause reading') : 'Listen to this post'}
        data-interactive="true"
      >
        {speaking && !paused ? <Square className="h-3.5 w-3.5 ls-speak-icon" /> : <Volume2 className="h-3.5 w-3.5 ls-speak-icon" />}
        {buttonLabel}
      </button>
      {speaking && (
        <button
          type="button"
          className="ls-speak-btn ls-speak-btn--stop"
          onClick={handleStop}
          aria-label="Stop reading"
          data-interactive="true"
        >
          <X className="h-3.5 w-3.5 ls-speak-icon" />
          Stop
        </button>
      )}
      {speaking && (
        <div className="ls-speak-controls-bar" data-interactive="true">
          <div className="ls-speak-timer-row">
            <span className="ls-speak-timer-time">{formatTime(elapsed)}</span>
            {detectedLabel && (
              <span className="ls-speak-lang-badge">
                <Languages className="h-3 w-3" />
                {detectedLabel}
              </span>
            )}
          </div>
          <div className="ls-speak-speed-row">
            <Gauge className="h-3.5 w-3.5 ls-speak-speed-icon" />
            <div className="ls-speak-speed-pills">
              {SPEED_OPTIONS.map((s) => (
                <button
                  key={s}
                  type="button"
                  className={`ls-speak-speed-pill ${s === speed ? 'ls-speak-speed-pill--active' : ''}`}
                  onClick={() => changeSpeed(s)}
                  data-interactive="true"
                >
                  {s}x
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
      {highlightedText}
    </>
  );
}

function FullScreenFeedPostInner({ post, active, sortMode = 'latest', postIndex = 0, totalPosts = 0 }: FullScreenFeedPostProps) {
  const {
    isSaved,
    isLiked,
    isDisliked,
    toggleSave,
    toggleLike,
    toggleDislike,
    openShare,
    openReport,
    getEngagementCounts,
  } = useFeedInteraction();

  const [imgError, setImgError] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [aboutOpen, setAboutOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const [commentsOpen, setCommentsOpen] = useState(false);
  const [likePulse, setLikePulse] = useState(false);
  const [reaction, setReaction] = useState<{ type: 'like' | 'dislike'; id: number; isUndo?: boolean } | null>(null);
  const reactionIdRef = useRef(0);
  const [zoomOpen, setZoomOpen] = useState(false);
  const [detailsOpen, setDetailsOpen] = useState(false);
  const [showViewerBadge, setShowViewerBadge] = useState(true);
  const likeBtnRef = useRef<HTMLButtonElement>(null);
  const { state: authState } = useAuth();
  const isSignedIn = authState.status !== 'logged-out';

  const openZoom = useCallback(() => {
    setZoomOpen(true);
  }, []);

  const saved = isSaved(post.feedId);
  const liked = isLiked(post.feedId);
  const disliked = isDisliked(post.feedId);
  const counts = getEngagementCounts(post.feedId);

  useEffect(() => {
    const timer = setTimeout(() => setShowViewerBadge(false), 5000);
    return () => clearTimeout(timer);
  }, []);

  const triggerReaction = useCallback((type: 'like' | 'dislike', isUndo = false) => {
    const id = ++reactionIdRef.current;
    setReaction({ type, id, isUndo });
    setTimeout(() => {
      setReaction((prev) => (prev && prev.id === id ? null : prev));
    }, isUndo ? 900 : 1200);
  }, []);

  const handleLikeClick = useCallback(() => {
    const wasLiked = isLiked(post.feedId);
    if (isSignedIn) triggerReaction('like', wasLiked);
    toggleLike(post);
  }, [isSignedIn, isLiked, post, toggleLike, triggerReaction]);

  const handleDislikeClick = useCallback(() => {
    const wasDisliked = isDisliked(post.feedId);
    if (isSignedIn) triggerReaction('dislike', wasDisliked);
    toggleDislike(post);
  }, [isSignedIn, isDisliked, post, toggleDislike, triggerReaction]);

  const reactionOverlay = reaction && (
    <>
      <div
        key={reaction.id}
        className={`ls-center-reaction ls-center-reaction--${reaction.type}${reaction.isUndo ? ' ls-center-reaction--undo' : ''}`}
      >
        {reaction.type === 'like' ? (
          <ThumbsUp className="ls-center-reaction-icon" fill="currentColor" strokeWidth={1} />
        ) : (
          <ThumbsDown className="ls-center-reaction-icon" fill="currentColor" strokeWidth={1} />
        )}
      </div>
      {reaction.isUndo && (
        <div key={`burst-${reaction.id}`} className={`ls-reaction-burst ls-reaction-burst--${reaction.type}`}>
          {Array.from({ length: 8 }).map((_, i) => (
            <span
              key={i}
              className="ls-reaction-particle"
              style={{
                '--burst-angle': `${(360 / 8) * i}deg`,
                '--burst-color': reaction.type === 'like' ? 'hsl(var(--primary))' : 'hsl(var(--destructive))',
              } as React.CSSProperties}
            />
          ))}
        </div>
      )}
    </>
  );

  const liveBadgeOverlay = (
    <>
      {post.isLive && (
        <div className="ls-live-indicator-overlay">
          <span className="ls-live-dot" />
          LIVE
        </div>
      )}
      {showViewerBadge && counts.viewCount > 0 && (
        <div className={`ls-viewer-count-overlay${post.isLive ? ' ls-viewer-count-overlay--live' : ''}`}>
          <Eye className="h-2.5 w-2.5" />
          {formatCount(counts.viewCount)} {post.isLive ? 'watching' : 'reading'}
        </div>
      )}
    </>
  );

  const displayMode: FeedDisplayMode = post.displayMode ?? 'standard';
  const isFullScreenVideo = displayMode === 'full-screen-video';
  const isImageOnly = displayMode === 'image-only';
  const isDark = isDarkMode(post);

  const imageUrl = !imgError
    ? post.image ?? post.thumbnail ?? getPlaceholderImage(post.type)
    : getPlaceholderImage(post.type);

  const TypeIcon = typeIconMap[post.type];

  const copyPostId = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(post.feedId).then(() => {
        setCopied(true);
        setTimeout(() => setCopied(false), 1500);
      });
    }
  };

  const handleMenuAbout = () => {
    setMenuOpen(false);
    setAboutOpen(true);
  };

  const handleMenuReport = () => {
    setMenuOpen(false);
    openReport(post);
  };

  const handleMenuCopyId = () => {
    copyPostId();
    setMenuOpen(false);
  };

  const handleDownload = useCallback(async () => {
    try {
      const res = await fetch(imageUrl, { mode: 'cors' });
      const blob = await res.blob();
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `manacampus-${post.feedId}.jpg`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    } catch {
      window.open(imageUrl, '_blank');
    }
  }, [imageUrl, post.feedId]);

  const handleWhatsAppShare = () => {
    const text = `Check this post on ManaCampus: ${post.title}`;
    const url = `https://wa.me/?text=${encodeURIComponent(text)}`;
    window.open(url, '_blank');
  };

  // ===== Unified bottom action bar (used by all feed modes) =====
  const bottomActionBar = (
    <footer className="ls-post-actions">
      <button
        ref={likeBtnRef}
        type="button"
        onClick={handleLikeClick}
        className={cn(
          'ls-post-action-btn',
          likePulse && 'ls-like-btn-pulse',
          liked ? 'text-primary' : 'text-muted-foreground hover:text-foreground'
        )}
        aria-label={liked ? 'Remove like' : 'Like'}
        data-interactive="true"
      >
        <ThumbsUp className="h-[18px] w-[18px]" fill={liked ? 'currentColor' : 'none'} />
        <span className="ls-post-action-count">{formatCount(counts.likeCount)}</span>
      </button>

      <button
        type="button"
        onClick={handleDislikeClick}
        className={cn(
          'ls-post-action-btn',
          disliked ? 'text-destructive' : 'text-muted-foreground hover:text-foreground'
        )}
        aria-label={disliked ? 'Remove dislike' : 'Dislike'}
        data-interactive="true"
      >
        <ThumbsDown className="h-[18px] w-[18px]" fill={disliked ? 'currentColor' : 'none'} />
        <span className="ls-post-action-count">{formatCount(counts.dislikeCount)}</span>
      </button>

      <button
        type="button"
        onClick={() => {
          hapticLight();
          setCommentsOpen(true);
        }}
        className="ls-post-action-btn text-muted-foreground hover:text-foreground"
        aria-label="Comments"
        data-interactive="true"
      >
        <MessageCircle className="h-[18px] w-[18px]" />
        <span className="ls-post-action-count">{formatCount(counts.viewCount)}</span>
      </button>

      <button
        type="button"
        onClick={() => toggleSave(post)}
        className={cn(
          'ls-post-action-btn',
          saved ? 'text-primary' : 'text-muted-foreground hover:text-foreground'
        )}
        aria-label={saved ? 'Unsave' : 'Save'}
        data-interactive="true"
      >
        <Bookmark className="h-[18px] w-[18px]" fill={saved ? 'currentColor' : 'none'} />
        <span className="ls-post-action-count">{formatCount(counts.saveCount)}</span>
      </button>

      <button
        type="button"
        onClick={() => openShare(post)}
        className="ls-post-action-btn text-muted-foreground hover:text-foreground"
        aria-label="Share"
        data-interactive="true"
      >
        <Share2 className="h-[18px] w-[18px]" />
        <span className="ls-post-action-count">{formatCount(counts.shareCount)}</span>
      </button>

      <div className="ls-post-action-divider" />

      <SpeakButton post={post} active={active} />
    </footer>
  );

  // ===== Job details bottom sheet =====
  const jobDetailsSheet = post.job && (
    <Sheet open={detailsOpen} onOpenChange={setDetailsOpen}>
      <SheetContent side="bottom" className="ls-job-details-sheet">
        <SheetHeader className="ls-job-details-header">
          <SheetTitle className="ls-job-details-title">Job Details</SheetTitle>
        </SheetHeader>
        <div className="ls-job-details-body">
          {post.job.organization && (
            <div className="ls-job-details-row">
              <Building2 className="ls-job-details-icon" />
              <div className="ls-job-details-content">
                <span className="ls-job-details-label">Organization</span>
                <span className="ls-job-details-value">{post.job.organization}</span>
              </div>
            </div>
          )}
          {post.job.qualification && (
            <div className="ls-job-details-row">
              <GraduationCap className="ls-job-details-icon" />
              <div className="ls-job-details-content">
                <span className="ls-job-details-label">Qualification</span>
                <span className="ls-job-details-value">{post.job.qualification}</span>
              </div>
            </div>
          )}
          {post.job.salary && (
            <div className="ls-job-details-row">
              <Wallet className="ls-job-details-icon" />
              <div className="ls-job-details-content">
                <span className="ls-job-details-label">Salary</span>
                <span className="ls-job-details-value">{post.job.salary}</span>
              </div>
            </div>
          )}
          {post.job.lastDate && (
            <div className="ls-job-details-row">
              <CalendarClock className="ls-job-details-icon ls-job-details-icon--danger" />
              <div className="ls-job-details-content">
                <span className="ls-job-details-label">Last date</span>
                <span className="ls-job-details-value ls-job-details-value--danger">{post.job.lastDate}</span>
              </div>
            </div>
          )}
        </div>
        <div className="ls-job-details-footer">
          <a
            href={post.actionHref}
            className="ls-job-details-apply-btn"
            onClick={(e) => {
              setDetailsOpen(false);
              if (isExternalLink(post.actionHref)) {
                e.preventDefault();
                confirmExternalLink(post.actionHref).then((ok) => {
                  if (ok) window.open(post.actionHref, '_blank');
                });
              }
            }}
          >
            Apply Now
            <ArrowRight className="h-4 w-4" />
          </a>
        </div>
      </SheetContent>
    </Sheet>
  );

  // ===== Floating action rail (for poster/image-only posts) =====
  const floatingActions = (
    <div className="ls-floating-action-rail">
      <button
        ref={likeBtnRef}
        type="button"
        onClick={handleLikeClick}
        className={cn(
          'ls-floating-action-btn',
          likePulse && 'ls-like-btn-pulse',
          liked && 'ls-floating-action-btn--active'
        )}
        aria-label={liked ? 'Remove like' : 'Like'}
        data-interactive="true"
      >
        <ThumbsUp className="h-5 w-5" fill={liked ? 'currentColor' : 'none'} />
        <span className="ls-floating-action-count">{formatCount(counts.likeCount)}</span>
      </button>

      <button
        type="button"
        onClick={handleDislikeClick}
        className={cn(
          'ls-floating-action-btn',
          disliked && 'ls-floating-action-btn--dislike'
        )}
        aria-label={disliked ? 'Remove dislike' : 'Dislike'}
        data-interactive="true"
      >
        <ThumbsDown className="h-5 w-5" fill={disliked ? 'currentColor' : 'none'} />
        <span className="ls-floating-action-count">{formatCount(counts.dislikeCount)}</span>
      </button>

      <button
        type="button"
        onClick={() => {
          hapticLight();
          setCommentsOpen(true);
        }}
        className="ls-floating-action-btn"
        aria-label="Comments"
        data-interactive="true"
      >
        <MessageCircle className="h-5 w-5" />
        <span className="ls-floating-action-count">{formatCount(counts.viewCount)}</span>
      </button>

      <button
        type="button"
        onClick={() => toggleSave(post)}
        className={cn(
          'ls-floating-action-btn',
          saved && 'ls-floating-action-btn--active'
        )}
        aria-label={saved ? 'Unsave' : 'Save'}
        data-interactive="true"
      >
        <Bookmark className="h-5 w-5" fill={saved ? 'currentColor' : 'none'} />
        <span className="ls-floating-action-count">{formatCount(counts.saveCount)}</span>
      </button>

      <button
        type="button"
        onClick={() => openShare(post)}
        className="ls-floating-action-btn"
        aria-label="Share"
        data-interactive="true"
      >
        <Share2 className="h-5 w-5" />
        <span className="ls-floating-action-count">{formatCount(counts.shareCount)}</span>
      </button>

      <button
        type="button"
        onClick={handleWhatsAppShare}
        className="ls-floating-action-btn ls-floating-action-btn--whatsapp"
        aria-label="Share on WhatsApp"
        data-interactive="true"
      >
        <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.149-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.149-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51l-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.89-11.893a11.821 11.821 0 00-3.48-8.413z"/>
        </svg>
        <span className="ls-floating-action-count">Share</span>
      </button>

      <button
        type="button"
        onClick={handleDownload}
        className="ls-floating-action-btn ls-floating-action-btn--download"
        aria-label="Download image"
        data-interactive="true"
      >
        <Download className="h-5 w-5" />
        <span className="ls-floating-action-count">Save</span>
      </button>
    </div>
  );

  // ===== IMAGE-ZOOM VIEWER (fullscreen pinch & zoom) =====
  const zoomViewer = (
    <ImageViewer
      src={imageUrl}
      alt={post.title}
      open={zoomOpen}
      onClose={() => setZoomOpen(false)}
    />
  );

  // ===== IMAGE-ONLY / POSTER MODE =====
  if (isImageOnly) {
    return (
        <div className="ls-fullscreen-post ls-fullscreen-post--image-only">
          <div className="ls-post-image-area ls-post-image-area--viewport-full">
            <RevealImage
              src={imageUrl}
              alt={post.title}
              className="ls-poster-image-fill"
              loading="eager"
              onClick={openZoom}
              style={{ cursor: 'pointer' }}
              onError={() => setImgError(true)}
            />
            <div className="ls-poster-gradient-overlay" />

            {liveBadgeOverlay}

            {totalPosts > 0 && (
              <div className="ls-post-counter-overlay">
                {postIndex + 1}/{totalPosts}
              </div>
            )}

            <button
              type="button"
              className="ls-post-author-overlay ls-post-author-overlay--slide-up"
              onClick={() => setAboutOpen(true)}
              aria-label={`Posted by ${post.author.authorName}`}
            >
              <span className="ls-post-author-overlay-name">{post.author.authorName}</span>
            </button>

            {post.actionLabel && (
              <div className="ls-image-only-cta">
                <a href={post.actionHref} className="ls-image-only-cta-btn" onClick={(e) => {
                  if (isExternalLink(post.actionHref)) {
                    e.preventDefault();
                    confirmExternalLink(post.actionHref).then((ok) => {
                      if (ok) window.open(post.actionHref, '_blank');
                    });
                  }
                }}>
                  {post.actionLabel}
                  <ArrowRight className="h-4 w-4" />
                </a>
              </div>
            )}
          </div>

          <div className="ls-post-source-banner ls-post-source-banner--overlay ls-post-source-banner--shimmer">
            <div className="ls-post-source-logo">
              <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4" xmlns="http://www.w3.org/2000/svg">
                <path d="M12 3L4 7v6c0 4.5 3.2 8.5 8 10 4.8-1.5 8-5.5 8-10V7l-8-4z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
                <path d="M9 12.5l2 2 4-4.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
            <span className="ls-post-source-label">ManaCampus</span>
            <span className="ls-post-source-sep">·</span>
            <span className="ls-post-source-name">Sourced from {post.source}</span>
          </div>

          <div className="ls-post-datetime-row ls-post-datetime-row--overlay">
            <div className="ls-post-datetime-location">
              <MapPin className="h-3 w-3 shrink-0" />
              <span>{post.location}</span>
            </div>
            <span className="ls-post-datetime-text">{post.publishedDate} · {post.publishedTime}</span>
          </div>

          {bottomActionBar}

          <CommentSheet
            open={commentsOpen}
            onOpenChange={setCommentsOpen}
            feedId={post.feedId}
          />

          <AboutPostDialog
            post={post}
            open={aboutOpen}
            onOpenChange={setAboutOpen}
            TypeIcon={TypeIcon}
            copied={copied}
            copyPostId={copyPostId}
          />
          {reactionOverlay}
        </div>
    );
  }

  // ===== DARK MODE (blood donation, quiz) =====
  if (isDark) {
    return (
        <div className="ls-fullscreen-post ls-fullscreen-post--dark">
          {/* Small expandable image at top */}
          {imageUrl && (
            <div className="ls-dark-post-image-wrapper">
              <div
                className="ls-dark-post-image-btn"
                onClick={openZoom}
                style={{ cursor: 'pointer' }}
              >
                <RevealImage
                  src={imageUrl}
                  alt={post.title}
                  className="block h-auto w-full object-contain"
                  loading="eager"
                  onError={() => setImgError(true)}
                />
              </div>
              {liveBadgeOverlay}
              {totalPosts > 0 && (
                <div className="ls-post-counter-overlay">
                  {postIndex + 1}/{totalPosts}
                </div>
              )}
            </div>
          )}

          {/* Source banner */}
          <div className="ls-post-source-banner ls-post-source-banner--dark ls-post-source-banner--shimmer">
            <div className="ls-post-source-logo">
              <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4" xmlns="http://www.w3.org/2000/svg">
                <path d="M12 3L4 7v6c0 4.5 3.2 8.5 8 10 4.8-1.5 8-5.5 8-10V7l-8-4z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
                <path d="M9 12.5l2 2 4-4.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
            <span className="ls-post-source-label">ManaCampus</span>
            <span className="ls-post-source-sep">·</span>
            <span className="ls-post-source-name">Sourced from {post.source}</span>
          </div>

          {/* Location + Date/Time row */}
          <div className="ls-post-datetime-row ls-post-datetime-row--dark">
            <div className="ls-post-datetime-location">
              <MapPin className="h-3 w-3 shrink-0" />
              <span>{post.location}</span>
            </div>
            <span className="ls-post-datetime-text">{post.publishedDate} · {post.publishedTime}</span>
          </div>

          {/* Content area */}
          <div className="ls-post-content-area ls-post-content-area--dark">
            <PostContentRenderer post={post} active={active} />
          </div>

          {/* Bottom action bar with Listen button */}
          {bottomActionBar}

          <CommentSheet
            open={commentsOpen}
            onOpenChange={setCommentsOpen}
            feedId={post.feedId}
          />

          <Sheet open={menuOpen} onOpenChange={setMenuOpen}>
            <SheetContent side="bottom" className="ls-menu-sheet">
              <SheetHeader>
                <SheetTitle className="text-center text-sm font-semibold">Post Options</SheetTitle>
              </SheetHeader>
              <div className="ls-menu-sheet-items">
                <button type="button" onClick={handleMenuAbout} className="ls-menu-sheet-item">
                  <Info className="h-5 w-5 text-primary" />
                  <span className="ls-menu-sheet-item-text">
                    <span className="ls-menu-sheet-item-label">About This Post</span>
                    <span className="ls-menu-sheet-item-desc">View author and post details</span>
                  </span>
                </button>
                <button type="button" onClick={handleMenuReport} className="ls-menu-sheet-item">
                  <AlertCircle className="h-5 w-5 text-destructive" />
                  <span className="ls-menu-sheet-item-text">
                    <span className="ls-menu-sheet-item-label ls-menu-sheet-item-label--danger">Report</span>
                    <span className="ls-menu-sheet-item-desc">Report this post for review</span>
                  </span>
                </button>
                <button type="button" onClick={handleMenuCopyId} className="ls-menu-sheet-item">
                  {copied ? <Check className="h-5 w-5 text-success" /> : <Copy className="h-5 w-5 text-muted-foreground" />}
                  <span className="ls-menu-sheet-item-text">
                    <span className="ls-menu-sheet-item-label">{copied ? 'Copied!' : 'Copy Post ID'}</span>
                    <span className="ls-menu-sheet-item-desc font-mono text-2xs">{post.feedId}</span>
                  </span>
                </button>
              </div>
            </SheetContent>
          </Sheet>

          <AboutPostDialog
            post={post}
            open={aboutOpen}
            onOpenChange={setAboutOpen}
            TypeIcon={TypeIcon}
            copied={copied}
            copyPostId={copyPostId}
          />
          {zoomViewer}
          {reactionOverlay}
        </div>
    );
  }

  // ===== STANDARD / NEWS MODE =====
  return (
      <div className="ls-fullscreen-post">
        {/* ── Media Area (20dvh) ── */}
        {isFullScreenVideo && post.video ? (
          <div className="ls-post-image-area ls-post-image-area--fullscreen">
            <PostContentRenderer post={post} active={active} />
          </div>
        ) : (
          <div className="ls-post-image-area ls-post-image-area--fullscreen">
            {/* Clickable image — opens width-fitted viewer */}
            <div
              className="ls-post-image-clickable"
              onClick={openZoom}
              style={{ cursor: 'pointer' }}
            >
              <RevealImage
                src={imageUrl}
                alt={post.title}
                className="block h-auto w-full object-contain"
                loading="eager"
                onError={() => setImgError(true)}
              />
            </div>
            <div className="absolute inset-0 pointer-events-none bg-gradient-to-t from-black/40 via-transparent to-transparent" />

            {liveBadgeOverlay}

            {totalPosts > 0 && (
              <div className="ls-post-counter-overlay">
                {postIndex + 1}/{totalPosts}
              </div>
            )}

            <button
              type="button"
              className="ls-post-author-overlay ls-post-author-overlay--slide-up"
              onClick={() => setAboutOpen(true)}
              aria-label={`Posted by ${post.author.authorName}`}
            >
              <span className="ls-post-author-overlay-name">{post.author.authorName}</span>
            </button>
          </div>
        )}

        {/* ── Content Area — includes source banner, meta, and post content ── */}
        {isFullScreenVideo && post.video ? null : (
          <div className="ls-post-content-area ls-post-content-area--fullscreen">
            {/* Source Banner (app branding) */}
            <div className="ls-post-source-banner ls-post-source-banner--shimmer">
              <div className="ls-post-source-logo">
                <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4" xmlns="http://www.w3.org/2000/svg">
                  <path d="M12 3L4 7v6c0 4.5 3.2 8.5 8 10 4.8-1.5 8-5.5 8-10V7l-8-4z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
                  <path d="M9 12.5l2 2 4-4.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
              <span className="ls-post-source-label">ManaCampus</span>
              <span className="ls-post-source-sep">·</span>
              <span className="ls-post-source-name">Sourced from {post.source}</span>
            </div>

            {/* Location + Date/Time row */}
            <div className="ls-post-datetime-row">
              <div className="ls-post-datetime-location">
                <MapPin className="h-3 w-3 shrink-0" />
                <span>{post.location}</span>
              </div>
              <span className="ls-post-datetime-text">{post.publishedDate} · {post.publishedTime}</span>
            </div>

            {/* Actual post content */}
            <PostContentRenderer post={post} active={active} onViewDetails={post.job ? () => setDetailsOpen(true) : undefined} />

            {/* CTA button — inside content area so it scrolls with content */}
            {post.actionLabel && (
              <div className="ls-post-cta-bar ls-post-cta-bar--inline">
                <a
                  href={post.actionHref}
                  className="ls-post-cta-bar-btn"
                  onClick={(e) => {
                    if (isExternalLink(post.actionHref)) {
                      e.preventDefault();
                      confirmExternalLink(post.actionHref).then((ok) => {
                        if (ok) window.open(post.actionHref, '_blank');
                      });
                    }
                  }}
                >
                  {post.actionLabel}
                  <ArrowRight className="h-4 w-4" />
                </a>
              </div>
            )}
          </div>
        )}

        {/* ── Bottom action bar ── */}
        {isFullScreenVideo && post.video ? null : bottomActionBar}

        {/* Image zoom viewer */}
        {zoomViewer}

        {/* Comment bottom sheet */}
        <CommentSheet
          open={commentsOpen}
          onOpenChange={setCommentsOpen}
          feedId={post.feedId}
        />

        {/* Three-dot menu bottom sheet */}
        <Sheet open={menuOpen} onOpenChange={setMenuOpen}>
          <SheetContent side="bottom" className="ls-menu-sheet">
            <SheetHeader>
              <SheetTitle className="text-center text-sm font-semibold">Post Options</SheetTitle>
            </SheetHeader>
            <div className="ls-menu-sheet-items">
              <button type="button" onClick={handleMenuAbout} className="ls-menu-sheet-item">
                <Info className="h-5 w-5 text-primary" />
                <span className="ls-menu-sheet-item-text">
                  <span className="ls-menu-sheet-item-label">About This Post</span>
                  <span className="ls-menu-sheet-item-desc">View author and post details</span>
                </span>
              </button>
              <button type="button" onClick={handleMenuReport} className="ls-menu-sheet-item">
                <AlertCircle className="h-5 w-5 text-destructive" />
                <span className="ls-menu-sheet-item-text">
                  <span className="ls-menu-sheet-item-label ls-menu-sheet-item-label--danger">Report</span>
                  <span className="ls-menu-sheet-item-desc">Report this post for review</span>
                </span>
              </button>
              <button type="button" onClick={handleMenuCopyId} className="ls-menu-sheet-item">
                {copied ? <Check className="h-5 w-5 text-success" /> : <Copy className="h-5 w-5 text-muted-foreground" />}
                <span className="ls-menu-sheet-item-text">
                  <span className="ls-menu-sheet-item-label">{copied ? 'Copied!' : 'Copy Post ID'}</span>
                  <span className="ls-menu-sheet-item-desc font-mono text-2xs">{post.feedId}</span>
                </span>
              </button>
            </div>
          </SheetContent>
        </Sheet>

        <AboutPostDialog
          post={post}
          open={aboutOpen}
          onOpenChange={setAboutOpen}
          TypeIcon={TypeIcon}
          copied={copied}
          copyPostId={copyPostId}
        />
        {reactionOverlay}
        {jobDetailsSheet}
      </div>
  );
}

// Extracted About dialog component to avoid duplication
interface AboutPostDialogProps {
  post: FeedPost;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  TypeIcon: LucideIcon;
  copied: boolean;
  copyPostId: () => void;
}

function AboutPostDialog({ post, open, onOpenChange, TypeIcon, copied, copyPostId }: AboutPostDialogProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-sm">
        <DialogHeader>
          <DialogTitle>About This Post</DialogTitle>
          <DialogDescription>
            Details about the author and this post.
          </DialogDescription>
        </DialogHeader>
        <div className="space-y-4">
          <div className="flex items-center gap-3">
            <Avatar className="h-12 w-12">
              {post.author.authorAvatar && (
                <AvatarImage src={post.author.authorAvatar} alt={post.author.authorName} />
              )}
              <AvatarFallback className="bg-primary/10 text-sm font-semibold text-primary">
                {getInitials(post.author.authorName)}
              </AvatarFallback>
            </Avatar>
            <div>
              <div className="flex items-center gap-1">
                <span className="text-sm font-semibold text-foreground">
                  {post.author.authorName}
                </span>
                <VerifiedTick status={post.author.authorVerification} size="sm" />
              </div>
              <span className="text-2xs text-muted-foreground">
                {post.author.accountType}
              </span>
            </div>
          </div>

          <div className="space-y-1.5 text-xs">
            <div className="flex items-center gap-2">
              <TypeIcon className="h-3.5 w-3.5 text-muted-foreground" />
              <span className="text-muted-foreground">Category:</span>
              <span className="font-medium text-foreground">{post.categoryLabel}</span>
            </div>
            <div className="flex items-center gap-2">
              <MapPin className="h-3.5 w-3.5 text-muted-foreground" />
              <span className="text-muted-foreground">Location:</span>
              <span className="font-medium text-foreground">{post.location}</span>
            </div>
            <div className="flex items-center gap-2">
              <FileText className="h-3.5 w-3.5 text-muted-foreground" />
              <span className="text-muted-foreground">Source:</span>
              <span className="font-medium text-foreground">{post.source}</span>
            </div>
          </div>

          <div className="flex items-center justify-between rounded-lg border border-border bg-muted/30 p-3">
            <div>
              <span className="text-2xs text-muted-foreground">Post ID</span>
              <p className="select-all font-mono text-xs text-foreground">{post.feedId}</p>
            </div>
            <button
              type="button"
              onClick={copyPostId}
              className="flex h-8 w-8 items-center justify-center rounded-lg bg-muted text-muted-foreground transition hover:bg-muted/70 hover:text-foreground"
              aria-label="Copy Post ID"
            >
              {copied ? <Check className="h-4 w-4 text-success" /> : <Copy className="h-4 w-4" />}
            </button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}

export const FullScreenFeedPost = memo(FullScreenFeedPostInner);
