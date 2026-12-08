import React, { useState } from 'react';
import { ArrowLeft, CheckCircle2 } from 'lucide-react';
import type { ProductInfo } from '../data/products';

interface CompareScreenProps {
  options: [ProductInfo, ProductInfo];
  onBack: () => void;
  onGoScanner: () => void;
  onSelectProduct: (product: ProductInfo) => void;
}

export const CompareScreen: React.FC<CompareScreenProps> = ({
  options,
  onBack,
  onGoScanner,
  onSelectProduct,
}) => {
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const handleChoose = (item: ProductInfo) => {
    setSelectedId(item.id);
    onSelectProduct(item);
  };

  return (
    <div
      className="app-screen"
      style={{
        padding: '18px 20px 24px 20px',
        justifyContent: 'space-between',
        gap: 14,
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
            backgroundColor: 'var(--blue-compare)',
            color: 'var(--white)',
            padding: '6px 14px',
            borderRadius: 999,
            fontSize: 14,
            fontWeight: 700,
          }}
        >
          Comparar
        </span>
      </header>

      {/* Split Screen Comparison Cards */}
      <main
        style={{
          flex: 1,
          display: 'flex',
          flexDirection: 'column',
          gap: 14,
          justifyContent: 'center',
        }}
      >
        <h1 className="ss-h2" style={{ color: 'var(--yellow)', textAlign: 'center' }}>
          Toca una opción para elegir
        </h1>

        <div
          style={{
            display: 'grid',
            gridTemplateRows: '1fr 1fr',
            gap: 14,
            flex: 1,
            maxHeight: 460,
          }}
        >
          {options.map((item) => {
            const isSelected = selectedId === item.id;
            const isBest = Boolean(item.isBestValue);

            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleChoose(item)}
                aria-pressed={isSelected}
                style={{
                  width: '100%',
                  backgroundColor: isSelected ? '#0B2338' : '#0B0B0B',
                  border: isSelected
                    ? '3px solid var(--yellow)'
                    : isBest
                      ? '2px solid var(--blue-compare)'
                      : '2px solid var(--gray-divider)',
                  borderRadius: 20,
                  padding: '18px 20px',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  alignItems: 'flex-start',
                  textAlign: 'left',
                  cursor: 'pointer',
                  transition: 'transform 0.12s ease, border-color 0.15s ease',
                  position: 'relative',
                }}
              >
                <div
                  style={{
                    width: '100%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: 8,
                  }}
                >
                  <span
                    style={{
                      color: 'var(--yellow)',
                      fontSize: 20,
                      fontWeight: 800,
                      lineHeight: 1.2,
                    }}
                  >
                    {item.name}
                  </span>

                  {isSelected ? (
                    <span
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: 4,
                        background: 'var(--yellow)',
                        color: 'var(--oled-black)',
                        padding: '4px 10px',
                        borderRadius: 999,
                        fontSize: 13,
                        fontWeight: 800,
                        flexShrink: 0,
                      }}
                    >
                      <CheckCircle2 size={15} />
                      Elegido
                    </span>
                  ) : item.badge ? (
                    <span
                      style={{
                        background: 'var(--blue-compare)',
                        color: 'var(--white)',
                        padding: '4px 10px',
                        borderRadius: 999,
                        fontSize: 13,
                        fontWeight: 700,
                        flexShrink: 0,
                      }}
                    >
                      {item.badge}
                    </span>
                  ) : null}
                </div>

                <div
                  style={{
                    width: '100%',
                    display: 'flex',
                    alignItems: 'baseline',
                    justifyContent: 'space-between',
                    marginTop: 10,
                  }}
                >
                  <span
                    style={{
                      fontSize: 40,
                      fontWeight: 900,
                      color: 'var(--white)',
                      lineHeight: 1,
                    }}
                  >
                    {item.price}
                  </span>

                  <span
                    style={{
                      fontSize: 18,
                      fontWeight: 700,
                      color: 'var(--yellow)',
                    }}
                  >
                    Vence: {item.expiry}
                  </span>
                </div>
              </button>
            );
          })}
        </div>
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
