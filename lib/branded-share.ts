'use client';

import { type FeedPost } from '@/lib/feeds-data';

const BRAND_TEXT = 'ManaCampus';
const BRAND_URL_TEXT = 'manacampus.org';

/**
 * Generates a branded share image by compositing the post image
 * with a small ManaCampus branding strip at the bottom.
 * Returns a data URL (PNG).
 */
export async function generateBrandedShareImage(
  imageUrl: string,
  postTitle: string
): Promise<string | null> {
  try {
    const img = await loadImage(imageUrl);
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    if (!ctx) return null;

    const maxW = 1080;
    const maxH = 1080;
    let w = img.width;
    let h = img.height;

    if (w > maxW) {
      h = (h * maxW) / w;
      w = maxW;
    }
    if (h > maxH) {
      w = (w * maxH) / h;
      h = maxH;
    }

    const stripHeight = 48;
    canvas.width = w;
    canvas.height = h + stripHeight;

    ctx.drawImage(img, 0, 0, w, h);

    // Branding strip
    ctx.fillStyle = '#0F172A';
    ctx.fillRect(0, h, w, stripHeight);

    ctx.fillStyle = '#F5B800';
    ctx.font = 'bold 16px Inter, Arial, sans-serif';
    ctx.textBaseline = 'middle';
    ctx.fillText(BRAND_TEXT, 16, h + stripHeight / 2);

    ctx.fillStyle = '#94A3B8';
    ctx.font = '12px Inter, Arial, sans-serif';
    ctx.textAlign = 'right';
    ctx.fillText(BRAND_URL_TEXT, w - 16, h + stripHeight / 2);

    const shortTitle = postTitle.length > 80 ? postTitle.slice(0, 77) + '...' : postTitle;
    ctx.fillStyle = '#FFFFFF';
    ctx.font = '12px Inter, Arial, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(shortTitle, w / 2, h + stripHeight / 2);

    return canvas.toDataURL('image/png');
  } catch {
    return null;
  }
}

function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => resolve(img);
    img.onerror = reject;
    img.src = src;
  });
}

/**
 * Shares a feed post with a branded image when available.
 * Falls back to text + URL sharing if image generation fails or no image.
 */
export async function sharePostWithBranding(post: FeedPost): Promise<void> {
  const url = `${typeof window !== 'undefined' ? window.location.origin : ''}/feeds/${post.feedId}`;
  const title = post.title;
  const summary = post.description.length > 120
    ? post.description.slice(0, 117) + '...'
    : post.description;
  const text = `ManaCampus Update\n\n${title}\n\n${summary}\n\n${url}`;

  const imageSrc = post.image ?? post.thumbnail;

  if (imageSrc && navigator.share && navigator.canShare) {
    const branded = await generateBrandedShareImage(imageSrc, title);
    if (branded) {
      try {
        const response = await fetch(branded);
        const blob = await response.blob();
        const file = new File([blob], 'manacampus-share.png', { type: 'image/png' });
        if (navigator.canShare({ files: [file] })) {
          await navigator.share({
            title: `ManaCampus — ${title}`,
            text: summary,
            files: [file],
            url,
          });
          return;
        }
      } catch {
        // fall through to text-only
      }
    }
  }

  if (navigator.share) {
    try {
      await navigator.share({ title, text, url });
    } catch {
      // cancelled
    }
  }
}
