import { ImageResponse } from "next/og";

export function brandIcon(size: number) {
  return new ImageResponse(
    (
      <div style={{ width: size, height: size, display: "flex", background: "#0f1730", borderRadius: size * 0.22 }}>
        <svg width={size} height={size} viewBox="0 0 64 64">
          <path d="M32 9 57 21 32 33 7 21Z" fill="#d1aa3a" />
          <path d="M20 27l12 6 12-6v8l-12 6-12-6Z" fill="#faf6eb" />
          <path d="M23.5 38v14.5H46" fill="none" stroke="#d1aa3a" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M52 23.5V36" stroke="#faf6eb" strokeWidth="3.5" strokeLinecap="round" />
          <circle cx="52" cy="38" r="3.2" fill="#faf6eb" />
        </svg>
      </div>
    ),
    { width: size, height: size },
  );
}
