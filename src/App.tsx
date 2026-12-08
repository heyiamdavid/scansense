import { useCallback, useEffect, useRef, useState } from 'react';
import { Download, Maximize2, Minimize2 } from 'lucide-react';
import { AudioSettingsScreen } from './components/AudioSettingsScreen';
import { CompareScreen } from './components/CompareScreen';
import { InstallPwaModal } from './components/InstallPwaModal';
import { MagnifierScreen } from './components/MagnifierScreen';
import { ResultScreen } from './components/ResultScreen';
import { ScannerScreen } from './components/ScannerScreen';
import { SettingsScreen } from './components/SettingsScreen';
import { VisualSettingsScreen } from './components/VisualSettingsScreen';
import { DEMO_FLOWS, type DemoFlow, type ProductInfo } from './data/products';
import { speakText, stopSpeech, triggerHaptic } from './utils/accessibility';

type Screen =
  | 'scanner'
  | 'result'
  | 'compare'
  | 'magnifier'
  | 'settings'
  | 'visual-settings'
  | 'audio-settings';

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>;
}

export function App() {
  const [screen, setScreen] = useState<Screen>('scanner');
  const [demoFlow, setDemoFlow] = useState<DemoFlow>('atun');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);

  // Settings state (Figma V2 defaults: all active)
  const [highContrast, setHighContrast] = useState(true);
  const [voiceEnabled, setVoiceEnabled] = useState(true);
  const [vibrationEnabled, setVibrationEnabled] = useState(true);

  // Desktop presentation helpers
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [showInstallModal, setShowInstallModal] = useState(false);
  const [deferredPrompt, setDeferredPrompt] = useState<BeforeInstallPromptEvent | null>(null);
  const [isInstalled, setIsInstalled] = useState(false);

  const scanTimerRef = useRef<number | null>(null);
  const activeFlow = DEMO_FLOWS[demoFlow];
  const currentProduct = activeFlow.primary;

  // Listen for PWA install prompt & standalone state
  useEffect(() => {
    const isStandalone =
      window.matchMedia('(display-mode: standalone)').matches ||
      (window.navigator as Navigator & { standalone?: boolean }).standalone === true;
    setIsInstalled(isStandalone);

    const handleBeforeInstall = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e as BeforeInstallPromptEvent);
    };

    const handleAppInstalled = () => {
      setIsInstalled(true);
      setDeferredPrompt(null);
      setShowInstallModal(false);
    };

    window.addEventListener('beforeinstallprompt', handleBeforeInstall);
    window.addEventListener('appinstalled', handleAppInstalled);

    return () => {
      window.removeEventListener('beforeinstallprompt', handleBeforeInstall);
      window.removeEventListener('appinstalled', handleAppInstalled);
    };
  }, []);

  useEffect(() => {
    return () => {
      if (scanTimerRef.current) {
        window.clearTimeout(scanTimerRef.current);
      }
      stopSpeech();
    };
  }, []);

  const handleSpeak = useCallback(
    (text: string) => {
      speakText(
        text,
        voiceEnabled,
        () => setIsSpeaking(true),
        () => setIsSpeaking(false)
      );
    },
    [voiceEnabled]
  );

  const goToScanner = useCallback(() => {
    stopSpeech();
    setIsSpeaking(false);
    setScreen('scanner');
  }, []);

  // Flujo 1: Inicio -> disparador -> "Analizando..." (800 ms) -> Resultado
  const handleScan = useCallback(() => {
    if (isAnalyzing) return;
    triggerHaptic(35, vibrationEnabled);
    setIsAnalyzing(true);

    scanTimerRef.current = window.setTimeout(() => {
      setIsAnalyzing(false);
      setScreen('result');
      triggerHaptic([40, 40, 60], vibrationEnabled);
      handleSpeak(activeFlow.primary.spokenResult);
    }, 800);
  }, [activeFlow.primary.spokenResult, handleSpeak, isAnalyzing, vibrationEnabled]);

  const handleSelectCompareProduct = useCallback(
    (product: ProductInfo) => {
      triggerHaptic(45, vibrationEnabled);
      handleSpeak(`Elegiste ${product.spokenResult}`);
    },
    [handleSpeak, vibrationEnabled]
  );

  const handleTriggerNativeInstall = async () => {
    if (!deferredPrompt) return;
    await deferredPrompt.prompt();
    const choice = await deferredPrompt.userChoice;
    if (choice.outcome === 'accepted') {
      setDeferredPrompt(null);
      setShowInstallModal(false);
    }
  };

  const handleSwitchFlow = (flow: DemoFlow) => {
    stopSpeech();
    setIsSpeaking(false);
    setDemoFlow(flow);
    if (screen !== 'scanner') {
      setScreen('scanner');
    }
  };

  return (
    <div className={`expo-shell ${isFullscreen ? 'is-fullscreen' : ''}`}>
      {/* Desktop Expo Control Bar (hidden automatically on mobile & installed PWA) */}
      {!isFullscreen && (
        <aside className="expo-toolbar" aria-label="Controles de exposición">
          <div className="expo-brand">
            <span className="expo-badge">ScanSense V2</span>
            <span className="expo-subtitle">Prototipo Interactivo · OLED WCAG AAA</span>
          </div>

          <div className="expo-controls">
            <button
              type="button"
              className={`expo-btn ${demoFlow === 'atun' ? 'active' : ''}`}
              onClick={() => handleSwitchFlow('atun')}
            >
              Flujo 1: Atún Real
            </button>

            <button
              type="button"
              className={`expo-btn ${demoFlow === 'mantequilla' ? 'active' : ''}`}
              onClick={() => handleSwitchFlow('mantequilla')}
            >
              Flujo 2: Mantequilla
            </button>

            <button
              type="button"
              className="expo-btn expo-btn-primary"
              onClick={() => {
                if (deferredPrompt) {
                  handleTriggerNativeInstall();
                } else {
                  setShowInstallModal(true);
                }
              }}
            >
              <Download size={15} />
              <span>Instalar PWA</span>
            </button>

            <button
              type="button"
              className="expo-btn"
              onClick={() => setIsFullscreen(true)}
              title="Expandir a pantalla completa"
            >
              <Maximize2 size={15} />
            </button>
          </div>
        </aside>
      )}

      {isFullscreen && (
        <button
          type="button"
          onClick={() => setIsFullscreen(false)}
          aria-label="Salir de pantalla completa"
          style={{
            position: 'fixed',
            top: 14,
            right: 14,
            zIndex: 90,
            background: 'rgba(20, 20, 20, 0.85)',
            border: '1px solid #424242',
            color: '#FFE600',
            borderRadius: 10,
            padding: '8px 12px',
            display: 'inline-flex',
            alignItems: 'center',
            gap: 6,
            cursor: 'pointer',
            fontSize: 13,
            fontWeight: 600,
          }}
        >
          <Minimize2 size={15} />
          <span>Marco móvil</span>
        </button>
      )}

      {/* Mobile Device Frame (Full-bleed on phones and installed PWAs) */}
      <div
        className={`device-frame ${isFullscreen ? 'full-bleed' : ''} ${!highContrast ? 'low-contrast-demo' : ''}`}
      >
        {screen === 'scanner' && (
          <ScannerScreen
            demoFlow={demoFlow}
            isAnalyzing={isAnalyzing}
            onScan={handleScan}
            onOpenSettings={() => {
              triggerHaptic(20, vibrationEnabled);
              setScreen('settings');
            }}
          />
        )}

        {screen === 'result' && (
          <ResultScreen
            product={currentProduct}
            isSpeaking={isSpeaking}
            onReplayVoice={() => handleSpeak(currentProduct.spokenResult)}
            onBackToScanner={goToScanner}
            onCompare={() => {
              triggerHaptic(25, vibrationEnabled);
              stopSpeech();
              setScreen('compare');
            }}
            onMagnifier={() => {
              triggerHaptic(25, vibrationEnabled);
              stopSpeech();
              setScreen('magnifier');
            }}
          />
        )}

        {screen === 'compare' && (
          <CompareScreen
            options={activeFlow.compareOptions}
            onBack={() => {
              stopSpeech();
              setScreen('result');
            }}
            onGoScanner={goToScanner}
            onSelectProduct={handleSelectCompareProduct}
          />
        )}

        {screen === 'magnifier' && (
          <MagnifierScreen
            product={currentProduct}
            isSpeaking={isSpeaking}
            onReadDate={() => {
              triggerHaptic(30, vibrationEnabled);
              handleSpeak(currentProduct.spokenDate);
            }}
            onBack={() => {
              stopSpeech();
              setScreen('result');
            }}
            onGoScanner={goToScanner}
          />
        )}

        {screen === 'settings' && (
          <SettingsScreen
            onBackToScanner={goToScanner}
            onOpenVisuals={() => {
              triggerHaptic(20, vibrationEnabled);
              setScreen('visual-settings');
            }}
            onOpenAudio={() => {
              triggerHaptic(20, vibrationEnabled);
              setScreen('audio-settings');
            }}
          />
        )}

        {screen === 'visual-settings' && (
          <VisualSettingsScreen
            highContrast={highContrast}
            onToggleHighContrast={() => {
              triggerHaptic(25, vibrationEnabled);
              setHighContrast((prev) => !prev);
            }}
            onBack={() => setScreen('settings')}
            onGoScanner={goToScanner}
          />
        )}

        {screen === 'audio-settings' && (
          <AudioSettingsScreen
            voiceEnabled={voiceEnabled}
            vibrationEnabled={vibrationEnabled}
            onToggleVoice={() => {
              triggerHaptic(25, vibrationEnabled);
              setVoiceEnabled((prev) => {
                const next = !prev;
                if (!next) stopSpeech();
                return next;
              });
            }}
            onToggleVibration={() => {
              setVibrationEnabled((prev) => {
                const next = !prev;
                if (next) triggerHaptic(40, true);
                return next;
              });
            }}
            onBack={() => setScreen('settings')}
            onGoScanner={goToScanner}
          />
        )}
      </div>

      <InstallPwaModal
        isOpen={showInstallModal}
        canInstallNative={Boolean(deferredPrompt)}
        isInstalled={isInstalled}
        onTriggerNativeInstall={handleTriggerNativeInstall}
        onClose={() => setShowInstallModal(false)}
      />
    </div>
  );
}

export default App;
