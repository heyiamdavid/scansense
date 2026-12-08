import React from 'react';
import { ArrowLeft, ChevronRight } from 'lucide-react';

interface SettingsScreenProps {
  onBackToScanner: () => void;
  onOpenVisuals: () => void;
  onOpenAudio: () => void;
}

export const SettingsScreen: React.FC<SettingsScreenProps> = ({
  onBackToScanner,
  onOpenVisuals,
  onOpenAudio,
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
        {/* Top Bar: ← Escáner (V2 consistency fix) */}
        <header style={{ marginBottom: 24 }}>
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

        {/* Title & Divider */}
        <h1 className="ss-h1" style={{ marginBottom: 14 }}>
          Ajustes
        </h1>
        <hr className="ss-divider" />

        {/* Menu Items (>= 48 dp targets) */}
        <nav aria-label="Opciones de configuración" style={{ marginTop: 12, display: 'flex', flexDirection: 'column' }}>
          <button
            type="button"
            onClick={onOpenVisuals}
            style={{
              width: '100%',
              minHeight: 68,
              background: 'transparent',
              border: 'none',
              borderBottom: '1px solid #222222',
              color: 'var(--white)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              padding: '14px 4px',
              fontSize: 20,
              fontWeight: 600,
              fontFamily: 'var(--font-sans)',
              cursor: 'pointer',
              textAlign: 'left',
            }}
          >
            <span>Opciones Visuales</span>
            <ChevronRight size={24} color="var(--gray-label)" />
          </button>

          <button
            type="button"
            onClick={onOpenAudio}
            style={{
              width: '100%',
              minHeight: 68,
              background: 'transparent',
              border: 'none',
              borderBottom: '1px solid #222222',
              color: 'var(--white)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              padding: '14px 4px',
              fontSize: 20,
              fontWeight: 600,
              fontFamily: 'var(--font-sans)',
              cursor: 'pointer',
              textAlign: 'left',
            }}
          >
            <span>Audio y Vibración</span>
            <ChevronRight size={24} color="var(--gray-label)" />
          </button>
        </nav>
      </div>

      {/* Bottom Fixed CTA ("Ir al escáner") */}
      <footer>
        <button
          type="button"
          className="ss-bottom-cta"
          onClick={onBackToScanner}
        >
          Ir al escáner
        </button>
      </footer>
    </div>
  );
};
