import React from 'react';
import { ArrowLeft } from 'lucide-react';

interface AudioSettingsScreenProps {
  voiceEnabled: boolean;
  vibrationEnabled: boolean;
  onToggleVoice: () => void;
  onToggleVibration: () => void;
  onBack: () => void;
  onGoScanner: () => void;
}

export const AudioSettingsScreen: React.FC<AudioSettingsScreenProps> = ({
  voiceEnabled,
  vibrationEnabled,
  onToggleVoice,
  onToggleVibration,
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
          Audio y
          <br />
          Vibración
        </h1>
        <hr className="ss-divider" />

        {/* Setting 1: Lectura en Voz Alta */}
        <section style={{ marginTop: 26, display: 'flex', flexDirection: 'column', gap: 10 }}>
          <h2 className="ss-h2" style={{ color: 'var(--white)' }}>
            Lectura en Voz Alta
          </h2>

          <button
            type="button"
            role="switch"
            aria-checked={voiceEnabled}
            className="ss-toggle-btn"
            onClick={onToggleVoice}
          >
            <span className={`ss-toggle-track ${voiceEnabled ? 'is-on' : ''}`}>
              <span className="ss-toggle-thumb" />
            </span>
            <span className={`ss-toggle-label ${voiceEnabled ? 'is-on' : ''}`}>
              {voiceEnabled ? 'Activado' : 'Desactivada'}
            </span>
          </button>
        </section>

        {/* Setting 2: Vibración de Confirmación */}
        <section style={{ marginTop: 28, display: 'flex', flexDirection: 'column', gap: 10 }}>
          <h2 className="ss-h2" style={{ color: 'var(--white)' }}>
            Vibración de Confirmación
          </h2>

          <button
            type="button"
            role="switch"
            aria-checked={vibrationEnabled}
            className="ss-toggle-btn"
            onClick={onToggleVibration}
          >
            <span className={`ss-toggle-track ${vibrationEnabled ? 'is-on' : ''}`}>
              <span className="ss-toggle-thumb" />
            </span>
            <span className={`ss-toggle-label ${vibrationEnabled ? 'is-on' : ''}`}>
              {vibrationEnabled ? 'Activado' : 'Desactivada'}
            </span>
          </button>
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
