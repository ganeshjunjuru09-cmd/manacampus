'use client';

import { useRef, useEffect, useState, useCallback } from 'react';
import { Play, Pause, Volume2, VolumeX } from 'lucide-react';
import { cn } from '@/lib/utils';
import { hapticLight } from '@/lib/haptics';
import { type VideoData } from '@/lib/feeds-data';

interface VideoPostProps {
  video: VideoData;
  active: boolean;
}

export function VideoPost({ video, active }: VideoPostProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(true);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;

    if (active) {
      v.play().then(() => setPlaying(true)).catch(() => {
        // Autoplay might be blocked, that's fine
      });
    } else {
      v.pause();
      setPlaying(false);
    }
  }, [active]);

  const handlePlayPause = useCallback(() => {
    const v = videoRef.current;
    if (!v) return;
    hapticLight();
    if (v.paused) {
      v.play();
      setPlaying(true);
    } else {
      v.pause();
      setPlaying(false);
    }
  }, []);

  const handleMuteToggle = useCallback(() => {
    const v = videoRef.current;
    if (!v) return;
    hapticLight();
    v.muted = !v.muted;
    setMuted(v.muted);
  }, []);

  const handleTimeUpdate = useCallback(() => {
    const v = videoRef.current;
    if (!v || !v.duration) return;
    setProgress((v.currentTime / v.duration) * 100);
  }, []);

  return (
    <div className="ls-video-container" data-interactive="true">
      <video
        ref={videoRef}
        src={video.src}
        poster={video.poster}
        className="ls-video-element"
        loop
        muted={muted}
        playsInline
        onTimeUpdate={handleTimeUpdate}
        onClick={handlePlayPause}
        preload="metadata"
      />

      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent pointer-events-none" />

      {/* Controls */}
      <div className="ls-video-controls">
        <button
          type="button"
          onClick={handlePlayPause}
          className="ls-video-control-btn"
          aria-label={playing ? 'Pause' : 'Play'}
        >
          {playing ? <Pause className="h-5 w-5" /> : <Play className="h-5 w-5" />}
        </button>
        <button
          type="button"
          onClick={handleMuteToggle}
          className="ls-video-control-btn"
          aria-label={muted ? 'Unmute' : 'Mute'}
        >
          {muted ? <VolumeX className="h-5 w-5" /> : <Volume2 className="h-5 w-5" />}
        </button>
      </div>

      {/* Progress bar */}
      <div className="ls-video-progress-bar">
        <div
          className="ls-video-progress-fill"
          style={{ width: `${progress}%` }}
        />
      </div>
    </div>
  );
}
