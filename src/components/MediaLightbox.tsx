import { useEffect, useRef, type TouchEvent } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import type { GalleryAsset } from '../types';

interface MediaLightboxProps {
  items: GalleryAsset[];
  activeIndex: number | null;
  onClose: () => void;
  onChangeIndex: (index: number) => void;
}

export function MediaLightbox({
  items,
  activeIndex,
  onClose,
  onChangeIndex,
}: MediaLightboxProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const touchStartX = useRef<number | null>(null);

  const isOpen = activeIndex !== null && activeIndex >= 0 && activeIndex < items.length;
  const currentItem = isOpen ? items[activeIndex] : null;
  const hasMultiple = items.length > 1;

  const stopActiveVideo = () => {
    if (videoRef.current) {
      videoRef.current.pause();
      videoRef.current.currentTime = 0;
    }
  };

  const goPrev = () => {
    if (!isOpen || !hasMultiple) return;
    stopActiveVideo();
    onChangeIndex((activeIndex - 1 + items.length) % items.length);
  };

  const goNext = () => {
    if (!isOpen || !hasMultiple) return;
    stopActiveVideo();
    onChangeIndex((activeIndex + 1) % items.length);
  };

  const handleClose = () => {
    stopActiveVideo();
    onClose();
  };

  useEffect(() => {
    if (!isOpen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        stopActiveVideo();
        onClose();
      } else if (e.key === 'ArrowLeft' && items.length > 1) {
        stopActiveVideo();
        onChangeIndex((activeIndex - 1 + items.length) % items.length);
      } else if (e.key === 'ArrowRight' && items.length > 1) {
        stopActiveVideo();
        onChangeIndex((activeIndex + 1) % items.length);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, activeIndex, items.length, onClose, onChangeIndex]);

  useEffect(() => {
    return () => {
      stopActiveVideo();
    };
  }, [activeIndex]);

  if (!isOpen || !currentItem) return null;

  const counterText = `${String(activeIndex + 1).padStart(2, '0')} / ${String(items.length).padStart(2, '0')}`;

  const handleTouchStart = (e: TouchEvent<HTMLDivElement>) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: TouchEvent<HTMLDivElement>) => {
    if (touchStartX.current === null || !hasMultiple) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
    const delta = endX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(delta) > 50) {
      if (delta > 0) {
        goPrev();
      } else {
        goNext();
      }
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-black/95 backdrop-blur-md flex flex-col justify-between select-none"
      role="dialog"
      aria-modal="true"
      aria-label="Fullscreen media viewer"
      onClick={(e) => {
        if (e.target === e.currentTarget) handleClose();
      }}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      {/* Top Bar */}
      <div className="flex items-center justify-between px-4 sm:px-8 py-4 text-white/90">
        <div className="inline-flex items-center gap-3">
          <span className="px-3 py-1 rounded-full bg-white/10 border border-white/15 text-xs font-mono tracking-wider">
            {counterText}
          </span>
          <span className="text-xs uppercase tracking-[0.14em] text-white/60 hidden sm:inline">
            {currentItem.type === 'video' ? 'Video' : 'Image'}
          </span>
        </div>

        <button
          type="button"
          onClick={handleClose}
          aria-label="Close media viewer"
          className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 border border-white/15 flex items-center justify-center text-white transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Centered Media Stage */}
      <div
        className="relative flex-1 flex items-center justify-center px-3 sm:px-16 pb-6 min-h-0"
        onClick={(e) => {
          if (e.target === e.currentTarget) handleClose();
        }}
      >
        {hasMultiple && (
          <button
            type="button"
            onClick={goPrev}
            aria-label="Previous media"
            className="hidden sm:flex absolute left-4 lg:left-8 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white/10 hover:bg-[#C9F36B] hover:text-[#111318] border border-white/15 items-center justify-center text-white transition-colors cursor-pointer z-10"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
        )}

        {currentItem.type === 'video' ? (
          <video
            ref={videoRef}
            key={currentItem.url}
            src={currentItem.url}
            poster={currentItem.thumbnailUrl}
            controls
            playsInline
            preload="metadata"
            className="max-h-[80vh] max-w-[92vw] w-auto h-auto rounded-xl bg-black shadow-2xl"
          />
        ) : (
          <img
            src={currentItem.url}
            alt={currentItem.alt}
            className="max-h-[80vh] max-w-[92vw] w-auto h-auto object-contain rounded-lg shadow-2xl"
          />
        )}

        {hasMultiple && (
          <button
            type="button"
            onClick={goNext}
            aria-label="Next media"
            className="hidden sm:flex absolute right-4 lg:right-8 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white/10 hover:bg-[#C9F36B] hover:text-[#111318] border border-white/15 items-center justify-center text-white transition-colors cursor-pointer z-10"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        )}
      </div>

      {/* Mobile Bottom Controls */}
      {hasMultiple && (
        <div className="flex sm:hidden items-center justify-center gap-6 pb-5">
          <button
            type="button"
            onClick={goPrev}
            aria-label="Previous media"
            className="w-11 h-11 rounded-full bg-white/10 border border-white/15 flex items-center justify-center text-white active:bg-[#C9F36B] active:text-[#111318]"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <span className="text-xs font-mono text-white/70">{counterText}</span>
          <button
            type="button"
            onClick={goNext}
            aria-label="Next media"
            className="w-11 h-11 rounded-full bg-white/10 border border-white/15 flex items-center justify-center text-white active:bg-[#C9F36B] active:text-[#111318]"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      )}
    </div>
  );
}
