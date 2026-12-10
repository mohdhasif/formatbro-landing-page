import { ImageResponse } from "next/og";
import { LogoMark, ogFonts } from "@/lib/og";

export const alt =
  "FormatBro — Servis format Windows untuk laptop & PC, datang ke tempat anda. Booking di WhatsApp.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const chat = [
  { me: true, text: "Bro, laptop saya slow gila. Boleh format?" },
  { me: false, text: "Boleh! Saya datang esok petang." },
];

export default async function Image() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        padding: "64px 72px",
        background:
          "radial-gradient(circle at 85% 0%, #23489c 0%, #07090f 55%), #07090f",
        color: "#f3f6fc",
        fontFamily: "Jakarta",
      }}
    >
      <div style={{ display: "flex", flexDirection: "column", flex: 1 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <LogoMark size={56} />
          <div style={{ display: "flex", fontSize: 36, fontWeight: 800 }}>
            Format<span style={{ color: "#4d8dff" }}>Bro</span>
          </div>
        </div>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            marginTop: 56,
            fontSize: 84,
            fontWeight: 800,
            letterSpacing: -3,
            lineHeight: 1.05,
          }}
        >
          <span>Laptop slow?</span>
          <span style={{ color: "#5c9cff" }}>Format, laju balik.</span>
        </div>
        <div
          style={{
            display: "flex",
            marginTop: 28,
            fontSize: 28,
            fontWeight: 500,
            color: "#aab4c5",
          }}
        >
          Servis format laptop & PC · Kami datang ke rumah
        </div>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 12,
            marginTop: "auto",
            alignSelf: "flex-start",
            padding: "16px 28px",
            borderRadius: 18,
            background: "#25d366",
            color: "#03220e",
            fontSize: 28,
            fontWeight: 800,
          }}
        >
          Booking di WhatsApp
        </div>
      </div>
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          gap: 14,
          width: 330,
          marginLeft: 24,
        }}
      >
        {chat.map(({ me, text }) => (
          <div
            key={text}
            style={{
              display: "flex",
              alignSelf: me ? "flex-end" : "flex-start",
              maxWidth: 300,
              padding: "14px 18px",
              borderRadius: 18,
              background: me ? "#005c4b" : "#1f2c34",
              fontSize: 22,
              fontWeight: 500,
              lineHeight: 1.35,
            }}
          >
            {text}
          </div>
        ))}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            padding: "16px 18px",
            borderRadius: 18,
            background: "#1f2c34",
            border: "2px solid #2f7a55",
            fontSize: 21,
            fontWeight: 500,
            color: "#c9d3df",
          }}
        >
          <span style={{ color: "#3ee08f", fontWeight: 800, marginBottom: 6 }}>
            Servis siap
          </span>
          <span>Windows 11 dipasang</span>
          <span>Driver & apps lengkap</span>
        </div>
      </div>
    </div>,
    { ...size, fonts: await ogFonts() },
  );
}
