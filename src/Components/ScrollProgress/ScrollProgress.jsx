import { useEffect, useState } from 'react';
import { HiArrowUp } from 'react-icons/hi2';

/** Thin reading-progress bar plus a discreet back-to-top button. */
const ScrollProgress = () => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? Math.min(100, (window.scrollY / max) * 100) : 0);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <>
      <div className="pointer-events-none fixed inset-x-0 top-0 z-[60] h-0.5" aria-hidden="true">
        <div className="h-full bg-accent transition-[width] duration-150" style={{ width: `${progress}%` }} />
      </div>
      {progress > 8 && (
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="fixed bottom-[5.25rem] right-[1.5625rem] z-40 grid h-11 w-11 sm:bottom-[6.25rem] sm:right-[1.8125rem] place-items-center rounded-full border border-base-content/10 bg-base-100 text-base-content shadow-lg transition hover:-translate-y-0.5"
          aria-label="Back to top"
        >
          <HiArrowUp className="h-5 w-5" />
        </button>
      )}
    </>
  );
};

export default ScrollProgress;
