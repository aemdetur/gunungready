import React, { useEffect, useRef } from 'react';
import { useData } from '../GUIDE/DataContext';
import { extractYouTubeVideoId, getUploadedAudioBlob, getUploadedAudioBlobById } from '../utils/audioStorageHelper';

declare global {
  interface Window {
    onYouTubeIframeAPIReady?: () => void;
    YT?: {
      Player: new (
        elementId: string | HTMLElement,
        options: {
          videoId?: string;
          playerVars?: Record<string, any>;
          events?: {
            onReady?: (event: any) => void;
            onStateChange?: (event: any) => void;
            onError?: (event: any) => void;
          };
        }
      ) => any;
      PlayerState?: {
        ENDED: number;
        PLAYING: number;
        PAUSED: number;
        BUFFERING: number;
        CUED: number;
      };
    };
  }
}

/**
 * Invisible Background Music Player for GunungReady.
 * Dynamically reacts to backsoundConfig managed in the GUIDE admin portal.
 *
 * Supported sources:
 * 1. Uploaded Audio (from local device stored in IndexedDB)
 * 2. YouTube Music Link (Official stream with gesture unlock)
 * 3. Direct Audio URL / File Path (.mp3)
 *
 * Constraints:
 * - 100% invisible, 0 controls or floating tools displayed on the public screen.
 * - Auto-recovering gesture unlock for strict browser autoplay policies.
 */
export const InvisibleBacksound: React.FC = () => {
  const { backsoundConfig } = useData();
  const playerRef = useRef<any>(null);
  const localAudioRef = useRef<HTMLAudioElement | null>(null);
  const isPlayingRef = useRef<boolean>(false);
  const currentBlobUrlRef = useRef<string | null>(null);

  useEffect(() => {
    let isMounted = true;

    // Clean up previous instances
    const cleanupActiveAudio = () => {
      if (playerRef.current && typeof playerRef.current.destroy === 'function') {
        try {
          playerRef.current.destroy();
        } catch (_) {}
        playerRef.current = null;
      }
      if (localAudioRef.current) {
        localAudioRef.current.pause();
        localAudioRef.current.src = '';
        localAudioRef.current = null;
      }
      if (currentBlobUrlRef.current) {
        URL.revokeObjectURL(currentBlobUrlRef.current);
        currentBlobUrlRef.current = null;
      }
      isPlayingRef.current = false;
    };

    cleanupActiveAudio();

    // If backsound is disabled by admin, stop here
    if (!backsoundConfig.isEnabled) {
      return () => {
        isMounted = false;
        cleanupActiveAudio();
      };
    }

    const targetVolume = Math.max(0, Math.min(1, backsoundConfig.volume ?? 0.5));

    // Helper: start HTML5 audio element
    const playHtml5Audio = (srcUrl: string) => {
      if (!isMounted) return;
      try {
        const audio = new Audio(srcUrl);
        audio.loop = true;
        audio.volume = targetVolume;
        localAudioRef.current = audio;

        audio.play().then(() => {
          if (isMounted) isPlayingRef.current = true;
        }).catch(() => {
          // Will be unlocked on user gesture
        });
      } catch (_) {}
    };

    // MODE 1: Uploaded Audio from IndexedDB
    if (backsoundConfig.sourceType === 'uploaded_audio') {
      getUploadedAudioBlobById(backsoundConfig.activeTrackId).then((stored) => {
        if (!isMounted) return;
        if (stored && stored.blob) {
          const blobUrl = URL.createObjectURL(stored.blob);
          currentBlobUrlRef.current = blobUrl;
          playHtml5Audio(blobUrl);
        } else if (backsoundConfig.audioUrl) {
          playHtml5Audio(backsoundConfig.audioUrl);
        }
      }).catch(() => {
        if (isMounted && backsoundConfig.audioUrl) {
          playHtml5Audio(backsoundConfig.audioUrl);
        }
      });
    }

    // MODE 2: Direct Audio URL
    else if (backsoundConfig.sourceType === 'audio_url') {
      const url = backsoundConfig.audioUrl || '/audio/everything-works-out-in-the-end.mp3';
      playHtml5Audio(url);
    }

    // MODE 3: YouTube Stream
    else {
      const ytId = extractYouTubeVideoId(backsoundConfig.youtubeUrl) || 'm9OoDla4UmU';

      // Fallback local audio setup
      const fallbackUrl = backsoundConfig.audioUrl || '/audio/everything-works-out-in-the-end.mp3';
      const fallbackAudio = new Audio(fallbackUrl);
      fallbackAudio.loop = true;
      fallbackAudio.volume = targetVolume;
      localAudioRef.current = fallbackAudio;

      const startFallback = () => {
        if (!isMounted || isPlayingRef.current) return;
        fallbackAudio.play().then(() => {
          if (isMounted) isPlayingRef.current = true;
        }).catch(() => {});
      };

      const stopFallback = () => {
        if (localAudioRef.current && localAudioRef.current === fallbackAudio) {
          localAudioRef.current.pause();
          localAudioRef.current.currentTime = 0;
        }
      };

      const initYTPlayer = () => {
        if (!isMounted || !window.YT || !window.YT.Player) return;

        try {
          const player = new window.YT.Player('youtube-invisible-container', {
            videoId: ytId,
            playerVars: {
              autoplay: 1,
              loop: 1,
              playlist: ytId,
              controls: 0,
              disablekb: 1,
              fs: 0,
              modestbranding: 1,
              playsinline: 1,
              rel: 0,
              origin: window.location.origin
            },
            events: {
              onReady: (event: any) => {
                if (!isMounted) return;
                playerRef.current = event.target;
                try {
                  event.target.setVolume(Math.round(targetVolume * 100));
                  event.target.playVideo();
                } catch (_) {}
              },
              onStateChange: (event: any) => {
                if (!isMounted) return;
                if (event.data === 1) { // PLAYING
                  isPlayingRef.current = true;
                  stopFallback();
                } else if (event.data === 0) { // ENDED
                  event.target.playVideo();
                }
              },
              onError: () => {
                startFallback();
              }
            }
          });
          playerRef.current = player;
        } catch (_) {
          startFallback();
        }
      };

      if (!window.YT) {
        const existingScript = document.getElementById('youtube-iframe-api');
        if (!existingScript) {
          const tag = document.createElement('script');
          tag.id = 'youtube-iframe-api';
          tag.src = 'https://www.youtube.com/iframe_api';
          const firstScript = document.getElementsByTagName('script')[0];
          firstScript?.parentNode?.insertBefore(tag, firstScript);
        }

        const prevCb = window.onYouTubeIframeAPIReady;
        window.onYouTubeIframeAPIReady = () => {
          if (prevCb) prevCb();
          if (isMounted) initYTPlayer();
        };
      } else {
        initYTPlayer();
      }

      // 3.5s timeout fallback
      const timer = setTimeout(() => {
        if (!isPlayingRef.current) {
          startFallback();
        }
      }, 3500);

      var cleanupTimer = () => clearTimeout(timer);
    }

    // User gesture unlock for autoplay restrictions
    const handleGesture = () => {
      if (playerRef.current && typeof playerRef.current.playVideo === 'function') {
        try {
          playerRef.current.playVideo();
        } catch (_) {}
      }
      if (localAudioRef.current && !isPlayingRef.current) {
        localAudioRef.current.play().then(() => {
          isPlayingRef.current = true;
        }).catch(() => {});
      }
    };

    window.addEventListener('pointerdown', handleGesture, { passive: true });
    window.addEventListener('touchstart', handleGesture, { passive: true });
    window.addEventListener('click', handleGesture, { passive: true });
    window.addEventListener('keydown', handleGesture, { passive: true });
    window.addEventListener('scroll', handleGesture, { passive: true });

    return () => {
      isMounted = false;
      if (typeof cleanupTimer === 'function') cleanupTimer();
      window.removeEventListener('pointerdown', handleGesture);
      window.removeEventListener('touchstart', handleGesture);
      window.removeEventListener('click', handleGesture);
      window.removeEventListener('keydown', handleGesture);
      window.removeEventListener('scroll', handleGesture);
      cleanupActiveAudio();
    };
  }, [backsoundConfig]);

  // Hidden off-screen DOM element (zero screen UI)
  return (
    <div
      style={{
        position: 'fixed',
        left: '-9999px',
        top: '-9999px',
        width: '1px',
        height: '1px',
        opacity: 0,
        pointerEvents: 'none',
        zIndex: -9999,
        overflow: 'hidden'
      }}
      aria-hidden="true"
      tabIndex={-1}
    >
      <div id="youtube-invisible-container" />
    </div>
  );
};
