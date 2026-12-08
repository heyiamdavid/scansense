import React, { useState } from 'react';
import { ArrowLeft, Volume2, ZoomIn } from 'lucide-react';
import type { ProductInfo } from '../data/products';

interface MagnifierScreenProps {
  product: ProductInfo;
  isSpeaking: boolean;
  onReadDate: () => void;
  onBack: () => void;
  onGoScanner: () => void;
}

const ZOOM_LEVELS = [2, 3, 4] as const;

export const MagnifierScreen: React.FC<MagnifierScreenProps> = ({
  product,
  isSpeaking,
  onReadDate,
  onBack,
  onGoScanner,
}) => {
  const [zoom, setZoom] = useState<number>(3);

  const fontSizeByZoom = zoom === 2 ? 32 : zoom === 3 ? 42 : 50;

  return (
    <div
      className="app-screen"
      style={{
        padding: '18px 20px 24px 20px',
        justifyContent: 'space-between',
        gap: 16,
      }}
    >
      {/* Top Bar */}
      <header style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <button
          type="button"
          className="ss-pill-btn"
          onClick={onBack}
          aria-label="Volver al resultado"
        >
          <ArrowLeft size={20} strokeWidth={2.5} />
          <span>Volver</span>
        </button>

        <span
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 6,
            color: 'var(--yellow)',
            fontSize: 18,
            fontWeight: 800,
          }}
        >
          <ZoomIn size={20} />
          Lupa {zoom}x
        </span>
      </header>

      {/* Magnified Label Viewport */}
      <main
        style={{
          flex: 1,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 18,
        }}
      >
        <p className="ss-micro" style={{ color: 'var(--gray-label)', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
          {product.name} · Fecha de caducidad
        </p>

        {/* High-contrast 3x Lens Box */}
        <div
          style={{
            width: '100%',
            minHeight: 190,
            borderRadius: 24,
            border: '3px solid var(--yellow)',
            background: 'radial-gradient(circle at center, #181818 0%, #050505 100%)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            padding: 20,
            boxShadow: '0 0 36px rgba(255, 230, 0, 0.14)',
            position: 'relative',
            overflow: 'hidden',
          }}
        >
          <span
            style={{
              position: 'absolute',
              top: 12,
              left: 16,
              fontSize: 12,
              fontWeight: 800,
              color: 'var(--yellow)',
              letterSpacing: '0.08em',
            }}
          >
            VENCE
          </span>

          <div
            style={{
              fontSize: fontSizeByZoom,
              fontWeight: 900,
              color: 'var(--white)',
              letterSpacing: '0.04em',
              textAlign: 'center',
              lineHeight: 1.1,
              transition: 'font-size 0.2s ease',
              userSelect: 'all',
            }}
          >
            {product.magnifierDate}
          </div>
        </div>

        {/* Zoom Controls (>= 48 dp touch targets) */}
        <div
          role="group"
          aria-label="Nivel de aumento"
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 12,
          }}
        >
          {ZOOM_LEVELS.map((level) => {
            const active = zoom === level;
            return (
              <button
                key={level}
                type="button"
                onClick={() => setZoom(level)}
                aria-pressed={active}
                style={{
                  minWidth: 64,
                  minHeight: 48,
                  borderRadius: 14,
                  border: active ? '2px solid var(--yellow)' : '2px solid var(--gray-divider)',
                  backgroundColor: active ? 'var(--yellow)' : 'var(--oled-black)',
                  color: active ? 'var(--oled-black)' : 'var(--white)',
                  fontSize: 18,
                  fontWeight: 800,
                  cursor: 'pointer',
                  fontFamily: 'var(--font-sans)',
                }}
              >
                {level}x
              </button>
            );
          })}
        </div>

        {/* Primary Voice Readout Action ("Leer Fecha por Voz") */}
        <button
          type="button"
          className="ss-action-card ss-action-card--outline"
          onClick={onReadDate}
          style={{
            maxWidth: '100%',
            height: 72,
            minHeight: 72,
            borderColor: isSpeaking ? 'var(--white)' : 'var(--yellow)',
            backgroundColor: isSpeaking ? 'rgba(255, 230, 0, 0.16)' : 'var(--oled-black)',
          }}
        >
          <Volume2 size={26} />
          <span>Leer Fecha por Voz</span>
        </button>
      </main>

      {/* Bottom Direct Return CTA */}
      <footer>
        <button
          type="button"
          className="ss-bottom-cta"
          onClick={onGoScanner}
        >
          Ir al escáner
        </button>
      </footer>
    </div>
  );
};
