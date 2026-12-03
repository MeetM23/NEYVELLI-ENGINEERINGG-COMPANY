export default function Logo({ size = "md", showText = true, className = "" }) {
  const isLg = size === "lg";

  return (
    <span className={`inline-flex items-center gap-2.5 select-none ${className}`}>
      <svg
        viewBox="0 0 100 106"
        aria-hidden="true"
        className={isLg ? "h-24 w-auto shrink-0" : "h-10 w-auto shrink-0 sm:h-11"}
      >
        {/* Outer circular swoosh arrow */}
        <path
          d="M 76 21 L 92 24 L 80 35 L 82 28 C 67 16 42 15 26 27 C 11 39 9 60 22 72 C 36 85 62 84 77 70 C 85 62 89 51 88 40 L 82 40 C 83 49 80 58 73 65 C 60 77 38 77 27 66 C 17 56 19 40 31 31 C 44 21 65 22 77 32 L 75 26 Z"
          fill="#c8231a"
        />
        {/* Inner crescent base */}
        <path
          d="M 27 56 C 30 68 44 74 59 71 C 70 69 78 61 80 51 C 74 60 64 65 52 65 C 40 65 31 61 27 56 Z"
          fill="#c8231a"
        />
        {/* Three ascending structural bars */}
        <rect x="37" y="45" width="7" height="16" rx="1" fill="#c8231a" />
        <rect x="48" y="38" width="7" height="24" rx="1" fill="#c8231a" />
        <rect x="59" y="31" width="7" height="30" rx="1" fill="#c8231a" />
        {/* NEC stylized wordmark */}
        <text
          x="50"
          y="101"
          textAnchor="middle"
          fill="#b81d13"
          fontSize="21"
          fontWeight="800"
          letterSpacing="3"
          fontFamily="Arial, Helvetica, sans-serif"
        >
          NEC
        </text>
      </svg>

      {showText && (
        <span className="flex flex-col leading-none">
          <span
            className={`font-extrabold uppercase tracking-tight text-[#b81d13] ${
              isLg ? "text-xl sm:text-2xl" : "text-xs sm:text-sm"
            }`}
          >
            Neyveli Engineering
          </span>
          <span
            className={`font-bold uppercase tracking-wider text-neutral-700 ${
              isLg ? "mt-1 text-xs sm:text-sm" : "mt-0.5 text-[9px] sm:text-[10px]"
            }`}
          >
            Company
          </span>
        </span>
      )}
    </span>
  );
}
