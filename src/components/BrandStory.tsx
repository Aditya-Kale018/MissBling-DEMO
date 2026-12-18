import { ArrowRight, BookOpen } from 'lucide-react';
import { PRODUCTS, STORY_IMAGE } from '../data/catalog';
import { Product } from '../types/store';
import { SafeImage } from './SafeImage';

interface BrandStoryProps {
  onSelectProduct: (product: Product) => void;
  onOpenLookbook: () => void;
}

export function BrandStory({ onSelectProduct, onOpenLookbook }: BrandStoryProps) {
  const signaturePiece =
    PRODUCTS.find((p) => p.id === 'noor-crescent-chandbali') || PRODUCTS[0];

  return (
    <section
      id="atelier"
      className="bg-surface-card border-y border-outline-variant py-16"
    >
      <div className="max-w-[1360px] mx-auto px-4 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
        <div className="lg:col-span-7 overflow-hidden rounded-md border border-outline-variant bg-surface-container min-h-[360px]">
          <SafeImage
            src={STORY_IMAGE}
            alt="Jewel Demo Korean jewellery atelier tray"
            fallbackLabel="Jewel Demo Seoul Atelier Craftsmanship"
            className="w-full h-full max-h-[500px] object-cover transition-transform duration-500 hover:scale-105"
          />
        </div>
        <div className="lg:col-span-5 flex flex-col justify-center gap-5">
          <span className="font-label text-[11px] font-semibold uppercase tracking-[0.18em] text-accent-bronze">
            04 · Seoul Design Philosophy
          </span>
          <h2 className="font-headline text-[30px] leading-[36px] sm:text-[42px] sm:leading-[48px] font-medium text-on-surface text-balance">
            Korean Minimalism. Tailored for India.
          </h2>
          <p className="font-body text-[15px] leading-[26px] text-on-surface-muted max-w-prose text-pretty">
            From dainty Seoul-inspired pearl drops to sculptural bow clips and stackable rings,
            every Jewel Demo piece is anti-tarnish sealed for humid Indian weather and effortless
            day-to-evening sparkle.
          </p>

          <div className="grid grid-cols-3 gap-4 py-4 border-y border-outline-variant">
            <div>
              <p className="font-headline text-[26px] leading-[32px] font-semibold text-on-surface tabular-nums">
                50,000+
              </p>
              <p className="font-body text-[12px] text-on-surface-muted mt-0.5">
                Orders Delivered
              </p>
            </div>
            <div>
              <p className="font-headline text-[26px] leading-[32px] font-semibold text-on-surface tabular-nums">
                18K PVD
              </p>
              <p className="font-body text-[12px] text-on-surface-muted mt-0.5">
                Anti-Tarnish Seal
              </p>
            </div>
            <div>
              <p className="font-headline text-[26px] leading-[32px] font-semibold text-on-surface tabular-nums">
                6 Mos
              </p>
              <p className="font-body text-[12px] text-on-surface-muted mt-0.5">
                Plating Warranty
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <button
              type="button"
              onClick={() => onSelectProduct(signaturePiece)}
              className="inline-flex items-center gap-2 px-6 py-3 rounded bg-primary text-on-primary font-label text-[12px] font-semibold uppercase tracking-wider hover:bg-accent hover:text-on-accent transition-colors duration-150"
            >
              <span>Discover Signature Craft</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={onOpenLookbook}
              className="inline-flex items-center gap-2 px-5 py-3 rounded border border-outline text-on-surface font-label text-[12px] font-semibold uppercase tracking-wider hover:border-primary transition-colors duration-150"
            >
              <BookOpen className="w-4 h-4 text-accent-bronze" />
              <span>Atelier Monograph</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
