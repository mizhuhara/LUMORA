export function LumoraLogo({
  theme = "light",
  showWordmark = true,
  size = "md",
}: {
  theme?: "light" | "dark";
  showWordmark?: boolean;
  size?: "sm" | "md";
}) {
  const isDark = theme === "dark";
  const boxSize = size === "sm" ? "h-8 w-8 rounded-lg" : "h-9 w-9 rounded-xl";

  return (
    <span className="inline-flex items-center gap-2.5 select-none">
      <span
        className={`relative grid place-items-center ${boxSize} ${
          isDark
            ? "bg-white text-[#0d0e12]"
            : "bg-[#0d0e12] text-white"
        }`}
      >
        <svg
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M6 4H10.5V16.5H18V20.5H6V4Z"
            fill="currentColor"
          />
          <rect x="14.5" y="10.5" width="4.5" height="4.5" rx="1" fill="#2563EB" />
        </svg>
      </span>
      {showWordmark && (
        <span
          className={`font-display text-lg font-bold tracking-[-0.04em] ${
            isDark ? "text-white" : "text-[#0d0e12]"
          }`}
        >
          lumora<span className="text-electric">.</span>
        </span>
      )}
    </span>
  );
}
