import React from 'react';

interface WaveformIconProps {
  isSpeaking: boolean;
  onClick?: () => void;
  ariaLabel?: string;
}

const BARS = [
  { height: 14, delay: '0ms' },
  { height: 28, delay: '90ms' },
  { height: 20, delay: '180ms' },
  { height: 34, delay: '60ms' },
  { height: 16, delay: '140ms' },
  { height: 26, delay: '220ms' },
  { height: 12, delay: '100ms' },
];

export const WaveformIcon: React.FC<WaveformIconProps> = ({
  isSpeaking,
  onClick,
  ariaLabel = 'Reproducir lectura en voz alta',
}) => {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={ariaLabel}
      style={{
        background: 'transparent',
        border: '2px solid transparent',
        borderRadius: 14,
        minWidth: 64,
        minHeight: 48,
        padding: '6px 14px',
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 5,
        cursor: onClick ? 'pointer' : 'default',
      }}
    >
      {BARS.map((bar, idx) => (
        <span
          key={idx}
          className={isSpeaking ? 'wave-bar-active' : undefined}
          style={{
            width: 4,
            height: bar.height,
            borderRadius: 999,
            backgroundColor: 'var(--yellow)',
            animationDelay: bar.delay,
            display: 'inline-block',
            transformOrigin: 'center',
          }}
        />
      ))}
    </button>
  );
};
