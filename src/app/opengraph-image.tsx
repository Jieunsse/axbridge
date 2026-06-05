import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const alt = "AX 브릿지 — 강사 매칭 문의";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpengraphImage() {
  const mark = await readFile(
    join(process.cwd(), "public/assets/axhub-mark-onDark.png"),
  );
  const markSrc = `data:image/png;base64,${mark.toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "80px",
          background: "linear-gradient(135deg, #4f2275 0%, #6d319d 100%)",
          color: "#ffffff",
          fontFamily: "sans-serif",
        }}
      >
        <img src={markSrc} width={140} height={140} alt="" />
        <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              fontSize: 68,
              fontWeight: 800,
              lineHeight: 1.15,
              letterSpacing: "-0.02em",
            }}
          >
            <span>검증된 AI·AX 교육 강사를</span>
            <span>매칭해 드립니다</span>
          </div>
          <div style={{ fontSize: 34, color: "#fbb03b", fontWeight: 600 }}>
            강사 탐색은 저희가, 결정은 귀사가
          </div>
        </div>
      </div>
    ),
    { ...size },
  );
}
