import React, { useEffect, useRef, useState } from 'react';
import { Camera, CameraOff, Settings } from 'lucide-react';
import type { DemoFlow } from '../data/products';

interface ScannerScreenProps {
  demoFlow: DemoFlow;
  isAnalyzing: boolean;
  onScan: () => void;
  onOpenSettings: () => void;
}

export const ScannerScreen: React.FC<ScannerScreenProps> = ({
  demoFlow,
  isAnalyzing,
  onScan,
  onOpenSettings,
}) => {
  const [useRealCamera, setUseRealCamera] = useState(false);
  const [cameraError, setCameraError] = useState<string | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const streamRef = useRef<MediaStream | null>(null);

  useEffect(() => {
    if (!useRealCamera) {
      if (streamRef.current) {
        streamRef.current.getTracks().forEach((t) => t.stop());
        streamRef.current = null;
      }
      setCameraError(null);
      return;
    }

    let cancelled = false;
    async function startCamera() {
      try {
        if (!navigator.mediaDevices?.getUserMedia) {
          throw new Error('Cámara no disponible en este navegador.');
        }
        const stream = await navigator.mediaDevices.getUserMedia({
          video: { facingMode: { ideal: 'environment' } },
          audio: false,
        });
        if (cancelled) {
          stream.getTracks().forEach((t) => t.stop());
          return;
        }
        streamRef.current = stream;
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
        }
        setCameraError(null);
      } catch {
        if (!cancelled) {
          setCameraError('Sin acceso a cámara. Usando vista demo.');
          setUseRealCamera(false);
        }
      }
    }

    startCamera();
    return () => {
      cancelled = true;
      if (streamRef.current) {
        streamRef.current.getTracks().forEach((t) => t.stop());
        streamRef.current = null;
      }
    };
  }, [useRealCamera]);

  const isAtun = demoFlow === 'atun';

  return (
    <div
      className="app-screen"
      style={{
        backgroundColor: '#121212',
        justifyContent: 'space-between',
        overflow: 'hidden',
      }}
    >
      {/* Gondola / Camera Background Layer */}
      {useRealCamera ? (
        <video
          ref={videoRef}
          autoPlay
          playsInline
          muted
          style={{
            position: 'absolute',
            inset: 0,
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            zIndex: 0,
          }}
        />
      ) : (
        <div
          aria-hidden="true"
          style={{
            position: 'absolute',
            inset: 0,
            zIndex: 0,
            background: 'linear-gradient(180deg, #1b1917 0%, #141312 52%, #1d1a16 100%)',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            paddingTop: 96,
            paddingBottom: 140,
          }}
        >
          {/* Upper blurred shelf (matches Figma V2 storyboard & Matrix V2) */}
          <div style={{ padding: '0 22px' }}>
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(3, 1fr)',
                gap: 16,
                opacity: 0.55,
                filter: 'blur(1px)',
              }}
            >
              {[0, 1, 2].map((i) => (
                <div
                  key={i}
                  style={{
                    height: 92,
                    borderRadius: 10,
                    background: 'linear-gradient(180deg, #3b352e 0%, #2a2520 100%)',
                    border: '1px solid #453d34',
                  }}
                />
              ))}
            </div>
            {/* Shelf bar */}
            <div
              style={{
                height: 12,
                marginTop: 4,
                background: 'linear-gradient(180deg, #2e2924 0%, #191613 100%)',
                borderRadius: 4,
                boxShadow: '0 6px 14px rgba(0,0,0,0.65)',
              }}
            />
          </div>

          {/* Main Lower Shelf with centered product */}
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              padding: '0 22px',
            }}
          >
            {isAtun ? (
              /* Blue cylindrical Tuna Can matching Figma V2 */
              <div
                style={{
                  position: 'relative',
                  width: 176,
                  height: 128,
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  filter: isAnalyzing ? 'brightness(1.08)' : 'none',
                  transition: 'filter 0.2s ease',
                }}
              >
                {/* Can top ellipse */}
                <div
                  style={{
                    width: 172,
                    height: 36,
                    borderRadius: '50%',
                    background: 'linear-gradient(180deg, #647d8c 0%, #3a5261 100%)',
                    border: '2px solid #7f99a8',
                    position: 'absolute',
                    top: 0,
                    zIndex: 2,
                  }}
                />
                {/* Can body */}
                <div
                  style={{
                    width: 172,
                    height: 96,
                    marginTop: 18,
                    background: 'linear-gradient(90deg, #094563 0%, #0f6e99 45%, #073852 100%)',
                    borderBottomLeftRadius: '86px 20px',
                    borderBottomRightRadius: '86px 20px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    boxShadow: '0 14px 28px rgba(0, 0, 0, 0.75)',
                    position: 'relative',
                    zIndex: 1,
                  }}
                >
                  {/* Yellow Label on Can */}
                  <div
                    style={{
                      backgroundColor: '#FFE600',
                      color: '#000000',
                      fontWeight: 900,
                      fontSize: 16,
                      letterSpacing: '0.03em',
                      padding: '8px 16px',
                      borderRadius: 6,
                      boxShadow: '0 2px 8px rgba(0,0,0,0.4)',
                      marginTop: 6,
                    }}
                  >
                    ATÚN REAL
                  </div>
                </div>
              </div>
            ) : (
              /* Butter Package for Flow 2 */
              <div
                style={{
                  width: 196,
                  height: 112,
                  borderRadius: 16,
                  background: 'linear-gradient(135deg, #2d5a27 0%, #1c3d18 100%)',
                  border: '2px solid #4f8a45',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: 6,
                  boxShadow: '0 16px 32px rgba(0,0,0,0.75)',
                }}
              >
                <div
                  style={{
                    backgroundColor: '#FFE600',
                    color: '#000000',
                    fontWeight: 900,
                    fontSize: 14,
                    padding: '6px 12px',
                    borderRadius: 6,
                  }}
                >
                  MANTEQUILLA
                </div>
                <span style={{ color: '#FFFFFF', fontSize: 12, fontWeight: 700, opacity: 0.9 }}>
                  CON SAL · 250g
                </span>
              </div>
            )}

            {/* Lower shelf surface */}
            <div
              style={{
                width: '100%',
                height: 14,
                marginTop: 6,
                background: 'linear-gradient(180deg, #332d27 0%, #171411 100%)',
                borderRadius: 4,
                boxShadow: '0 8px 18px rgba(0,0,0,0.75)',
              }}
            />
          </div>
        </div>
      )}

      {/* Analyzing Reticle Overlay (800 ms state) */}
      {isAnalyzing && (
        <div
          role="status"
          aria-live="assertive"
          style={{
            position: 'absolute',
            inset: 0,
            zIndex: 5,
            background: 'rgba(0, 0, 0, 0.48)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 20,
          }}
        >
          <div
            style={{
              width: 240,
              height: 190,
              position: 'relative',
              borderRadius: 16,
              border: '2px dashed rgba(255, 230, 0, 0.55)',
            }}
          >
            {/* 4 yellow corner brackets */}
            <span style={{ position: 'absolute', top: -3, left: -3, width: 28, height: 28, borderTop: '5px solid #FFE600', borderLeft: '5px solid #FFE600', borderTopLeftRadius: 10 }} />
            <span style={{ position: 'absolute', top: -3, right: -3, width: 28, height: 28, borderTop: '5px solid #FFE600', borderRight: '5px solid #FFE600', borderTopRightRadius: 10 }} />
            <span style={{ position: 'absolute', bottom: -3, left: -3, width: 28, height: 28, borderBottom: '5px solid #FFE600', borderLeft: '5px solid #FFE600', borderBottomLeftRadius: 10 }} />
            <span style={{ position: 'absolute', bottom: -3, right: -3, width: 28, height: 28, borderBottom: '5px solid #FFE600', borderRight: '5px solid #FFE600', borderBottomRightRadius: 10 }} />

            {/* Animated scan beam */}
            <div
              className="scan-beam"
              style={{
                position: 'absolute',
                left: 8,
                right: 8,
                height: 3,
                background: '#FFE600',
                boxShadow: '0 0 14px #FFE600',
                borderRadius: 999,
              }}
            />
          </div>

          <div
            style={{
              backgroundColor: 'rgba(0, 0, 0, 0.9)',
              border: '2px solid #FFE600',
              color: '#FFE600',
              padding: '10px 22px',
              borderRadius: 999,
              fontSize: 20,
              fontWeight: 800,
              letterSpacing: '0.02em',
            }}
          >
            Analizando…
          </div>
        </div>
      )}

      {/* Top Bar: Optional Camera Toggle (left) + Figma V2 "Ajustes" Pill (right) */}
      <header
        style={{
          position: 'relative',
          zIndex: 10,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '18px 18px 8px 18px',
        }}
      >
        <button
          type="button"
          onClick={() => setUseRealCamera((prev) => !prev)}
          aria-label={useRealCamera ? 'Desactivar cámara real' : 'Probar cámara real'}
          title={useRealCamera ? 'Volver a vista demo' : 'Probar cámara real'}
          style={{
            minWidth: 48,
            minHeight: 48,
            borderRadius: 999,
            border: '1px solid rgba(255, 255, 255, 0.22)',
            background: 'rgba(0, 0, 0, 0.65)',
            color: useRealCamera ? 'var(--yellow)' : '#b5b5b5',
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
          }}
        >
          {useRealCamera ? <CameraOff size={20} /> : <Camera size={20} />}
        </button>

        {/* Figma V2 Heuristic Fix: Pill "Ajustes" >= 48 x 48 dp */}
        <button
          type="button"
          className="ss-pill-btn"
          onClick={onOpenSettings}
          disabled={isAnalyzing}
          aria-label="Abrir Ajustes"
        >
          <span>Ajustes</span>
          <Settings size={20} strokeWidth={2.4} />
        </button>
      </header>

      {cameraError && (
        <div
          style={{
            position: 'relative',
            zIndex: 10,
            margin: '4px 18px',
            padding: '8px 12px',
            borderRadius: 10,
            background: 'rgba(0,0,0,0.85)',
            border: '1px solid #424242',
            color: '#FFE600',
            fontSize: 13,
            textAlign: 'center',
          }}
        >
          {cameraError}
        </div>
      )}

      {/* Bottom Shutter Area (64 dp yellow circular button) */}
      <footer
        style={{
          position: 'relative',
          zIndex: 10,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          paddingBottom: 28,
          paddingTop: 12,
          background: 'linear-gradient(180deg, transparent 0%, rgba(0,0,0,0.75) 50%, rgba(0,0,0,0.95) 100%)',
        }}
      >
        <button
          type="button"
          className="ss-shutter-btn"
          onClick={onScan}
          disabled={isAnalyzing}
          aria-label="Escanear producto"
        >
          {/* Viewfinder Icon inside shutter matching Figma */}
          <svg
            width="30"
            height="30"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#000000"
            strokeWidth="2.6"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M4 8V5a1 1 0 0 1 1-1h3" />
            <path d="M16 4h3a1 1 0 0 1 1 1v3" />
            <path d="M20 16v3a1 1 0 0 1-1 1h-3" />
            <path d="M8 20H5a1 1 0 0 1-1-1v-3" />
            <rect x="8.5" y="8.5" width="7" height="7" rx="1.5" />
          </svg>
        </button>
      </footer>
    </div>
  );
};
