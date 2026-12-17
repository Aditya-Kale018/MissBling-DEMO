import { ArrowUpRight } from 'lucide-react';
import { HERO_IMAGE, PRODUCTS, formatINR } from '../data/catalog';
import { Product } from '../types/store';
import { SafeImage } from './SafeImage';

interface HeroSectionProps {
  onShopNewArrivals: () => void;
  onExploreLookbook: () => void;
  onSelectProduct: (product: Product) => void;
}

export function HeroSection({
  onShopNewArrivals,
  onExploreLookbook,
  onSelectProduct,
}: HeroSectionProps) {
  const featuredHeroPiece =
    PRODUCTS.find((p) => p.id === 'noor-crescent-chandbali') || PRODUCTS[0];

  return (
    <>
      <section className="relative w-full min-h-[560px] lg:min-h-[650px] flex items-center overflow-hidden bg-primary">
        <SafeImage
          src={HERO_IMAGE}
          alt="Model wearing Miss Bling 18K gold-plated crescent earrings and layered necklace"
          fallbackLabel="Miss Bling — Seoul-Chic Demi-Fine Jewellery"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-primary/95 via-primary/82 to-primary/35" />

        <div className="relative z-10 max-w-[1360px] mx-auto w-full px-4 sm:px-8 py-16 lg:py-20 grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          {/* Editorial Headline Column */}
          <div className="lg:col-span-7 flex flex-col gap-5">
            <span className="font-label text-[11px] font-medium uppercase tracking-[0.2em] text-accent">
              Autumn / Winter Monograph · Seoul–Mumbai Atelier
            </span>
            <h1 className="font-display text-[38px] leading-[44px] sm:text-[58px] sm:leading-[64px] font-medium tracking-[-0.5px] text-on-primary text-balance">
              Seoul-Inspired Elegance.{' '}
              <em className="italic font-normal text-accent">Made to Shine.</em>
            </h1>
            <p className="font-body text-[15px] sm:text-base leading-[26px] text-on-primary/85 max-w-xl text-pretty">
              Signature Korean craftsmanship in dainty 18K gold-plated silhouettes, freshwater
              pearls, and sculptural hair accessories—curated as wearable art and delivered express
              across India.
            </p>
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button
                type="button"
                onClick={onShopNewArrivals}
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded bg-accent text-on-accent font-label text-[12px] font-semibold uppercase tracking-[0.14em] transition-colors duration-150 hover:bg-surface-card hover:text-on-surface whitespace-nowrap shrink-0"
              >
                Shop New Arrivals
              </button>
              <button
                type="button"
                onClick={onExploreLookbook}
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded border border-on-primary/65 text-on-primary font-label text-[12px] font-semibold uppercase tracking-[0.14em] transition-colors duration-150 hover:bg-on-primary/10 whitespace-nowrap shrink-0"
              >
                View Atelier Lookbook
              </button>
            </div>
          </div>

          {/* Editorial Lookbook Feature Plate (Desktop Anchor) */}
          <div className="hidden lg:flex lg:col-span-5 justify-end">
            <button
              type="button"
              onClick={() => onSelectProduct(featuredHeroPiece)}
              className="group w-72 bg-surface/95 backdrop-blur-md border border-outline/80 rounded-md p-3.5 text-left shadow-2xl transition-transform duration-200 hover:-translate-y-1"
            >
              <div className="flex items-center justify-between text-[10px] font-label uppercase tracking-[0.16em] text-on-surface-muted mb-2.5">
                <span>Featured Look · Plate 01</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-accent-bronze group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </div>
              <div className="flex items-center gap-3.5">
                <SafeImage
                  src={featuredHeroPiece.image}
                  alt={featuredHeroPiece.name}
                  className="w-16 h-16 rounded object-cover shrink-0 border border-outline-variant"
                />
                <div className="min-w-0">
                  <p className="font-headline text-[18px] leading-[22px] font-semibold text-on-surface truncate">
                    {featuredHeroPiece.name}
                  </p>
                  <p className="font-body text-[12px] text-on-surface-muted mt-0.5">
                    {featuredHeroPiece.finishes[0]?.name}
                  </p>
                  <p className="font-body text-[13px] font-semibold text-accent-bronze tabular-nums mt-1">
                    {formatINR(featuredHeroPiece.price)}
                  </p>
                </div>
              </div>
            </button>
          </div>
        </div>
      </section>

      {/* Full-Width Atelier Credentials Ribbon */}
      <div className="border-b border-outline-variant bg-surface-card">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-8 py-4 grid grid-cols-2 lg:grid-cols-4 gap-4 text-center sm:text-left">
          <div className="sm:border-r sm:border-outline-variant/80 sm:pr-4">
            <p className="font-headline text-[20px] font-semibold text-on-surface tabular-nums">
              400+ Designs
            </p>
            <p className="font-body text-[12px] text-on-surface-muted">
              Limited-run Seoul &amp; Mumbai editions
            </p>
          </div>
          <div className="lg:border-r lg:border-outline-variant/80 lg:pr-4">
            <p className="font-headline text-[20px] font-semibold text-on-surface tabular-nums">
              18K PVD Gold
            </p>
            <p className="font-body text-[12px] text-on-surface-muted">
              Waterproof &amp; anti-tarnish sealed
            </p>
          </div>
          <div className="sm:border-r sm:border-outline-variant/80 sm:pr-4">
            <p className="font-headline text-[20px] font-semibold text-on-surface tabular-nums">
              50,000+ Collectors
            </p>
            <p className="font-body text-[12px] text-on-surface-muted">
              4.9 ★ verified across 25,000+ pincodes
            </p>
          </div>
          <div>
            <p className="font-headline text-[20px] font-semibold text-on-surface tabular-nums">
              24-Hr Dispatch
            </p>
            <p className="font-body text-[12px] text-on-surface-muted">
              Insured express courier from Bandra
            </p>
          </div>
        </div>
      </div>
    </>
  );
}
