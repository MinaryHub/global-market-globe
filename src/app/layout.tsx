import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono, Noto_Sans_KR } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const notoSansKr = Noto_Sans_KR({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-noto-kr",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "ORBITAL MARKETS — 실시간 글로벌 주가 · 외환 · 원자재 3D 지구본",
  description:
    "전 세계 35개 주요 주가지수, 실시간 외환(FX), 원자재 선물, 거시 리스크 지표와 글로벌 속보를 3D 지구본에 실시간으로 시각화합니다.",
  keywords: [
    "글로벌 주가지수",
    "실시간 환율",
    "원자재 시세",
    "3D 지구본",
    "Polygon.io",
    "Finnhub",
    "Vercel",
  ],
  appleWebApp: {
    capable: true,
    statusBarStyle: "black-translucent",
    title: "Orbital Markets",
  },
  openGraph: {
    title: "ORBITAL MARKETS — 실시간 글로벌 주가 · 외환 · 원자재 3D 지구본",
    description:
      "다중 접속 Edge CDN 캐시와 3D 벡터 지구본으로 전 세계 주가·환율·원자재·속보를 한눈에 확인하세요.",
    type: "website",
    locale: "ko_KR",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
  viewportFit: "cover",
  themeColor: "#060a12",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="ko"
      className={`${inter.variable} ${notoSansKr.variable} ${jetbrainsMono.variable}`}
    >
      <body>
        {children}
        <a
          id="minary-hub-back"
          href="https://minary.studio/web/?utm_source=global-market-globe"
          rel="noopener"
          aria-label="Back to Minary Studio"
          style={{
            position: "fixed",
            left: "12px",
            bottom: "calc(12px + env(safe-area-inset-bottom, 0px))",
            zIndex: 2147483000,
            display: "inline-flex",
            alignItems: "center",
            gap: "6px",
            padding: "6px 11px",
            borderRadius: "999px",
            background: "rgba(15,20,32,.76)",
            color: "#eef2fa",
            border: "1px solid rgba(255,255,255,.18)",
            backdropFilter: "blur(8px)",
            WebkitBackdropFilter: "blur(8px)",
            font: '600 12px/1 system-ui, -apple-system, "Noto Sans KR", sans-serif',
            textDecoration: "none",
            boxShadow: "0 4px 14px rgba(0,0,0,.28)",
            opacity: 0.82,
            touchAction: "manipulation",
          }}
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={2.2}
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
            style={{ width: "13px", height: "13px", flex: "none" }}
          >
            <path d="M19 12H5" />
            <path d="m12 19-7-7 7-7" />
          </svg>
          <span>Minary Studio</span>
        </a>
      </body>
    </html>
  );
}
