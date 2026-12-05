'use client';

import { useState, useCallback, useRef, useEffect } from 'react';
import { lockScroll, unlockScroll } from '@/lib/scroll-lock';
import {
  Send,
  MessageCircle,
  CornerDownRight,
  Heart,
  X,
} from 'lucide-react';
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from '@/components/ui/sheet';
import { cn } from '@/lib/utils';
import { hapticLight, hapticMedium } from '@/lib/haptics';

interface Comment {
  id: string;
  author: string;
  text: string;
  time: string;
  likes: number;
  liked?: boolean;
  replies?: Comment[];
}

interface CommentSheetProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  feedId: string;
}

const sampleComments: Comment[] = [
  {
    id: 'c1',
    author: 'Ravi Kumar',
    text: 'This is very helpful, thank you for sharing!',
    time: '2h ago',
    likes: 3,
  },
  {
    id: 'c2',
    author: 'Sailaja P.',
    text: 'Can someone confirm if the deadline has been extended?',
    time: '5h ago',
    likes: 1,
    replies: [
      {
        id: 'c2r1',
        author: 'ManaCampus Team',
        text: 'Yes, the deadline is now October 31 as confirmed by the department.',
        time: '4h ago',
        likes: 2,
      },
    ],
  },
];

export function CommentSheet({ open, onOpenChange, feedId: _feedId }: CommentSheetProps) {
  const [comments, setComments] = useState<Comment[]>(sampleComments);
  const [input, setInput] = useState('');
  const [replyTo, setReplyTo] = useState<string | null>(null);
  const [replyInput, setReplyInput] = useState('');
  const listRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (open && listRef.current) {
      requestAnimationFrame(() => {
        if (listRef.current) {
          listRef.current.scrollTop = listRef.current.scrollHeight;
        }
      });
    }
  }, [open, comments]);

  useEffect(() => {
    const key = 'comment-sheet';
    if (open) {
      lockScroll(key);
      return () => unlockScroll(key);
    }
  }, [open]);

  const handleSend = useCallback(() => {
    if (!input.trim()) return;
    hapticMedium();
    const newComment: Comment = {
      id: `c${Date.now()}`,
      author: 'You',
      text: input.trim(),
      time: 'now',
      likes: 0,
    };
    setComments((prev) => [...prev, newComment]);
    setInput('');
  }, [input]);

  const handleReplySend = useCallback(() => {
    if (!replyInput.trim() || !replyTo) return;
    hapticMedium();
    setComments((prev) =>
      prev.map((c) => {
        if (c.id !== replyTo) return c;
        const reply: Comment = {
          id: `r${Date.now()}`,
          author: 'You',
          text: replyInput.trim(),
          time: 'now',
          likes: 0,
        };
        return { ...c, replies: [...(c.replies ?? []), reply] };
      })
    );
    setReplyInput('');
    setReplyTo(null);
  }, [replyInput, replyTo]);

  const handleLikeComment = useCallback((id: string) => {
    hapticLight();
    setComments((prev) =>
      prev.map((c) =>
        c.id === id
          ? { ...c, liked: !c.liked, likes: c.liked ? c.likes - 1 : c.likes + 1 }
          : c
      )
    );
  }, []);

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent
        side="bottom"
        className="ls-comment-sheet p-0 sm:max-w-md sm:mx-auto"
        showDragHandle={false}
        showDefaultClose={false}
        onDismissDrag={() => onOpenChange(false)}
      >
        <div className="ls-comment-sheet-handle-area">
          <div className="ls-comment-sheet-handle" />
          <button
            type="button"
            onClick={() => onOpenChange(false)}
            className="ls-comment-sheet-close"
            aria-label="Close comments"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <SheetHeader className="ls-comment-sheet-header">
          <SheetTitle className="flex items-center gap-2 text-base font-semibold">
            <MessageCircle className="h-4 w-4 text-primary" />
            Comments
            <span className="text-2xs font-normal text-muted-foreground">
              ({comments.length})
            </span>
          </SheetTitle>
        </SheetHeader>

        <div className="ls-comment-sheet-list" ref={listRef}>
          {comments.length === 0 ? (
            <div className="ls-comment-sheet-empty">
              <MessageCircle className="mx-auto h-10 w-10 text-muted-foreground/30" />
              <p className="mt-3 text-sm text-muted-foreground">
                No comments yet. Start the conversation.
              </p>
            </div>
          ) : (
            comments.map((comment) => (
              <div key={comment.id} className="ls-cs-item">
                <div className="ls-cs-avatar">
                  {comment.author.charAt(0).toUpperCase()}
                </div>
                <div className="ls-cs-body">
                  <div className="ls-cs-meta">
                    <span className="ls-cs-author">{comment.author}</span>
                    <span className="ls-cs-time">{comment.time}</span>
                  </div>
                  <p className="ls-cs-text">{comment.text}</p>
                  <div className="ls-cs-actions">
                    <button
                      type="button"
                      onClick={() => handleLikeComment(comment.id)}
                      className={cn(
                        'ls-cs-action-btn',
                        comment.liked && 'ls-cs-action-btn--liked'
                      )}
                    >
                      <Heart
                        className="h-3.5 w-3.5"
                        fill={comment.liked ? 'currentColor' : 'none'}
                      />
                      {comment.likes > 0 && <span>{comment.likes}</span>}
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        hapticLight();
                        setReplyTo(replyTo === comment.id ? null : comment.id);
                        setReplyInput('');
                      }}
                      className="ls-cs-action-btn"
                    >
                      <CornerDownRight className="h-3.5 w-3.5" />
                      Reply
                    </button>
                  </div>

                  {comment.replies && comment.replies.length > 0 && (
                    <div className="ls-cs-replies">
                      {comment.replies.map((reply) => (
                        <div key={reply.id} className="ls-cs-item ls-cs-item--reply">
                          <div className="ls-cs-avatar ls-cs-avatar--sm">
                            {reply.author.charAt(0).toUpperCase()}
                          </div>
                          <div className="ls-cs-body">
                            <div className="ls-cs-meta">
                              <span className="ls-cs-author ls-cs-author--sm">{reply.author}</span>
                              <span className="ls-cs-time">{reply.time}</span>
                            </div>
                            <p className="ls-cs-text ls-cs-text--reply">{reply.text}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}

                  {replyTo === comment.id && (
                    <div className="ls-cs-reply-input">
                      <input
                        type="text"
                        value={replyInput}
                        onChange={(e) => setReplyInput(e.target.value)}
                        placeholder="Write a reply..."
                        className="ls-cs-input"
                        autoFocus
                      />
                      <button
                        type="button"
                        onClick={handleReplySend}
                        disabled={!replyInput.trim()}
                        className="ls-cs-send-btn"
                      >
                        <Send className="h-4 w-4" />
                      </button>
                    </div>
                  )}
                </div>
              </div>
            ))
          )}
        </div>

        <div className="ls-comment-sheet-composer">
          <input
            ref={inputRef}
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Write a comment..."
            className="ls-cs-input ls-cs-input--main"
            onKeyDown={(e) => {
              if (e.key === 'Enter') handleSend();
            }}
          />
          <button
            type="button"
            onClick={handleSend}
            disabled={!input.trim()}
            className="ls-cs-send-btn"
            aria-label="Send comment"
          >
            <Send className="h-4 w-4" />
          </button>
        </div>
      </SheetContent>
    </Sheet>
  );
}
