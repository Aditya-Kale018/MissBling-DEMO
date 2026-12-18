export function UpiMark({ className = 'h-4 w-auto' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 84 28"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="UPI"
    >
      <path d="M8 22L16.5 6H22L13.5 22H8Z" fill="#097939" />
      <path d="M15 22L23.5 6H29L20.5 22H15Z" fill="#F37021" />
      <text
        x="33"
        y="20"
        fill="currentColor"
        fontFamily="Plus Jakarta Sans, sans-serif"
        fontWeight="700"
        fontSize="16"
        letterSpacing="0.5"
      >
        UPI
      </text>
    </svg>
  );
}

export function GooglePayLogo({ className = 'h-6 w-auto' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 28 28"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <circle cx="14" cy="14" r="13" fill="#FFFFFF" stroke="#E8E1D5" />
      <path
        d="M20.4 14.15c0-.46-.04-.9-.12-1.33H14v2.52h3.6a3.08 3.08 0 0 1-1.34 2.02v1.68h2.16c1.27-1.17 1.98-2.89 1.98-4.89Z"
        fill="#4285F4"
      />
      <path
        d="M14 20.66c1.8 0 3.31-.6 4.42-1.62l-2.16-1.68c-.6.4-1.36.64-2.26.64-1.74 0-3.22-1.17-3.75-2.75H8.02v1.73A6.66 6.66 0 0 0 14 20.66Z"
        fill="#34A853"
      />
      <path
        d="M10.25 15.25a4 4 0 0 1 0-2.5v-1.73H8.02a6.66 6.66 0 0 0 0 5.96l2.23-1.73Z"
        fill="#FBBC05"
      />
      <path
        d="M14 10c.98 0 1.86.34 2.55 1l1.91-1.91C17.3 8.01 15.8 7.34 14 7.34a6.66 6.66 0 0 0-5.98 3.68l2.23 1.73C10.78 11.17 12.26 10 14 10Z"
        fill="#EA4335"
      />
    </svg>
  );
}

export function PhonePeLogo({ className = 'h-6 w-auto' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 28 28"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <circle cx="14" cy="14" r="13" fill="#5F259F" />
      <path
        d="M10.2 9.2h7.6v1.8h-2.1v8.2h-1.9v-8.2h-2.1v3.2c0 1.7-.7 2.8-2.2 2.8-.4 0-.7-.1-1-.2l.4-1.6c.2.1.4.1.5.1.5 0 .7-.4.7-1.1V9.2h.1Zm5.5 3.6c1.4 0 2.3.9 2.3 2.3 0 1.5-.9 2.4-2.3 2.4-.5 0-1-.1-1.3-.4v-1.7c.3.3.7.5 1.1.5.5 0 .9-.4.9-1 0-.6-.4-.9-.9-.9-.4 0-.8.2-1.1.5v-1.4c.4-.2.8-.3 1.3-.3Z"
        fill="#FFFFFF"
      />
    </svg>
  );
}

export function PaytmLogo({ className = 'h-6 w-auto' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 56 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <rect x="0.5" y="0.5" width="55" height="23" rx="11.5" fill="#FFFFFF" stroke="#E8E1D5" />
      <text
        x="8"
        y="16"
        fill="#002970"
        fontFamily="Plus Jakarta Sans, sans-serif"
        fontWeight="700"
        fontSize="11.5"
      >
        Pay
      </text>
      <text
        x="29"
        y="16"
        fill="#00BAF2"
        fontFamily="Plus Jakarta Sans, sans-serif"
        fontWeight="700"
        fontSize="11.5"
      >
        tm
      </text>
    </svg>
  );
}

export function BhimLogo({ className = 'h-6 w-auto' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 28 28"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <circle cx="14" cy="14" r="13" fill="#FFFFFF" stroke="#E8E1D5" />
      <path d="M9.5 20.5L14.5 7.5H17.8L12.8 20.5H9.5Z" fill="#097939" />
      <path d="M13.2 20.5L18.2 7.5H21.2L16.2 20.5H13.2Z" fill="#F37021" />
    </svg>
  );
}

export function VisaLogo({ className = 'h-4 w-auto' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 48 16"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="Visa"
    >
      <text
        x="2"
        y="13"
        fill="currentColor"
        fontFamily="Plus Jakarta Sans, sans-serif"
        fontWeight="800"
        fontStyle="italic"
        fontSize="14"
        letterSpacing="1"
      >
        VISA
      </text>
    </svg>
  );
}

export function MastercardLogo({ className = 'h-5 w-auto' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 36 22"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="Mastercard"
    >
      <circle cx="13" cy="11" r="8.5" fill="#EB001B" />
      <circle cx="23" cy="11" r="8.5" fill="#F79E1B" fillOpacity="0.88" />
    </svg>
  );
}

export function RuPayLogo({ className = 'h-4 w-auto' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 64 20"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="RuPay"
    >
      <path d="M46 4L51 10L46 16H49.5L54.5 10L49.5 4H46Z" fill="#097939" />
      <path d="M51 4L56 10L51 16H54.5L59.5 10L54.5 4H51Z" fill="#F37021" />
      <text
        x="2"
        y="15"
        fill="currentColor"
        fontFamily="Plus Jakarta Sans, sans-serif"
        fontWeight="700"
        fontSize="13"
      >
        RuPay
      </text>
    </svg>
  );
}

export function UpiQrMatrix({ className = 'w-28 h-28' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 120 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="UPI Demo QR Code"
    >
      <rect width="120" height="120" rx="6" fill="#FFFFFF" />
      {/* Top-left finder */}
      <rect x="10" y="10" width="28" height="28" rx="3" stroke="#1C1917" strokeWidth="4" />
      <rect x="18" y="18" width="12" height="12" rx="1" fill="#1C1917" />
      {/* Top-right finder */}
      <rect x="82" y="10" width="28" height="28" rx="3" stroke="#1C1917" strokeWidth="4" />
      <rect x="90" y="18" width="12" height="12" rx="1" fill="#1C1917" />
      {/* Bottom-left finder */}
      <rect x="10" y="82" width="28" height="28" rx="3" stroke="#1C1917" strokeWidth="4" />
      <rect x="18" y="90" width="12" height="12" rx="1" fill="#1C1917" />

      {/* Crisp QR data modules */}
      <rect x="46" y="10" width="6" height="6" fill="#1C1917" />
      <rect x="58" y="10" width="6" height="6" fill="#1C1917" />
      <rect x="70" y="10" width="6" height="6" fill="#1C1917" />
      <rect x="52" y="18" width="6" height="6" fill="#1C1917" />
      <rect x="64" y="18" width="12" height="6" fill="#1C1917" />
      <rect x="46" y="26" width="12" height="6" fill="#1C1917" />
      <rect x="64" y="26" width="6" height="6" fill="#1C1917" />
      <rect x="46" y="34" width="6" height="6" fill="#1C1917" />
      <rect x="58" y="34" width="18" height="6" fill="#1C1917" />

      <rect x="10" y="46" width="6" height="12" fill="#1C1917" />
      <rect x="22" y="46" width="12" height="6" fill="#1C1917" />
      <rect x="16" y="58" width="12" height="6" fill="#1C1917" />
      <rect x="34" y="52" width="6" height="12" fill="#1C1917" />
      <rect x="10" y="68" width="18" height="6" fill="#1C1917" />
      <rect x="34" y="68" width="6" height="6" fill="#1C1917" />

      <rect x="82" y="46" width="12" height="6" fill="#1C1917" />
      <rect x="100" y="46" width="10" height="6" fill="#1C1917" />
      <rect x="88" y="56" width="12" height="6" fill="#1C1917" />
      <rect x="82" y="68" width="6" height="12" fill="#1C1917" />
      <rect x="94" y="68" width="16" height="6" fill="#1C1917" />

      <rect x="46" y="82" width="12" height="6" fill="#1C1917" />
      <rect x="64" y="82" width="6" height="12" fill="#1C1917" />
      <rect x="76" y="82" width="12" height="6" fill="#1C1917" />
      <rect x="94" y="82" width="16" height="6" fill="#1C1917" />
      <rect x="46" y="94" width="6" height="16" fill="#1C1917" />
      <rect x="58" y="98" width="18" height="6" fill="#1C1917" />
      <rect x="82" y="94" width="12" height="6" fill="#1C1917" />
      <rect x="100" y="94" width="10" height="16" fill="#1C1917" />
      <rect x="68" y="106" width="16" height="4" fill="#1C1917" />

      {/* Center Jewel Demo Gold Medallion + UPI Accent */}
      <rect x="44" y="44" width="32" height="32" rx="6" fill="#FAF8F5" stroke="#B89655" strokeWidth="2" />
      <path d="M53 66L58.5 54H62L56.5 66H53Z" fill="#097939" />
      <path d="M58 66L63.5 54H67L61.5 66H58Z" fill="#F37021" />
    </svg>
  );
}
