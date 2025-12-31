import React, { useEffect, useRef } from "react";

export default function RouteTransitionLoader({ videoSrc, visible, onFinish }) {
  const videoRef = useRef(null);

  useEffect(() => {
    const videoElement = videoRef.current;
    if (!videoElement) return;

    const handleLoaded = () => {
      if (visible) {
        videoElement.currentTime = 0;
        const playPromise = videoElement.play();
        if (playPromise?.catch) playPromise.catch(() => {});
      }
    };

    const handleEnded = () => {
      if (typeof onFinish === "function") {
        onFinish();
      }
    };

    videoElement.addEventListener("loadedmetadata", handleLoaded);
    videoElement.addEventListener("ended", handleEnded);

    handleLoaded();

    return () => {
      videoElement.removeEventListener("loadedmetadata", handleLoaded);
      videoElement.removeEventListener("ended", handleEnded);
    };
  }, [visible, onFinish]);

  useEffect(() => {
    if (!visible && videoRef.current) {
      videoRef.current.pause();
    }
  }, [visible]);

  return (
    <div
      className={`fixed inset-0 z-50 flex items-center justify-center bg-[#080814] transition-opacity duration-500 ${
        visible ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"
      }`}
      aria-hidden={!visible}
    >
      <video
        ref={videoRef}
        className="h-48 w-48 sm:h-56 sm:w-56 md:h-64 md:w-64 object-contain"
        muted
        playsInline
      >
        <source src={videoSrc} type="video/mp4" />
      </video>
    </div>
  );
}
