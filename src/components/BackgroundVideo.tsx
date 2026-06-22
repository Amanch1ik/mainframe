import { useEffect, useRef } from 'react';

const VIDEO_SRC =
  'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260530_042513_df96a13b-6155-4f6e-8b93-c9dee66fba08.mp4';

const SENSITIVITY = 0.8;

/**
 * Full-screen background video scrubbed by horizontal mouse movement.
 * The video does not autoplay; moving the mouse seeks it forward/backward,
 * which makes the on-screen agent (A.R.I.A) feel interactive and responsive.
 */
export default function BackgroundVideo() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const prevX = useRef<number | null>(null);
  const targetTime = useRef(0);
  const isSeeking = useRef(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const seekTo = (time: number) => {
      isSeeking.current = true;
      video.currentTime = time;
    };

    const handleMouseMove = (event: MouseEvent) => {
      const duration = video.duration;
      if (!duration || Number.isNaN(duration)) return;

      if (prevX.current === null) {
        prevX.current = event.clientX;
        return;
      }

      const delta = event.clientX - prevX.current;
      prevX.current = event.clientX;

      const offset = (delta / window.innerWidth) * SENSITIVITY * duration;
      let next = video.currentTime + offset;
      next = Math.max(0, Math.min(duration, next));
      targetTime.current = next;

      // Only kick off a seek if one isn't already in flight (anti seek-flooding).
      if (!isSeeking.current) {
        seekTo(targetTime.current);
      }
    };

    const handleSeeked = () => {
      // If the target moved while we were seeking, chase it; otherwise idle.
      if (Math.abs(video.currentTime - targetTime.current) > 0.01) {
        seekTo(targetTime.current);
      } else {
        isSeeking.current = false;
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    video.addEventListener('seeked', handleSeeked);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      video.removeEventListener('seeked', handleSeeked);
    };
  }, []);

  return (
    <video
      ref={videoRef}
      src={VIDEO_SRC}
      muted
      playsInline
      preload="auto"
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 0,
        width: '100%',
        height: '100%',
        objectFit: 'cover',
        objectPosition: '70% center',
      }}
    />
  );
}
