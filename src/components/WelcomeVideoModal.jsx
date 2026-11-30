import React, { useState, useEffect, useRef } from 'react';
import { X, Volume2, VolumeX, Play, Pause, Sparkles, ArrowRight } from 'lucide-react';
import { useSiteData } from '../context/SiteDataContext';

export default function WelcomeVideoModal({ onClose }) {
  const { siteConfig } = useSiteData();
  const wm = siteConfig?.welcomeModal || {};
  const isEnabled =
    wm.enabled !== false && siteConfig?.sectionVisibility?.showWelcomeVideo !== false;

  const [isOpen, setIsOpen] = useState(true);
  const [animationStep, setAnimationStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(true);
  const videoRef = useRef(null);

  useEffect(() => {
    if (!isEnabled) return;
    const t1 = setTimeout(() => setAnimationStep(1), 350);
    const t2 = setTimeout(() => setAnimationStep(2), 1000);
    const t3 = setTimeout(() => setAnimationStep(3), 1700);
    const t4 = setTimeout(() => {
      setAnimationStep(4);
      if (videoRef.current) {
        videoRef.current.play().catch(() => {});
      }
    }, 2600);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
      clearTimeout(t4);
    };
  }, [isEnabled]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') handleClose();
    };
    if (isOpen && isEnabled) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, isEnabled]);

  const handleClose = () => {
    if (videoRef.current) videoRef.current.pause();
    setIsOpen(false);
    if (onClose) onClose();
  };

  const togglePlay = (e) => {
    e.stopPropagation();
    if (!videoRef.current) return;
    if (isPlaying) {
      videoRef.current.pause();
      setIsPlaying(false);
    } else {
      videoRef.current.play();
      setIsPlaying(true);
    }
  };

  const toggleSound = (e) => {
    e.stopPropagation();
    if (!videoRef.current) return;
    const nextMuted = !isMuted;
    videoRef.current.muted = nextMuted;
    setIsMuted(nextMuted);
  };

  if (!isOpen || !isEnabled) return null;

  return (
    <div
      className="welcome-popup-backdrop"
      onClick={handleClose}
      role="dialog"
      aria-modal="true"
      aria-label="Welcome to Aditi Dental Clinic"
    >
      <div className="welcome-popup-modal" onClick={(e) => e.stopPropagation()}>
        <button
          type="button"
          className="welcome-popup-close-btn"
          onClick={handleClose}
          aria-label="Close welcome popup"
        >
          <X size={20} />
        </button>

        <div className="welcome-popup-header">
          <div className="welcome-text-sequence">
            <span className={`welcome-word welcome-word-hello ${animationStep >= 1 ? 'visible' : ''}`}>
              {wm.greetingLine1 || 'Hello'},
            </span>

            <span
              className={`welcome-word welcome-word-welcometo ${animationStep >= 2 ? 'visible' : ''}`}
            >
              {wm.greetingLine2 || 'Welcome to'}
            </span>

            <span
              className={`welcome-word welcome-word-clinic ${animationStep >= 3 ? 'visible' : ''}`}
            >
              <Sparkles size={20} className="welcome-sparkle-icon" />
              {wm.clinicTitle || 'Aditi Dental Clinic'}
            </span>
          </div>

          <p className={`welcome-tagline ${animationStep >= 3 ? 'visible' : ''}`}>
            Precision Smile Rehabilitation & Aesthetic Dentistry in Lucknow
          </p>
        </div>

        <div className={`welcome-video-container ${animationStep >= 4 ? 'revealed' : ''}`}>
          <div className="welcome-video-wrapper">
            <video
              ref={videoRef}
              src={wm.videoUrl || '/assets/reels/Video-28285.mp4'}
              poster={wm.posterUrl || undefined}
              className="welcome-video-element"
              playsInline
              autoPlay
              muted={isMuted}
              loop
              onPlay={() => setIsPlaying(true)}
              onPause={() => setIsPlaying(false)}
            />

            <div className="welcome-video-overlay-controls">
              <button
                type="button"
                className="welcome-video-ctrl-btn"
                onClick={togglePlay}
                title={isPlaying ? 'Pause Video' : 'Play Video'}
              >
                {isPlaying ? <Pause size={18} /> : <Play size={18} />}
              </button>

              <button
                type="button"
                className={`welcome-video-ctrl-btn sound-btn ${isMuted ? 'muted-pulse' : ''}`}
                onClick={toggleSound}
                title={isMuted ? 'Unmute Sound' : 'Mute Sound'}
              >
                {isMuted ? (
                  <>
                    <VolumeX size={18} />
                    <span className="sound-text">Unmute</span>
                  </>
                ) : (
                  <>
                    <Volume2 size={18} />
                    <span className="sound-text">Sound On</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>

        <div className="welcome-popup-footer">
          <button type="button" className="welcome-enter-site-btn" onClick={handleClose}>
            <span>{wm.ctaText || 'Enter Website'}</span>
            <ArrowRight size={16} />
          </button>
        </div>
      </div>
    </div>
  );
}
