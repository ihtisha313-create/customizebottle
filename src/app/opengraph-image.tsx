import { ImageResponse } from "next/og";

export const alt = "ZarVera — Your Brand. On Every Bottle.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: "68px 82px", background: "linear-gradient(120deg, #0C2852 0%, #0B497E 65%, #0369A1 100%)", color: "white", fontFamily: "Arial, sans-serif" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <svg width={64} height={64} viewBox="0 0 120 126"><path d="M63 4C38 24 13 48 10 73C6 99 23 117 49 120C78 124 101 107 105 81C108 64 101 49 92 38C98 59 90 71 77 77C66 82 53 85 44 97C48 82 63 76 74 69C89 60 88 46 79 32C71 20 65 13 63 4Z" fill="#38A9F1"/><path d="M63 4C42 28 20 51 18 75C16 95 28 108 44 114C28 101 27 87 34 75C42 61 64 61 70 48C75 36 60 25 63 4Z" fill="#7DD3FC"/><path d="M60 13C50 30 48 45 59 57C62 60 66 61 69 57C58 56 51 38 60 13Z" fill="#BAE6FD"/><path d="M47 29C37 43 32 55 39 65C44 70 51 70 57 66C44 67 37 52 47 29Z" fill="#BAE6FD"/><path d="M65 46C70 58 64 65 51 69C31 75 22 85 29 102C30 90 39 81 54 76C74 69 80 59 65 46Z" fill="#BAE6FD"/><path d="M91 44C98 67 81 79 60 87C43 94 37 105 44 116C44 102 57 96 75 89C94 82 102 68 91 44Z" fill="#BAE6FD"/><path d="M100 70C99 92 82 99 65 104C58 106 53 110 54 118C62 111 76 112 88 102C99 93 103 82 100 70Z" fill="#BAE6FD"/><path d="M76 8C75 15 70 21 72 27C74 34 83 35 87 29C92 22 83 15 76 8Z" fill="#38A9F1"/><path d="M77 13C78 18 75 23 77 26C79 29 82 28 83 26C85 22 80 17 77 13Z" fill="#BAE6FD"/><path d="M94 24C94 32 88 39 91 45C95 54 107 53 110 44C112 37 103 30 94 24Z" fill="#38A9F1"/><path d="M95 30C96 36 93 40 96 44C99 47 103 45 104 42C105 38 99 33 95 30Z" fill="#BAE6FD"/></svg>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ fontSize: 31, fontWeight: 800, letterSpacing: -1 }}>ZarVera</div>
            <div style={{ marginTop: 5, color: "#BAE6FD", fontSize: 13, fontWeight: 700, letterSpacing: 3 }}>PURE IN EVERY DROP</div>
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", maxWidth: 900 }}>
          <div style={{ fontSize: 74, lineHeight: 1.04, fontWeight: 800, letterSpacing: -4 }}>Your Brand.</div>
          <div style={{ color: "#7DD3FC", fontSize: 74, lineHeight: 1.04, fontWeight: 800, letterSpacing: -4 }}>On Every Bottle.</div>
          <div style={{ marginTop: 28, color: "#E0F2FE", fontSize: 24 }}>Customized bottled-water solutions for businesses.</div>
        </div>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", borderTop: "1px solid rgba(255,255,255,.25)", paddingTop: 20, color: "#BAE6FD", fontSize: 18 }}>
          <span>PESHAWAR · PAKISTAN</span>
          <span>MINIMUM ORDER 500 BOTTLES</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
