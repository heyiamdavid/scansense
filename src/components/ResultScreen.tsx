import React from 'react';
import { ArrowLeft } from 'lucide-react';
import type { ProductInfo } from '../data/products';
import { WaveformIcon } from './WaveformIcon';

interface ResultScreenProps {
  product: ProductInfo;
  isSpeaking: boolean;
  onReplayVoice: () => void;
  onBackToScanner: () => void;
  onCompare: () => void;
  onMagnifier: () => void;
}

export const ResultScreen: React.FC<ResultScreenProps> = ({
  product,
  isSpeaking,
  onReplayVoice,
  onBackToScanner,
  onCompare,
  onMagnifier,
}) => {
  return (
    <div
      className="app-screen"
      style={{
        padding: '18px 20px 28px 20px',
        justifyContent: 'space-between',
      }}
    >
      {/* Top Bar: ← Escáner */}
      <header style={{ display: 'flex', alignItems: 'center' }}>
        <button
          type="button"
          className="ss-pill-btn"
          onClick={onBackToScanner}
          aria-label="Volver al escáner"
        >
          <ArrowLeft size={20} strokeWidth={2.5} />
          <span>Escáner</span>
        </button>
      </header>

      {/* Center Strict 3-Data Display (Nombre, Precio, Caducidad) */}
      <main
        style={{
          flex: 1,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          textAlign: 'center',
          gap: 14,
          padding: '16px 0',
        }}
      >
        <h1 className="ss-h1" style={{ textTransform: 'uppercase' }}>
          {product.name}
        </h1>

        <p className="ss-price" aria-label={`Precio ${product.price}`}>
          {product.price}
        </p>

        <p
          className="ss-h2"
          style={{
            color: 'var(--yellow)',
            marginTop: 4,
          }}
        >
          Vence: {product.expiry}
        </p>

        {/* Interactive Voice Waveform */}
        <div style={{ marginTop: 4 }}>
          <WaveformIcon
            isSpeaking={isSpeaking}
            onClick={onReplayVoice}
            ariaLabel="Escuchar resultado en voz alta nuevamente"
          />
        </div>

        {/* Figma V2 Heuristic Fix: 300 x 88 dp cards separated by 16 dp */}
        <div
          style={{
            width: '100%',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 16,
            marginTop: 14,
          }}
        >
          <button
            type="button"
            className="ss-action-card ss-action-card--primary"
            onClick={onCompare}
          >
            Comparar
          </button>

          <button
            type="button"
            className="ss-action-card ss-action-card--outline"
            onClick={onMagnifier}
          >
            Lupa 3x
          </button>
        </div>
      </main>
    </div>
  );
};
