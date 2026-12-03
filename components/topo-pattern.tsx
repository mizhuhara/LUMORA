export function TopoPattern({
  theme = "light",
  className = "",
}: {
  theme?: "light" | "dark";
  className?: string;
}) {
  const stroke = theme === "dark" ? "rgba(255,255,255,0.06)" : "rgba(13,14,18,0.055)";

  return (
    <svg
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 h-full w-full ${className}`}
      viewBox="0 0 1440 900"
      fill="none"
      preserveAspectRatio="xMidYMid slice"
    >
      <g stroke={stroke} strokeWidth="1.15">
        <path d="M-80 120C140 40 310 210 540 160C770 110 890 -20 1140 80C1320 152 1420 90 1540 120" />
        <path d="M-100 220C160 120 350 300 590 230C830 160 950 40 1210 150C1370 218 1450 160 1560 190" />
        <path d="M-90 340C180 250 390 420 650 330C910 240 1020 150 1280 260C1410 315 1480 270 1560 290" />
        <path d="M-70 480C210 390 410 560 690 460C970 360 1090 290 1340 400C1440 444 1500 410 1560 430" />
        <path d="M-80 630C190 540 430 690 730 590C1030 490 1140 430 1390 540C1470 576 1520 550 1570 570" />
        <path d="M-60 780C220 700 460 830 780 730C1080 636 1210 590 1440 690" />
        <ellipse cx="260" cy="240" rx="180" ry="86" transform="rotate(-14 260 240)" />
        <ellipse cx="260" cy="240" rx="115" ry="52" transform="rotate(-14 260 240)" />
        <ellipse cx="1160" cy="640" rx="220" ry="102" transform="rotate(12 1160 640)" />
        <ellipse cx="1160" cy="640" rx="140" ry="62" transform="rotate(12 1160 640)" />
      </g>
    </svg>
  );
}
