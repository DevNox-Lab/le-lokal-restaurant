export default function WoodDivider() {
  return (
    <div className="relative h-3 w-full bg-wood/30" aria-hidden>
      <svg
        className="absolute inset-0 h-full w-full"
        preserveAspectRatio="none"
        viewBox="0 0 1200 12"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <pattern id="woodgrain" width="40" height="12" patternUnits="userSpaceOnUse">
            <rect width="40" height="12" fill="#8b5e3c" opacity="0.15" />
            <path
              d="M0 6 Q10 2 20 6 T40 6"
              stroke="#6b4423"
              strokeWidth="0.5"
              fill="none"
              opacity="0.3"
            />
          </pattern>
        </defs>
        <rect width="1200" height="12" fill="url(#woodgrain)" />
        <rect width="1200" height="12" fill="#8b5e3c" opacity="0.08" />
      </svg>
    </div>
  )
}
