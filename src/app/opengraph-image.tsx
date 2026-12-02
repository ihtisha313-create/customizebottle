import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const alt = "ZarVera — Your Brand. On Every Bottle.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpenGraphImage() {
  const logo = await readFile(join(process.cwd(), "public", "zarvera-symbol.svg"), "utf8");
  const paths = Array.from(logo.matchAll(/<path fill="(#[0-9a-fA-F]+)" d="([^"]+)"\/>/g), (m) => ({fill:m[1],d:m[2]}));
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: "68px 82px", background: "linear-gradient(120deg, #0C2852 0%, #0B497E 65%, #0369A1 100%)", color: "white", fontFamily: "Arial, sans-serif" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <svg width={64} height={79} viewBox="0 0 416 515"><g fillRule="evenodd">{paths.map((path, index) => <path key={index} fill={path.fill} fillRule="evenodd" d={path.d}/>)}</g></svg>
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
