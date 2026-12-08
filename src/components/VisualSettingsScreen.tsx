import React from 'react';
import { ArrowLeft } from 'lucide-react';

interface VisualSettingsScreenProps {
  highContrast: boolean;
  onToggleHighContrast: () => void;
  onBack: () => void;
  onGoScanner: () => void;
}

export const VisualSettingsScreen: React.FC<VisualSettingsScreenProps> = ({
  highContrast,
  onToggleHighContrast,
  onBack,
  onGoScanner,
}) => {
  return (
    <div
      className="app-screen"
      style={{
        padding: '18px 20px 24px 20px',
        justifyContent: 'space-between',
      }}
    >
      <div>
        {/* Top Bar: ← Volver */}
        <header style={{ marginBottom: 24 }}>
          <button
            type="button"
            className="ss-pill-btn"
            onClick={onBack}
            aria-label="Volver a Ajustes"
          >
            <ArrowLeft size={20} strokeWidth={2.5} />
            <span>Volver</span>
          </button>
        </header>

        {/* Title & Divider */}
        <h1 className="ss-h1" style={{ marginBottom: 14 }}>
          Visuales
        </h1>
        <hr className="ss-divider" />

        {/* Setting Item: Modo Alto Contraste */}
        <section style={{ marginTop: 26, display: 'flex', flexDirection: 'column', gap: 14 }}>
          <h2 className="ss-h2" style={{ color: 'var(--white)', lineHeight: 1.3 }}>
            Modo Alto
            <br />
            Contraste
          </h2>

          <button
            type="button"
            role="switch"
            aria-checked={highContrast}
            className="ss-toggle-btn"
            onClick={onToggleHighContrast}
          >
            <span className={`ss-toggle-track ${highContrast ? 'is-on' : ''}`}>
              <span className="ss-toggle-thumb" />
            </span>
            <span className={`ss-toggle-label ${highContrast ? 'is-on' : ''}`}>
              {highContrast ? 'Activado' : 'Desactivada'}
            </span>
          </button>

          <p className="ss-body" style={{ color: 'var(--white)', opacity: 0.92, marginTop: 4 }}>
            Texto extragrande.
            <br />
            Fondo negro, sin brillo.
          </p>
        </section>
      </div>

      {/* Figma V2 Heuristic Fix: Fixed "Ir al escáner" CTA at bottom */}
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
