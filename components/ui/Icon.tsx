const PATHS = {
  search: "M10.5 18a7.5 7.5 0 1 1 0-15 7.5 7.5 0 0 1 0 15Zm5.5-2 5 5",
  download: "M12 3v12m0 0 5-5m-5 5-5-5M4 20h16",
  mail: "M3 6h18v12H3zm0 1 9 7 9-7",
  up: "M12 20V5m0 0-6 6m6-6 6 6",
  left: "M15 5l-7 7 7 7",
  right: "M9 5l7 7-7 7",
  plus: "M12 5v14M5 12h14",
  external: "M8 5h11v11M19 5 6 18",
  sun: "M12 16.5a4.5 4.5 0 1 0 0-9 4.5 4.5 0 0 0 0 9ZM12 2v2.5M12 19.500V22M4.900 4.900l1.800 1.800M17.300 17.300l1.800 1.800M2 12h2.500M19.500 12H22M4.900 19.100l1.800-1.800M17.300 6.700l1.800-1.800",
  moon: "M20 14.500A8.500 8.500 0 0 1 9.500 4 8.500 8.500 0 1 0 20 14.500Z",
  menu: "M4 8h16M4 16h16",
  code: "m8 7-5 5 5 5m8-10 5 5-5 5",
  section: "M5 5h14M5 12h14M5 19h8",
  keyboard: "M3 6h18v12H3zM7 10h.01M11 10h.01M15 10h.01M8 14h8",
} as const;
const FILLED = {
  github:
    "M12 2a10 10 0 0 0-3.160 19.490c.5.090.68-.22.68-.48v-1.700c-2.780.6-3.370-1.340-3.370-1.340-.45-1.160-1.110-1.470-1.110-1.470-.91-.62.070-.61.070-.61 1 .070 1.530 1.030 1.530 1.030.9 1.530 2.350 1.090 2.920.83.090-.65.35-1.090.63-1.340-2.220-.25-4.550-1.110-4.550-4.940 0-1.090.39-1.980 1.030-2.680-.1-.25-.45-1.270.1-2.650 0 0 .84-.27 2.750 1.020a9.560 9.560 0 0 1 5 0c1.910-1.290 2.750-1.020 2.750-1.020.55 1.380.2 2.400.1 2.650.64.7 1.030 1.590 1.030 2.680 0 3.840-2.340 4.690-4.570 4.940.36.31.68.92.68 1.850v2.740c0 .27.18.58.69.48A10 10 0 0 0 12 2Z",
  linkedin:
    "M4.500 3A1.500 1.500 0 0 0 3 4.500v15A1.500 1.500 0 0 0 4.500 21h15a1.500 1.500 0 0 0 1.500-1.500v-15A1.500 1.500 0 0 0 19.500 3h-15ZM7.200 6a1.450 1.450 0 1 1 0 2.900 1.450 1.450 0 0 1 0-2.900ZM6 10.200h2.400V18H6v-7.800Zm4 0h2.300v1.070c.4-.7 1.250-1.270 2.500-1.270 2.450 0 3.200 1.500 3.200 3.700V18h-2.400v-3.900c0-1.050-.25-1.950-1.450-1.950s-1.750.85-1.750 1.950V18H10v-7.800Z",
} as const;

export type IconName = keyof typeof PATHS | keyof typeof FILLED;

export function Icon({ name, className = "size-5" }: { name: IconName; className?: string }) {
  const filled = name in FILLED;
  return (
    <svg
      viewBox="0 0 24 24"
      className={`shrink-0 ${className}`}
      fill={filled ? "currentColor" : "none"}
      stroke={filled ? "none" : "currentColor"}
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <path d={filled ? FILLED[name as keyof typeof FILLED] : PATHS[name as keyof typeof PATHS]} />
    </svg>
  );
}
