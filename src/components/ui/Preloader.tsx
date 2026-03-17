import { useEffect, useRef, useState } from "react";

interface PreloaderProps {
  show: boolean;
}

const CSS = `
  .pl-root {
    position: fixed;
    inset: 0;
    z-index: 9999;
    background: hsl(var(--primary));
    display: flex;
    align-items: center;
    justify-content: center;
    flex-direction: column;
    gap: 32px;
    transition: opacity 0.4s ease-out, visibility 0.4s ease-out;
  }
  .pl-root.pl-hiding {
    opacity: 0;
    visibility: hidden;
    pointer-events: none;
  }
  .pl-wordmark {
    font-family: "Playfair Display", Georgia, serif;
    font-size: 22px;
    font-weight: 400;
    color: hsl(var(--primary-foreground));
    letter-spacing: 0.12em;
    opacity: 0;
    transform: translateY(8px);
    animation: pl-fade 0.5s ease-out 0.05s forwards;
  }
  .pl-amp { color: hsl(var(--accent)); font-style: italic; }
  .pl-bars {
    display: flex;
    align-items: flex-end;
    gap: 5px;
    height: 28px;
  }
  .pl-bar {
    width: 3px;
    background: hsl(var(--accent));
    border-radius: 1px;
    transform-origin: bottom;
  }
  .pl-bar:nth-child(1) { animation: pl-bar 1.1s ease-in-out 0.0s infinite; }
  .pl-bar:nth-child(2) { animation: pl-bar 1.1s ease-in-out 0.1s infinite; }
  .pl-bar:nth-child(3) { animation: pl-bar 1.1s ease-in-out 0.2s infinite; }
  .pl-bar:nth-child(4) { animation: pl-bar 1.1s ease-in-out 0.3s infinite; }
  .pl-bar:nth-child(5) { animation: pl-bar 1.1s ease-in-out 0.4s infinite; }
  .pl-label {
    font-family: "Playfair Display", Georgia, serif;
    font-size: 11px;
    letter-spacing: 0.25em;
    text-transform: uppercase;
    color: hsl(var(--primary-foreground) / 0.4);
    opacity: 0;
    animation: pl-fade 0.5s ease-out 0.3s forwards;
  }
  @keyframes pl-bar {
    0%, 100% { transform: scaleY(0.3); opacity: 0.3; }
    50%       { transform: scaleY(1);   opacity: 1;   }
  }
  @keyframes pl-fade {
    from { opacity: 0; transform: translateY(8px); }
    to   { opacity: 1; transform: translateY(0);   }
  }
`;


export function Preloader({ show }: PreloaderProps) {
  const [gone, setGone] = useState(false);
  const prevShow = useRef<boolean | null>(null);

  // This effect is fine - it's synchronizing with a timer (external system)
  useEffect(() => {
    if (!show) {
      const t = setTimeout(() => setGone(true), 420);
      return () => clearTimeout(t);
    }
  }, [show]);

  // Handle showing during render, not in an effect
  if (show && gone) {
    setGone(false);
  }

  if (gone) return null;

  return (
    <>
      <style>{CSS}</style>
      <div className={`pl-root${!show ? " pl-hiding" : ""}`} aria-hidden="true">
        <div className="pl-wordmark">
          Adedeji <span className="pl-amp">&amp;</span> Co.
        </div>
        <div className="pl-bars">
          <div className="pl-bar" style={{ height: 16 }} />
          <div className="pl-bar" style={{ height: 22 }} />
          <div className="pl-bar" style={{ height: 28 }} />
          <div className="pl-bar" style={{ height: 22 }} />
          <div className="pl-bar" style={{ height: 16 }} />
        </div>
        <div className="pl-label">Loading</div>
      </div>
    </>
  );
}