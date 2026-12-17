import { INSTAGRAM_LOOKS, PRODUCTS } from '../data/catalog';
import { Product } from '../types/store';
import { SafeImage } from './SafeImage';

interface InstagramSectionProps {
  onSelectProduct: (product: Product) => void;
  onNotify: (msg: string) => void;
}

export function InstagramSection({ onSelectProduct, onNotify }: InstagramSectionProps) {
  return (
    <section className="max-w-[1360px] mx-auto px-4 sm:px-8 py-14">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-9 pb-5 border-b border-outline-variant">
        <div>
          <span className="font-label text-[11px] font-semibold uppercase tracking-[0.18em] text-accent-bronze">
            06 · Journal &amp; Community · @missbling
          </span>
          <h2 className="font-headline text-[30px] leading-[36px] sm:text-[42px] sm:leading-[48px] font-medium text-on-surface mt-1.5">
            Shop Our Instagram
          </h2>
        </div>
        <button
          type="button"
          onClick={() => onNotify('Following @missbling — tag #MissBlingIndia to be featured')}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded border border-primary text-on-surface font-label text-[12px] font-medium uppercase tracking-wider hover:bg-primary hover:text-on-primary transition-colors duration-150 self-start sm:self-auto"
        >
          Follow on Instagram
        </button>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {INSTAGRAM_LOOKS.map((look) => {
          const product = PRODUCTS.find((p) => p.id === look.productId) || PRODUCTS[0];
          return (
            <button
              key={look.id}
              type="button"
              onClick={() => onSelectProduct(product)}
              className="group relative aspect-square overflow-hidden rounded-md bg-surface-container text-left"
            >
              <SafeImage
                src={look.image}
                alt={look.alt}
                fallbackLabel={look.handleTag}
                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-primary/55 opacity-0 group-hover:opacity-100 transition-opacity duration-150 flex items-center justify-center p-4">
                <span className="px-4 py-2 rounded bg-surface-card text-on-surface font-label text-[12px] font-semibold uppercase tracking-wider">
                  Shop This Look
                </span>
              </div>
            </button>
          );
        })}
      </div>
    </section>
  );
}
