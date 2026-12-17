import { useEffect } from 'react';
import { ChevronLeft, ChevronRight, ShoppingBag, X } from 'lucide-react';
import { LOOKBOOK_PLATES, PRODUCTS, formatINR } from '../data/catalog';
import { LookbookPlate, Product } from '../types/store';
import { SafeImage } from './SafeImage';

interface LookbookLightboxModalProps {
  plate: LookbookPlate | null;
  onClose: () => void;
  onChangePlate: (plate: LookbookPlate) => void;
  onSelectProduct: (product: Product) => void;
  onQuickAdd: (product: Product) => void;
}

export function LookbookLightboxModal({
  plate,
  onClose,
  onChangePlate,
  onSelectProduct,
  onQuickAdd,
}: LookbookLightboxModalProps) {
  useEffect(() => {
    if (!plate) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') {
        const idx = LOOKBOOK_PLATES.findIndex((p) => p.id === plate.id);
        onChangePlate(LOOKBOOK_PLATES[(idx + 1) % LOOKBOOK_PLATES.length]);
      }
      if (e.key === 'ArrowLeft') {
        const idx = LOOKBOOK_PLATES.findIndex((p) => p.id === plate.id);
        onChangePlate(LOOKBOOK_PLATES[(idx - 1 + LOOKBOOK_PLATES.length) % LOOKBOOK_PLATES.length]);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [plate, onClose, onChangePlate]);

  if (!plate) return null;

  const currentIndex = LOOKBOOK_PLATES.findIndex((p) => p.id === plate.id);
  const prevPlate =
    LOOKBOOK_PLATES[(currentIndex - 1 + LOOKBOOK_PLATES.length) % LOOKBOOK_PLATES.length];
  const nextPlate = LOOKBOOK_PLATES[(currentIndex + 1) % LOOKBOOK_PLATES.length];

  const featuredProducts = plate.featuredProductIds
    .map((id) => PRODUCTS.find((p) => p.id === id))
    .filter((p): p is Product => Boolean(p));

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-primary/80 backdrop-blur-md p-3 sm:p-6 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-label={`${plate.plateNumber} — ${plate.title}`}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="relative w-full max-w-5xl bg-surface rounded-md border border-outline-variant overflow-hidden shadow-2xl my-auto max-h-[92vh] grid grid-cols-1 lg:grid-cols-12">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close lookbook viewer"
          className="absolute top-3.5 right-3.5 z-20 w-9 h-9 rounded-full bg-surface-card/90 border border-outline-variant flex items-center justify-center text-on-surface hover:border-accent transition-colors"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Left High-Resolution Editorial Frame */}
        <div className="lg:col-span-7 relative bg-primary min-h-[300px] sm:min-h-[460px] flex items-center justify-center">
          <SafeImage
            src={plate.image}
            alt={plate.alt}
            fallbackLabel={plate.title}
            className="w-full h-full max-h-[75vh] object-cover"
          />

          {/* Plate Prev/Next Controls */}
          <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between pointer-events-none">
            <button
              type="button"
              onClick={() => onChangePlate(prevPlate)}
              aria-label="Previous lookbook plate"
              className="pointer-events-auto w-9 h-9 rounded-full bg-surface/90 border border-outline flex items-center justify-center text-on-surface hover:bg-accent hover:text-on-accent transition-colors"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <span className="px-3 py-1 rounded bg-primary/80 text-on-primary font-mono text-[11px] tabular-nums">
              {currentIndex + 1} / {LOOKBOOK_PLATES.length}
            </span>
            <button
              type="button"
              onClick={() => onChangePlate(nextPlate)}
              aria-label="Next lookbook plate"
              className="pointer-events-auto w-9 h-9 rounded-full bg-surface/90 border border-outline flex items-center justify-center text-on-surface hover:bg-accent hover:text-on-accent transition-colors"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Right Monograph & Shoppable Pieces */}
        <div className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between gap-6 overflow-y-auto bg-surface">
          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-2 text-[11px] font-label uppercase tracking-[0.16em] text-accent-bronze">
              <span>{plate.plateNumber}</span>
              <span aria-hidden="true">·</span>
              <span>{plate.season}</span>
            </div>

            <h2 className="font-headline text-[30px] leading-[36px] font-medium text-on-surface text-balance">
              {plate.title}
            </h2>

            <div className="text-[12px] text-on-surface-muted border-y border-outline-variant py-3 flex flex-col gap-1">
              <p>
                <span className="font-semibold text-on-surface">Collection:</span> {plate.collection}
              </p>
              <p>
                <span className="font-semibold text-on-surface">Direction:</span> {plate.artDirection}
              </p>
            </div>

            <p className="font-body text-[14px] leading-[23px] text-on-surface/90 text-pretty">
              {plate.stylingNote}
            </p>
          </div>

          {/* Shop This Frame */}
          <div className="flex flex-col gap-3 pt-2">
            <p className="font-label text-[11px] font-semibold uppercase tracking-[0.14em] text-on-surface-muted">
              Pieces Featured in This Frame
            </p>

            {featuredProducts.map((product) => (
              <div
                key={product.id}
                className="flex items-center gap-3 p-3 rounded-md bg-surface-card border border-outline-variant"
              >
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onSelectProduct(product);
                  }}
                  className="shrink-0"
                >
                  <SafeImage
                    src={product.image}
                    alt={product.name}
                    className="w-14 h-14 rounded object-cover"
                  />
                </button>
                <div className="flex-1 min-w-0">
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      onSelectProduct(product);
                    }}
                    className="font-title text-[13px] font-semibold text-on-surface hover:text-accent-bronze truncate block text-left"
                  >
                    {product.name}
                  </button>
                  <p className="font-body text-[12px] text-on-surface-muted tabular-nums">
                    {formatINR(product.price)}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onQuickAdd(product)}
                  className="px-3 py-2 rounded bg-primary text-on-primary font-label text-[11px] font-semibold uppercase tracking-wider hover:bg-accent hover:text-on-accent transition-colors inline-flex items-center gap-1.5 shrink-0"
                >
                  <ShoppingBag className="w-3 h-3" />
                  <span>Add</span>
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
