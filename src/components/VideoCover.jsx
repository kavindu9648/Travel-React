import React, { useState, useRef, useEffect } from "react";

export default function VideoCover({ videoId, poster, className = "" }) {
  const [playing, setPlaying] = useState(true);
  const iframeRef = useRef(null);

  const origin = typeof window !== "undefined" ? window.location.origin : "";

  const iframeSrc = `https://www.youtube.com/embed/${videoId}?autoplay=1&mute=1&controls=0&rel=0&modestbranding=1&loop=1&playlist=${videoId}&playsinline=1&enablejsapi=1&origin=${encodeURIComponent(
    origin
  )}`;

  useEffect(() => {
    if (!playing) return;
    const iframe = iframeRef.current;
    if (!iframe) return;

    function tryPlay() {
      try {
        iframe.contentWindow.postMessage(
          '{"event":"command","func":"playVideo","args":""}',
          "*"
        );
      } catch (e) {}
    }

    tryPlay();
    const t = setTimeout(tryPlay, 500);
    return () => clearTimeout(t);
  }, [playing]);
  return (
    <div className={`relative w-full h-screen overflow-hidden ${className}`}>
      {!playing && (
        <>
          {poster && (
            <img
              src={poster}
              alt="Video Poster"
              className="absolute inset-0 w-full h-full object-cover z-0"
            />
          )}
        </>
      )}

      {playing && (
        <iframe
          ref={iframeRef}
          src={iframeSrc}
          frameBorder="0"
          allow="autoplay; encrypted-media"
          allowFullScreen
          title="Video Player"
          className="absolute top-1/2 left-1/2 w-[300%] h-[300%] -translate-x-1/2 -translate-y-1/2 pointer-events-none"
        ></iframe>
      )}
    </div>
  );
}
