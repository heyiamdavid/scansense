import React from 'react';
import { Download, Share, Smartphone, X } from 'lucide-react';

interface InstallPwaModalProps {
  isOpen: boolean;
  canInstallNative: boolean;
  isInstalled: boolean;
  onTriggerNativeInstall: () => void;
  onClose: () => void;
}

export const InstallPwaModal: React.FC<InstallPwaModalProps> = ({
  isOpen,
  canInstallNative,
  isInstalled,
  onTriggerNativeInstall,
  onClose,
}) => {
  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="pwa-modal-title"
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 100,
        backgroundColor: 'rgba(0, 0, 0, 0.82)',
        backdropFilter: 'blur(6px)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 20,
      }}
    >
      <div
        style={{
          width: '100%',
          maxWidth: 440,
          backgroundColor: '#111111',
          border: '2px solid var(--yellow)',
          borderRadius: 22,
          padding: 24,
          color: 'var(--white)',
          display: 'flex',
          flexDirection: 'column',
          gap: 16,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <Smartphone size={24} color="#FFE600" />
            <h2 id="pwa-modal-title" className="ss-h2" style={{ color: 'var(--yellow)' }}>
              Instalar ScanSense PWA
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar"
            style={{
              minWidth: 40,
              minHeight: 40,
              borderRadius: 999,
              border: '1px solid #424242',
              background: '#1c1c1c',
              color: '#ffffff',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
            }}
          >
            <X size={20} />
          </button>
        </div>

        {isInstalled ? (
          <p className="ss-micro" style={{ color: '#a3e635' }}>
            ScanSense ya está instalada en este dispositivo en modo standalone.
          </p>
        ) : (
          <>
            {canInstallNative && (
              <button
                type="button"
                className="ss-bottom-cta"
                onClick={onTriggerNativeInstall}
              >
                <Download size={20} />
                <span>Instalar ahora en este dispositivo</span>
              </button>
            )}

            <div
              style={{
                background: '#080808',
                border: '1px solid #2b2b2b',
                borderRadius: 14,
                padding: 14,
                display: 'flex',
                flexDirection: 'column',
                gap: 8,
              }}
            >
              <strong style={{ color: 'var(--yellow)', fontSize: 15 }}>
                En Android (Chrome / Edge):
              </strong>
              <span style={{ fontSize: 14, color: '#d4d4d4', lineHeight: 1.45 }}>
                Abre la URL en HTTPS o localhost, toca el menú <strong>⋮</strong> y selecciona{' '}
                <strong>«Instalar aplicación»</strong> o <strong>«Agregar a pantalla de inicio»</strong>.
              </span>
            </div>

            <div
              style={{
                background: '#080808',
                border: '1px solid #2b2b2b',
                borderRadius: 14,
                padding: 14,
                display: 'flex',
                flexDirection: 'column',
                gap: 8,
              }}
            >
              <strong style={{ color: 'var(--yellow)', fontSize: 15, display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                <Share size={15} /> En iOS (Safari):
              </strong>
              <span style={{ fontSize: 14, color: '#d4d4d4', lineHeight: 1.45 }}>
                Abre la URL en <strong>Safari</strong>, toca el botón <strong>Compartir</strong> (cuadro con flecha arriba) y elige{' '}
                <strong>«Agregar a inicio»</strong>. Se abrirá sin barra de navegador y con fondo OLED negro.
              </span>
            </div>
          </>
        )}
      </div>
    </div>
  );
};
