import { CategoryDivision, CustomerReview, InstagramLook, OrderRecord, Product } from '../types/store';

export const HERO_IMAGE =
  'https://lh3.googleusercontent.com/aida/ALJJyrDSxSkDk3BTPQCZBS2nkhxDiRV2tyzOc4yKfTCI_npBv50AR0N02TNzHGcNHjjTV8AR2yM9Woymhc2vOIy701Vio5EfzPtkhbz54u93OOuA1It5k-dW5Sj8VqwhKkCNejGN5GkMq42TAiJU7hNJBwxaq-GS_u_lfLNZ7ZJQ54lT-cBjgjHVMsxZXedDxsMsT353TH79vGVXs8CHMj6iUw7bOZYAF85fHCbaAEVmS9ROmbmzK_gTcTOg';

export const STORY_IMAGE =
  'https://lh3.googleusercontent.com/aida/ALJJyrDLzfYA-qQl5unpjVxgKNiso0vAWDWahN6aOODMvHj8VDVsQwp1QWDMtJeK_q7JyAdufI3XPN-rfjW0lX4Z9YBETRLOXroyvb_w9xF9Sus-Ff-qfK-kZg6VowXLtDfUYXr2WRXeAlWqSig64RrjIL4hxCaYYHybjthCAwvKQV-h1acUUSqBxJPBI2pwBEP0sVP-ZxH4_HFwNkAFbS6JBXYWtgVvDrwYjh9xHxiGGwjbXiRRpqNeeRS-_cy9uQ';

export const CATEGORY_DIVISIONS: CategoryDivision[] = [
  {
    id: 'Earrings',
    title: 'Earrings',
    subtitle: '100+ Styles',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrA0Pu6m2ImKYAJqZvxbCAleHsXyg1zRnnOh0mKTcaNKdbpnFm2yN-uzy5cXyxkT47LAreaZHgYJGId0sbXqfHlE6Qz2Dog25ysZDfwg-ZaQA__RscItOmAy-3f0KWbXbK3nVw9thGdeWnKftYJEIKSEpNoGZ1VjEg0-AKYEg5KItVAfE4bJOtioVV3TIXIGoVTuYc46QyvPrmvyxeKQWBgC41bocd-xQFpGjIKrGqJxREE7Qn7I',
    alt: '18K gold-plated pearl drop earrings',
  },
  {
    id: 'Rings',
    title: 'Rings',
    subtitle: '100+ Styles',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrCXgBrVt3QFKqB5kCjmSU8Jd4gtsGMFoUmYorLGnkgM4cFOoJEwMNSJKD0giqz2Pn1Gbc7-TBEul7Wdkkh38gkHd58O_1_sBsGEQlXXOiDm1KSYOFbRnj8cAo8r3Phx1z_LZ4Xm-1DFCHgEz0pAnS8zH-T3tivEKZb4CoMqVVq6mHO9480BJ6MBcwGUrVe21orqHNnqJ_NOM8iBbRo8J7jmH3xYbtFVZnBtFjCBuXqWHYgL',
    alt: 'Minimalist stacked gold-plated rings',
  },
  {
    id: 'Neck Pieces',
    title: 'Neck Pieces',
    subtitle: '100+ Styles',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrCiOP1wF8tMqVFPzb23cLDLOZHAjHGBLtXHhduBfgJs7KZWtnnfMD2IcgaEZxgzYvbI8RkBDm-uQGBs-2Bykre0zEjkOOCYRU6wGx8ARnXv_pdsl76ik4XPjFKlyMQn6vJwYuyqBrcIkADGTDSlE2fMrUzC0LLLV14Dm61EjQdNLgtYvlAMt17mSwGkT959FULr7zzcXOW3f0Jva8O0nrjWUwlKAamh-_zY2OQ0GKYd1Znzr83WuWYB',
    alt: 'Layered gold-plated herringbone necklace',
  },
  {
    id: 'Hair Accessories',
    title: 'Hair Accessories',
    subtitle: '100+ Styles',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrA1xi93_VOdnhj2B0hVtTIVBqC335MvnzCpdzWpHeGqlNg34pYk-qBj-PG73llJxnjqAFecFLUSsUZNR-hvhVeHvUlI5escDIHEiTgfnX7wsa48uiqZTh9_gJDtcY8MOAJOsCNUE4igsb9crjAphBs9d1Co0ctx4F8DcZNZBjCc23YOiQ6ospSbJHMnFQrYtIcLXaVeAWjEZ9OD5ciWzJhgV0-32oYUqcpvCDb4QYYw9w',
    alt: 'Sculpted brushed gold hair claw clip',
  },
];

export const PRODUCTS: Product[] = [
  {
    id: 'seoul-pearl-drop-earrings',
    name: 'Seoul Pearl Drop Earrings',
    category: 'Earrings',
    price: 1499,
    originalPrice: 1899,
    rating: 4.9,
    reviewCount: 168,
    newestRank: 8,
    badge: 'Bestseller',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrAcqhWBv2HdHNbCF-K-2fNcs9ESkV7tOeaJBBdq7LAFzpz35sbU4V0-onDsuy5yIwsSUeOWU6nPJs5KPci73zFA19XSw1y4VdIsmWWqF-sXbS6zPaKX4Jyt5nl88oId9cu0BR0d9eXcqY4jAbW7S2pyVTBv7jlk82I-nzpLIupaIKiikF_64ZGwP_96p6ERs4UT8Gz7MiJ_tKthKr9LXWf3hgZXOPRT0ccO_I3p0eVPMH7T-Ranit2u',
    alt: 'Seoul Pearl Drop Earrings',
    finishes: [
      { name: '18K Gold Plated', swatchHex: '#B89655', borderHex: '#1C1917' },
      { name: 'Freshwater Pearl', swatchHex: '#F3EFE9', borderHex: '#D8CFC2' },
    ],
    shortDescription:
      'Lustrous baroque freshwater pearls suspended from delicate 18K gold-plated Korean stud hoops. Feather-light for all-day festive and workwear elegance.',
    craftDetails: [
      '18K PVD gold plating over surgical-grade 316L stainless steel',
      'Anti-tarnish, waterproof & sweat-resistant seal for humid climates',
      'Nickel-free & hypoallergenic titanium posts',
    ],
    material: '316L Stainless Steel + Baroque Freshwater Pearl',
    weight: '4.2g per pair',
    inStock: true,
    isTrendingGrid: true,
  },
  {
    id: 'sona-sculpted-hoops',
    name: 'Sona Sculpted Hoops',
    category: 'Earrings',
    price: 1299,
    originalPrice: 1599,
    rating: 4.8,
    reviewCount: 98,
    newestRank: 6,
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrAxdJuZZUh7Uui64ZjRKeTMHXdEQQEy_vBe61aj_sNhA6r0TCPSZgNMmt_p2PF_LQgEqW7BpmwE8aOwCIHs29UYPFd3AaEscn5N8PC4VsfcyWJSVCURYdOzGarmET7YYeYIVRc0l__M2DKiauDXwKYeQbFko7IevrYbYg3GpbGjvTriQ3T7sbBtpMOrpWQymJny617XM7yEPpBSyBs1EiZZ1xZS9gH4hg0aVy0JOLn3O-oWbA',
    alt: 'Sona Sculpted Croissant Hoops',
    finishes: [
      { name: '18K Gold Plated', swatchHex: '#B89655', borderHex: '#1C1917' },
      { name: 'Rhodium Silver', swatchHex: '#D8CFC2', borderHex: '#E8E1D5' },
    ],
    shortDescription:
      'Hollow-core sculpted croissant hoops designed in Seoul for effortless everyday volume without pulling on the earlobe.',
    craftDetails: [
      'Hollow-cast architectural silhouette for zero ear fatigue',
      'Mirror-polish 18K gold electroplating with protective lacquer',
      'Secure click-clasp hinge tested for 5,000+ wears',
    ],
    material: 'Recycled Brass Core, 18K Gold Vermeil',
    weight: '5.6g per pair',
    inStock: true,
    isTrendingGrid: true,
  },
  {
    id: 'tara-emerald-solitaire-ring',
    name: 'Tara Emerald Solitaire Ring',
    category: 'Rings',
    price: 1199,
    originalPrice: 1499,
    rating: 4.9,
    reviewCount: 74,
    newestRank: 7,
    badge: 'New',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrDgvZfaJ_bXzHEQ-bm6ls8L3d7CAkQs_s6_jLyZjyi0ujiX4phs60OmiVQhvG8_jEqJ10EFVVITFc0VZMbA6rBKe5InkHQjV-3RGnQv3BcVU_EOna43gHexkqBsa5739A6htyJo7k9CL0l8hyl-Rjuvu1ifFsu6ri1jCcR1iulk2XHiJP-_HPfVxfCM8BJA9N5KG6lcnLu08ULduokb79T_cJ8XNXv5pGl_31HS8jNf9kUZtxbsvycBV9PmLyw',
    alt: 'Tara Emerald Solitaire Ring',
    finishes: [
      { name: '18K Gold Plated', swatchHex: '#B89655', borderHex: '#1C1917' },
      { name: 'Rose Gold', swatchHex: '#C5A287', borderHex: '#D8CFC2' },
    ],
    sizes: ['IN 10 (US 5.5)', 'IN 12 (US 6)', 'IN 14 (US 7)', 'IN 16 (US 8)', 'Adjustable'],
    shortDescription:
      'An understated emerald-cut AAAAA cubic zirconia solitaire framed in a razor-slim 18K gold band, engineered for crisp solo wear or ring stacking.',
    craftDetails: [
      'Hand-set emerald-cut AAAAA-grade cubic zirconia',
      'Scratch-resistant PVD 18K gold coating',
      'Comfort-fit rounded inner band',
    ],
    material: '316L Titanium Steel, AAAAA Zirconia',
    weight: '2.8g',
    inStock: true,
    isTrendingGrid: true,
  },
  {
    id: 'aurelia-two-tier-necklace',
    name: 'Aurelia Two-Tier Necklace',
    category: 'Neck Pieces',
    price: 2299,
    originalPrice: 2799,
    rating: 5.0,
    reviewCount: 119,
    newestRank: 5,
    badge: 'Bestseller',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrAs5UdxCpyu8n8AL5-iUSJOxekriuhbTo86Tq8gqwLv6tel5Cdp5PfvvinRtq5geyqskoxPNyZNVK1H1hU6gEShfXBEN1tTN-ZhPd60WKi9QOwfOu21XGpPEU0vD4Zl6F1n_W5iQ7f-acqJguKChYBavUZplBz3mOHR_U9l09dTJ_wo4qP5C0woCd6Fw-V4Bv0eXnjL0fRFdXbdVNnq1ZHYNgrOwLcbdooUX3XCwI7eoXTPY8oLTC6h8o8DRRzonw',
    alt: 'Aurelia Two-Tier Coin Necklace',
    finishes: [
      { name: '18K Gold Plated', swatchHex: '#B89655', borderHex: '#1C1917' },
      { name: 'Rhodium Silver', swatchHex: '#D8CFC2', borderHex: '#E8E1D5' },
    ],
    sizes: ['16" + 2" Extender', '18" + 2" Extender'],
    shortDescription:
      'Pre-layered herringbone snake chain paired with a sculpted satin-finish medallion coin—designed to sit cleanly at the collarbone without tangling.',
    craftDetails: [
      'Dual-chain single-clasp design prevents mid-day tangling',
      'Sweat-proof and perfume-safe anti-tarnish sealing',
      '2-inch custom extender with Miss Bling tag',
    ],
    material: '316L Stainless Steel, 18K Gold PVD',
    weight: '9.4g',
    inStock: true,
    isTrendingGrid: true,
  },
  {
    id: 'minimalist-ribbon-claw-clip',
    name: 'Minimalist Ribbon Claw Clip',
    category: 'Hair Accessories',
    price: 699,
    originalPrice: 899,
    rating: 4.9,
    reviewCount: 94,
    newestRank: 4,
    badge: 'Seoul Drop',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrD-xJcovpGgKXjFwOS1NKeP2q56ad0Y6oM6xIT2zvirMJ418h_X9_bdyFIR7qHcVb5SlADT5Ox7BVwWeR5S8pZf093q1jtFFZDt79IEFLOfzdHXeVBpBySLSuu54WGH5F9KlzqyiAO6CDEfQgGWC8JWxllXnSgkPhmvy6xx3wDmkujVl1Mojf9Ulbd92zXj1Fn95M2LWKF2NDOpFvZ0G0s2a64JNqp4miwgVFEocpwRBmV9MShuaHOIoA',
    alt: 'Minimalist Ribbon Claw Clip',
    finishes: [
      { name: 'Brushed Champagne Gold', swatchHex: '#B89655', borderHex: '#1C1917' },
      { name: 'Matte Ivory', swatchHex: '#F3EFE9', borderHex: '#D8CFC2' },
    ],
    shortDescription:
      'Signature Hannam-dong ribbon metal hair claw crafted from solid zinc alloy with a high-tension spring that holds thick or fine hair securely all day.',
    craftDetails: [
      'High-tension dual-coil spring grips medium to thick hair effortlessly',
      'Smooth rounded teeth protect hair cuticles from snagging',
      'Satin champagne-gold finish resists fading',
    ],
    material: 'Brushed Alloy, 18K Champagne Gold Finish',
    weight: '28g',
    inStock: true,
    isTrendingGrid: true,
  },
  {
    id: 'hana-bow-studs',
    name: 'Hana Bow Studs',
    category: 'Earrings',
    price: 899,
    originalPrice: 1199,
    rating: 4.9,
    reviewCount: 112,
    newestRank: 3,
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrC7GMYNnaaHQsX8aPnIjSPfGf_2siJ5ymCfg7at6sFZsx3SVFNnJ7w4stqt96vzWgYnz0-HlI6RLzdnDDon0OGQBOAQgwgfzOFXpFxfwyGBtZ-Uz9yU0fPARIx16ADvjbBD1c_Zp7njLDrz4c9tQjaYKSvUnQCLDBDh69lT9lw2f3v-3oQvupCxJmmffcyP9VZlGWRbjrjceyudu9KL0jBzmkBshxYNtEtQTTfBUV2J6CC8yt31ghnK',
    alt: 'Hana Minimalist Bow Studs',
    finishes: [
      { name: '18K Gold Plated', swatchHex: '#B89655', borderHex: '#1C1917' },
      { name: 'Rose Gold', swatchHex: '#C5A287', borderHex: '#D8CFC2' },
    ],
    shortDescription:
      'Delicate hand-knotted ribbon studs with subtle micro-pavé shimmer—a refined Korean coquette accent built for daily wear.',
    craftDetails: [
      'Micro-pavé cubic zirconia accents set under magnification',
      'Ultra-lightweight flat-back comfort post',
      'Water-resistant 18K gold finish',
    ],
    material: 'Sterling Silver Post, 18K Gold Plating',
    weight: '2.1g per pair',
    inStock: true,
    isTrendingGrid: true,
  },
  {
    id: 'zoya-sculpted-cuff',
    name: 'Zoya Sculpted Cuff',
    category: 'Rings',
    price: 1599,
    originalPrice: 1999,
    rating: 4.8,
    reviewCount: 53,
    newestRank: 2,
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrCALpRyJB692qIotxvL0BmCuRZgi3_eaR7cUYxABBJtCCORqF75ULZs-Xav-HRtMd-ugoPEbcPE2UJItRUf-B_p909jj4LrXCy0bwpepYbezyYNwaND59q4Fhg7OgpmnjZPekZURDfX4WEeHiQA13-2cEXpaykk8iV1GPwAkmqOPt917GhIkS8_nLfOthXJctsgmNFQa6vWgomwcj_CezD9PX_4jLBYg46OH1ogMscJ95Xjuhg',
    alt: 'Zoya Sculpted Cuff',
    finishes: [
      { name: '18K Gold Plated', swatchHex: '#B89655', borderHex: '#1C1917' },
      { name: 'Rhodium Silver', swatchHex: '#D8CFC2', borderHex: '#E8E1D5' },
    ],
    sizes: ['One Size (Adjustable)', 'Petite Wrist'],
    shortDescription:
      'Fluid organic curves cast in high-shine 18K gold plating. Designed to slip gracefully over bare wrists or tailored blazer cuffs.',
    craftDetails: [
      'Ergonomic open-cuff architecture for quick slip-on fit',
      'Anti-tarnish nano-ceramic protective coating',
      'Presented in a keepsake linen jewellery pouch',
    ],
    material: '316L Stainless Steel, 18K Gold PVD',
    weight: '16.5g',
    inStock: true,
    isTrendingGrid: true,
  },
  {
    id: 'sora-pearl-choker',
    name: 'Sora Pearl Choker',
    category: 'Neck Pieces',
    price: 2999,
    originalPrice: 3499,
    rating: 5.0,
    reviewCount: 64,
    newestRank: 1,
    badge: 'Evening Edit',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrD6UIlwRgV6pqHi92W9NQGbZROcXPCXK2eQR6WDoReWZSfbg6-roYsrDK1nayPOYD1io8iwOYEvI_usvCJB22TgoqfFUzCS4gle71fbSerx0O7O-DX3hNruIBDZs58j3NfbE5c2njG8PJGtH9ipBcTmGJtq_MggfpDZovu3CXecNg-VFT9sfDkR9TYuQt9vgJjrCcbcsMQ0T0l_LGGVKTS9Dv2L2wHKDTCQfEXxKa_o72rkm5w',
    alt: 'Sora Pearl & Gold Choker',
    finishes: [
      { name: '18K Gold Plated', swatchHex: '#B89655', borderHex: '#1C1917' },
      { name: 'Freshwater Pearl', swatchHex: '#F3EFE9', borderHex: '#D8CFC2' },
    ],
    sizes: ['14" + 2" Extender', '16" + 2" Extender'],
    shortDescription:
      'Hand-strung luminous rice pearls meeting sculpted 18K gold-plated toggle links—our signature evening statement for modern bridal trousseaus and cocktail silhouettes.',
    craftDetails: [
      'Hand-knotted natural freshwater rice pearls on silk-nylon thread',
      'Custom architectural T-bar clasp in 18K gold plating',
      'Tarnish-resistant clasp and spacer beads',
    ],
    material: 'Freshwater Pearls + 18K Gold Plated Brass',
    weight: '18.2g',
    inStock: true,
    isTrendingGrid: true,
  },
  {
    id: 'noor-crescent-chandbali',
    name: 'Noor Crescent Chandbali',
    category: 'Earrings',
    price: 1899,
    originalPrice: 2299,
    rating: 4.9,
    reviewCount: 142,
    newestRank: 9,
    badge: 'Heritage Edit',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrAGemWJTNWrFmDunAH25CAp7y1uhEVhla-knX8dAvJOHEeMXdaE0wqyV8KH4zIxAIFmr9r4dVUEJSpDA81tizKGFqiuRjWd_EPF33ifRsAXBsdk3xsNCh6_im16sqQnMENXWMQeY9uNwsoN2rPqGjD13ygwXkXG8EiACkbQCyQeBNE0sPVCsW-gkifIskWAovASkXTKHhVS3qQjrrZhRAnSuhDkPKai5BGipMv1hAgrvPC13ixesU6Q',
    alt: 'Noor Crescent Chandbali',
    finishes: [
      { name: 'Champagne Gold', swatchHex: '#B89655', borderHex: '#1C1917' },
      { name: 'Antique Bronze', swatchHex: '#9A7B47', borderHex: '#1C1917' },
    ],
    shortDescription:
      'Where Indian festive heritage meets Seoul restraint—delicate crescent drops accented with micro-pearls and feather-light balance.',
    craftDetails: [
      'Ultra-lightweight architectural casting for 8+ hour comfort',
      '18K champagne gold plating with anti-tarnish protection',
      'Hypoallergenic posts with cushioned disc backs',
    ],
    material: 'Gold-Plated Brass & Micro Pearls',
    weight: '6.8g per pair',
    inStock: true,
    isTrendingGrid: false,
  },
];

export const CUSTOMER_REVIEWS: CustomerReview[] = [
  {
    id: 'rev-1',
    author: 'Ananya S.',
    city: 'Mumbai',
    rating: 5,
    quote:
      'Feather-light on the ears even after an eight-hour Diwali dinner. The champagne gold tone looks indistinguishable from fine gold.',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrDLSP-u3mheaPeb2kGVDvns4XUDzXZH3I6jngbZw8W3YvSeMld_frO5QA_eaOVfu5QrCdwhepEid85UZIaSrtRnxVPUicF2UsVhw60QnlYNwWuxgPW5U51Nu1Mzpvk_uGHLQgd_VvcDNtXyKGzJbihlUSqPdJtQw5Ur8_Tzxs2m_l4t00tZ6O4wCD6nLIMG29eZVdkVMZxdTvmlyGe7rP42w41KiCxS7vvNtw_CkvHoziPwLSRG',
    alt: 'Ananya S. wearing Noor Chandbali earrings',
    productId: 'noor-crescent-chandbali',
  },
  {
    id: 'rev-2',
    author: 'Rhea Kapoor',
    city: 'New Delhi',
    rating: 5,
    quote:
      'I wear the Tara Solitaire Ring and Zoya Cuff to work every day. Zero tarnishing even in humid weather, and the packaging felt so thoughtful.',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrBNiF7OiKSTQSrzaB4ZaWMSwsffSGD_6LVsjT4tFz-La6bFH9Jdvsa2e9eT_0SBnUovvDzQNpY8JqQzInSReybn5yH1jOFumcUwil4RzoWH80k-hxsxjlqw5Qx4FgjldItf-HxV6DTuj_jlYcMSLGkvroJN99-IJvxujTPh83mIqlEm2yXk7Iqktp6LXhXYYHGhKeltOM-MC7R4UltXpkb92-imywnpTJa8ltS6jGfx4OLt1JGN',
    alt: 'Rhea Kapoor wearing Miss Bling stacked rings and cuff',
    productId: 'tara-emerald-solitaire-ring',
  },
  {
    id: 'rev-3',
    author: 'Meera Nair',
    city: 'Bengaluru',
    rating: 5,
    quote:
      'Ordered on Tuesday and received it in Bengaluru by Thursday with live WhatsApp updates. Pairs effortlessly with both sarees and blazers.',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrDgM1MQHU91wiw3MEoV080ihp5Q485wRGX4QO3en3JW-m-9M73bdWSiZVNCrbPFu6-bfq1piFyKOHxtISimSOJmx7kNbha4nKF5ejUdjaW2Kpb3nROhKsY3h5ekTl371-sxnQKzpRCEmvHC1wrKmD9aywAr1m9Lw6XQRucr2QxXnECBNsWHk-73EaBm9ntLtZ43DXZOZ9W_BeG2dZVrcn5dOQ8tUNORi50gaVA3D4htWEGSXuGf',
    alt: 'Meera Nair wearing Aurelia Layered Necklace',
    productId: 'aurelia-two-tier-necklace',
  },
];

export const INSTAGRAM_LOOKS: InstagramLook[] = [
  {
    id: 'ig-1',
    image: CATEGORY_DIVISIONS[0].image,
    alt: 'Instagram look — Pearl drop earrings',
    productId: 'seoul-pearl-drop-earrings',
    handleTag: '@missbling · Seoul Pearl Drop',
  },
  {
    id: 'ig-2',
    image: CATEGORY_DIVISIONS[2].image,
    alt: 'Instagram look — Layered necklace',
    productId: 'aurelia-two-tier-necklace',
    handleTag: '@missbling · Aurelia Layered Chain',
  },
  {
    id: 'ig-3',
    image: CATEGORY_DIVISIONS[1].image,
    alt: 'Instagram look — Stacked rings',
    productId: 'tara-emerald-solitaire-ring',
    handleTag: '@missbling · Tara Solitaire Ring',
  },
  {
    id: 'ig-4',
    image: CATEGORY_DIVISIONS[3].image,
    alt: 'Instagram look — Gold hair claw',
    productId: 'minimalist-ribbon-claw-clip',
    handleTag: '@missbling · Ribbon Claw Clip',
  },
];

export const DEFAULT_RECENTLY_VIEWED_IDS: string[] = [
  'seoul-pearl-drop-earrings',
  'minimalist-ribbon-claw-clip',
  'hana-bow-studs',
  'tara-emerald-solitaire-ring',
];

export const INITIAL_CART_ITEMS: {
  productId: string;
  finish: string;
  qty: number;
}[] = [
  { productId: 'noor-crescent-chandbali', finish: 'Champagne Gold', qty: 1 },
  { productId: 'aurelia-two-tier-necklace', finish: '18K Gold Plated', qty: 1 },
];

export const INITIAL_WISHLIST_IDS: string[] = [
  'seoul-pearl-drop-earrings',
  'tara-emerald-solitaire-ring',
];

export const DEMO_ORDERS: OrderRecord[] = [
  {
    orderId: 'MB-2026-8419',
    createdAt: '2026-12-15T10:30:00.000Z',
    customerName: 'Ananya Sharma',
    phone: '+91 98204 51290',
    email: 'ananya.sharma@example.in',
    address: '402, Sea Breeze Apartments, Pali Hill, Bandra West',
    city: 'Mumbai',
    state: 'Maharashtra',
    pincode: '400050',
    deliveryMethod: 'express',
    paymentMethod: 'UPI',
    paymentDetail: 'ananya@okhdfcbank',
    items: [
      {
        productId: 'noor-crescent-chandbali',
        name: 'Noor Crescent Chandbali',
        category: 'Earrings',
        price: 1899,
        image:
          'https://lh3.googleusercontent.com/aida/ALJJyrAGemWJTNWrFmDunAH25CAp7y1uhEVhla-knX8dAvJOHEeMXdaE0wqyV8KH4zIxAIFmr9r4dVUEJSpDA81tizKGFqiuRjWd_EPF33ifRsAXBsdk3xsNCh6_im16sqQnMENXWMQeY9uNwsoN2rPqGjD13ygwXkXG8EiACkbQCyQeBNE0sPVCsW-gkifIskWAovASkXTKHhVS3qQjrrZhRAnSuhDkPKai5BGipMv1hAgrvPC13ixesU6Q',
        finish: 'Champagne Gold',
        qty: 1,
      },
      {
        productId: 'minimalist-ribbon-claw-clip',
        name: 'Minimalist Ribbon Claw Clip',
        category: 'Hair Accessories',
        price: 699,
        image:
          'https://lh3.googleusercontent.com/aida/ALJJyrD-xJcovpGgKXjFwOS1NKeP2q56ad0Y6oM6xIT2zvirMJ418h_X9_bdyFIR7qHcVb5SlADT5Ox7BVwWeR5S8pZf093q1jtFFZDt79IEFLOfzdHXeVBpBySLSuu54WGH5F9KlzqyiAO6CDEfQgGWC8JWxllXnSgkPhmvy6xx3wDmkujVl1Mojf9Ulbd92zXj1Fn95M2LWKF2NDOpFvZ0G0s2a64JNqp4miwgVFEocpwRBmV9MShuaHOIoA',
        finish: 'Brushed Champagne Gold',
        qty: 1,
      },
    ],
    subtotal: 2598,
    discount: 0,
    shippingFee: 0,
    codFee: 0,
    giftWrap: true,
    giftMessage: 'Happy Anniversary! Shine bright.',
    total: 2598,
    stage: 'In Transit',
    estimatedDelivery: 'Arriving tomorrow by 7:00 PM',
    whatsappUpdates: true,
  },
];

export const PROMO_CODES: Record<string, { type: 'percent' | 'flat'; value: number; minOrder: number; label: string }> = {
  SEOUL10: { type: 'percent', value: 10, minOrder: 999, label: '10% off Seoul Edit' },
  BLING500: { type: 'flat', value: 500, minOrder: 2499, label: '₹500 off orders ₹2,499+' },
  FESTIVE15: { type: 'percent', value: 15, minOrder: 2999, label: '15% off Festive Edit' },
};

export function formatINR(amount: number): string {
  return '₹' + Math.round(amount).toLocaleString('en-IN');
}

import type { LookbookPlate } from '../types/store';

export const LOOKBOOK_PLATES: LookbookPlate[] = [
  {
    id: 'plate-01',
    plateNumber: 'Plate 01',
    title: 'Crescent Heritage in Warm Gold',
    collection: 'Seoul–Mumbai Festive Edit',
    season: 'Autumn / Winter 2026',
    artDirection: 'Seoul Atelier · Shot in Bandra, Mumbai',
    stylingNote:
      'Sculpted architectural curves meet feather-light balance. Styled against raw linen and warm champagne highlights for an effortless transition from sunlit brunches to evening celebrations.',
    image: HERO_IMAGE,
    alt: 'Editorial portrait featuring 18K gold-plated crescent earrings and layered necklace',
    featuredProductIds: ['noor-crescent-chandbali', 'aurelia-two-tier-necklace'],
  },
  {
    id: 'plate-02',
    plateNumber: 'Plate 02',
    title: 'Hannam Baroque Pearl Study',
    collection: 'Seoul Pearl Series',
    season: 'Capsule Edition',
    artDirection: '316L Titanium & Freshwater Pearl',
    stylingNote:
      'Organic baroque pearls suspended from mirror-polished 18K gold links—celebrating natural irregularity and luminous skin-tone warmth.',
    image: CATEGORY_DIVISIONS[0].image,
    alt: '18K gold-plated pearl drop earrings editorial still life',
    featuredProductIds: ['seoul-pearl-drop-earrings', 'hana-bow-studs'],
  },
  {
    id: 'plate-03',
    plateNumber: 'Plate 03',
    title: 'Architectural Stacking Geometry',
    collection: 'Minimalist Ring Archive',
    season: 'Core Atelier',
    artDirection: 'Micro-Set AAAAA Zirconia',
    stylingNote:
      'Razor-thin bands paired with an emerald-cut solitaire and fluid sculptural cuff—engineered to layer without bulk.',
    image: CATEGORY_DIVISIONS[1].image,
    alt: 'Minimalist stacked gold-plated rings editorial frame',
    featuredProductIds: ['tara-emerald-solitaire-ring', 'zoya-sculpted-cuff'],
  },
  {
    id: 'plate-04',
    plateNumber: 'Plate 04',
    title: 'Collarbone Herringbone Cadence',
    collection: 'Layered Neckwear',
    season: 'Signature Series',
    artDirection: 'Tangle-Free Dual Clasp',
    stylingNote:
      'Liquid-smooth herringbone links draped beside a satin-finish coin medallion—crafted to frame open collars and silk drapes.',
    image: CATEGORY_DIVISIONS[2].image,
    alt: 'Layered gold-plated herringbone necklace editorial portrait',
    featuredProductIds: ['aurelia-two-tier-necklace', 'sora-pearl-choker'],
  },
  {
    id: 'plate-05',
    plateNumber: 'Plate 05',
    title: 'Brushed Brass Hair Architecture',
    collection: 'Sculptural Hairware',
    season: 'Seoul Street Edit',
    artDirection: 'High-Tension Alloy Casting',
    stylingNote:
      'Fluid ribbon silhouettes cast in brushed champagne brass to elevate everyday updos with gallery-grade restraint.',
    image: CATEGORY_DIVISIONS[3].image,
    alt: 'Sculpted brushed gold hair claw clip editorial close-up',
    featuredProductIds: ['minimalist-ribbon-claw-clip'],
  },
];
