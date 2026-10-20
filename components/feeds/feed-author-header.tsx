import { cn } from '@/lib/utils';
import type { FeedPost } from '@/lib/feeds-data';
import { getFeedTypeIcon } from '@/lib/feeds-data';
import { VerifiedTick } from '@/components/feeds/verified-tick';

interface FeedAuthorHeaderProps {
  post: FeedPost;
  className?: string;
  variant?: 'default' | 'compact' | 'on-image';
}

function getInitials(name: string): string {
  return name
    .split(' ')
    .map((w) => w[0])
    .slice(0, 2)
    .join('')
    .toUpperCase();
}

export function FeedAuthorHeader({
  post,
  className,
  variant = 'default',
}: FeedAuthorHeaderProps) {
  const { author } = post;
  const Icon = getFeedTypeIcon(post.type);

  if (variant === 'on-image') {
    return (
      <div className={cn('flex items-center gap-2', className)}>
        <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-white/20 backdrop-blur-sm">
          {author.authorAvatar ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={author.authorAvatar}
              alt={author.authorName}
              className="h-full w-full rounded-full object-cover"
            />
          ) : (
            <span className="text-2xs font-bold text-white">
              {getInitials(author.authorName)}
            </span>
          )}
        </span>
        <div className="min-w-0 flex-1">
          <span className="flex items-center gap-1 text-xs font-medium text-white">
            <span className="truncate">{author.authorName}</span>
            <VerifiedTick status={author.authorVerification} size="sm" />
          </span>
        </div>
      </div>
    );
  }

  const avatarSize = variant === 'compact' ? 'h-7 w-7' : 'h-8 w-8';

  return (
    <div className={cn('flex items-center gap-2', className)}>
      <span
        className={cn(
          'flex shrink-0 items-center justify-center overflow-hidden rounded-full',
          avatarSize,
          !author.authorAvatar && 'bg-primary/10'
        )}
      >
        {author.authorAvatar ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={author.authorAvatar}
            alt={author.authorName}
            className="h-full w-full rounded-full object-cover"
          />
        ) : (
          <span className="flex items-center gap-0.5">
            <span className="text-2xs font-bold text-primary">
              {getInitials(author.authorName)}
            </span>
          </span>
        )}
      </span>

      <div className="min-w-0 flex-1">
        <div className="flex items-center gap-1">
          <span
            className={cn(
              'truncate font-medium text-foreground',
              variant === 'compact' ? 'text-xs' : 'text-xs sm:text-sm'
            )}
          >
            {author.authorName}
          </span>
          <VerifiedTick status={author.authorVerification} size="sm" />
        </div>
      </div>

      <span
        className={cn(
          'flex shrink-0 items-center justify-center rounded bg-primary/10 text-primary',
          variant === 'compact' ? 'h-6 w-6' : 'h-7 w-7'
        )}
      >
        <Icon className={variant === 'compact' ? 'h-3 w-3' : 'h-3.5 w-3.5'} />
      </span>
    </div>
  );
}
