import { ImageResponse } from "next/og"

const WIDTH = 1200
const HEIGHT = 630

export const ogImageSize = { width: WIDTH, height: HEIGHT }

export function createOgShareImageResponse() {
  return new ImageResponse(
    (
      <div
        style={{
          width: WIDTH,
          height: HEIGHT,
          display: "flex",
          flexDirection: "column",
          alignItems: "flex-start",
          justifyContent: "center",
          padding: 72,
          background: "linear-gradient(135deg, #0f172a 0%, #1e293b 45%, #0f172a 100%)",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 28,
            marginBottom: 24,
          }}
        >
          <span style={{ fontSize: 88, lineHeight: 1 }}>🔧</span>
          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            <span
              style={{
                fontSize: 56,
                fontWeight: 700,
                color: "#f8fafc",
                letterSpacing: "-0.02em",
                lineHeight: 1.1,
              }}
            >
              Quickr Tools
            </span>
            <span
              style={{
                fontSize: 28,
                color: "#94a3b8",
                lineHeight: 1.3,
                maxWidth: 900,
              }}
            >
              Fast, private tools — free to use in your browser.
            </span>
          </div>
        </div>
        <div
          style={{
            height: 4,
            width: 200,
            borderRadius: 2,
            background: "#3b82f6",
          }}
        />
      </div>
    ),
    {
      width: WIDTH,
      height: HEIGHT,
    },
  )
}
