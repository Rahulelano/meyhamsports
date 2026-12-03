import { useEffect, useRef, useState } from 'react';

interface RunningWordsRibbonProps {
  words?: string[];
  theme?: 'dark' | 'light' | 'accent';
  speedSeconds?: number;
  direction?: 'left' | 'right';
  badge?: string;
  className?: string;
}

const DEFAULT_RUNNING_WORDS = [
  '🥋 Karate Kata & Kumite',
  '⚔️ Traditional Tamil Silambam',
  '🎯 Olympic Target Archery',
  '🛡️ Girls & Women Self-Defense',
  '🏆 Guinness World Record Holders',
  '📍 8 Premier Centers in Coimbatore',
  '🥇 500+ Champions Coached',
  '⚡ 4 Hours Non-Stop World Record',
  '🏅 Best Martial Arts Coach 2025',
  '🌟 Sensei S. Shabarish Kumar (4th Dan Black Belt)',
  '💪 Learn • Train • Excel',
];

export function RunningWordsRibbon({
  words = DEFAULT_RUNNING_WORDS,
  theme = 'dark',
  speedSeconds = 32,
  direction = 'left',
  badge = 'ACADEMY LIVE',
  className = '',
}: RunningWordsRibbonProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isReached, setIsReached] = useState(false);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsReached(true);
        }
      },
      {
        threshold: 0.15,
        rootMargin: '0px 0px -40px 0px',
      }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Theme classes
  const themeClass =
    theme === 'light'
      ? 'running-words-theme-light'
      : theme === 'accent'
      ? 'running-words-theme-accent'
      : 'running-words-theme-dark';

  const directionClass = direction === 'right' ? 'direction-reverse' : '';

  return (
    <div
      ref={containerRef}
      className={`running-words-section ${themeClass} ${isReached ? 'is-section-reached' : ''} ${className}`}
      aria-label="Running academy highlights ticker"
    >
      {badge && (
        <div className="running-words-badge-wrapper">
          <span className="running-words-live-dot" />
          <span className="running-words-badge-label">{badge}</span>
        </div>
      )}

      <div className="running-words-viewport">
        {/* Double track for seamless infinite horizontal loop */}
        <div
          className={`running-words-track ${directionClass}`}
          style={{ animationDuration: `${speedSeconds}s` }}
        >
          {words.map((word, idx) => (
            <span key={`w1-${idx}`} className="running-word-item">
              <span className="running-word-text">{word}</span>
              <span className="running-word-separator">✦</span>
            </span>
          ))}
        </div>

        <div
          className={`running-words-track ${directionClass}`}
          style={{ animationDuration: `${speedSeconds}s` }}
          aria-hidden="true"
        >
          {words.map((word, idx) => (
            <span key={`w2-${idx}`} className="running-word-item">
              <span className="running-word-text">{word}</span>
              <span className="running-word-separator">✦</span>
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
