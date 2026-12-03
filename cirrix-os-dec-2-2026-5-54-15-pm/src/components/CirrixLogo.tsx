interface CirrixLogoProps {
  className?: string;
}

export function CirrixLogo({ className = 'w-44 h-44' }: CirrixLogoProps) {
  return (
    <svg
      viewBox="0 0 200 200"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Cirrix logo"
      className={className}
      style={{ filter: 'drop-shadow(0 0 36px rgba(139, 92, 246, 0.35))' }}
    >
      <defs>
        <linearGradient id="cirrix-main-grad" x1="36" y1="24" x2="164" y2="174" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#8ecbff" />
          <stop offset="55%" stopColor="#af87ff" />
          <stop offset="100%" stopColor="#8b5cf6" />
        </linearGradient>
        <linearGradient id="cirrix-inner-grad" x1="56" y1="68" x2="148" y2="160" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#d9ccff" stopOpacity="0.9" />
          <stop offset="100%" stopColor="#8b5cf6" stopOpacity="0.45" />
        </linearGradient>
      </defs>

      {/* Outer orbital cirrus ring */}
      <path
        d="M156 54C142 36 122 26 100 26C59.1309 26 26 59.1309 26 100C26 140.869 59.1309 174 100 174C129.6 174 155.1 156.6 167 131.5"
        stroke="url(#cirrix-main-grad)"
        strokeWidth="10"
        strokeLinecap="round"
      />

      {/* Arch-inspired stylized apex */}
      <path
        d="M100 46L142 140C128.5 131 114.5 126.5 100 126.5C85.5 126.5 71.5 131 58 140L100 46Z"
        stroke="url(#cirrix-main-grad)"
        strokeWidth="9"
        strokeLinejoin="round"
      />

      {/* Inner cirrus wave */}
      <path
        d="M72 114C80 105 90 100 100 100C110 100 120 105 128 114"
        stroke="url(#cirrix-inner-grad)"
        strokeWidth="7"
        strokeLinecap="round"
      />
    </svg>
  );
}
