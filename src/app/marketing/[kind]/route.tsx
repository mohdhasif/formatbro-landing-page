import { ImageResponse } from "next/og";
import { site } from "@/config/site";
import { LogoMark, ogFonts } from "@/lib/og";

// Downloadable images for Instagram, Threads and WhatsApp status.
const formats = {
  profile: { width: 1080, height: 1080 },
  post: { width: 1080, height: 1350 },
  story: { width: 1080, height: 1920 },
} as const;
type Kind = keyof typeof formats;

export function generateStaticParams() {
  return Object.keys(formats).map((kind) => ({ kind }));
}

// 601110709875 -> 011-1070 9875
const local = "0" + site.whatsapp.split("/60").pop();
const phone = `${local.slice(0, 3)}-${local.slice(3, 7)} ${local.slice(7)}`;

const services = [
  "Format & reset Windows",
  "Install software",
  "Install driver",
  "Troubleshoot error",
];

const chat = [
  { me: true, text: "Bro, laptop saya slow gila. Boleh format?" },
  { me: false, text: "Boleh! Saya datang ke rumah esok petang." },
];

const bg =
  "radial-gradient(circle at 90% 0%, #23489c 0%, #07090f 60%), #07090f";

function Tick({ size }: { size: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24">
      <circle cx="12" cy="12" r="12" fill="#3ee08f33" />
      <path
        d="M7 12.5l3.2 3.2L17 9"
        fill="none"
        stroke="#3ee08f"
        strokeWidth="2.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function Brand({ size }: { size: number }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: size * 0.3 }}>
      <LogoMark size={size} />
      <div style={{ display: "flex", fontSize: size * 0.62, fontWeight: 800 }}>
        Format<span style={{ color: "#4d8dff" }}>Bro</span>
      </div>
    </div>
  );
}

function Profile() {
  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "linear-gradient(135deg, #5b9bff, #2556d6)",
      }}
    >
      <div
        style={{
          display: "flex",
          color: "white",
          fontFamily: "monospace",
          fontWeight: 700,
          fontSize: 560,
          lineHeight: 1,
        }}
      >
        f
        <span
          style={{
            fontSize: 360,
            alignSelf: "flex-end",
            marginBottom: 110,
            marginLeft: -30,
          }}
        >
          _
        </span>
      </div>
    </div>
  );
}

function Poster({ tall }: { tall: boolean }) {
  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        padding: tall ? "140px 80px 240px" : "90px 80px",
        background: bg,
        color: "#f3f6fc",
        fontFamily: "Jakarta",
      }}
    >
      <Brand size={72} />
      <div
        style={{
          display: "flex",
          alignSelf: "flex-start",
          flexShrink: 0,
          marginTop: tall ? 80 : 70,
          padding: "12px 24px",
          borderRadius: 999,
          border: "2px solid #2b4a80",
          background: "#11203b",
          color: "#a9c7ff",
          fontSize: 30,
          fontWeight: 700,
        }}
      >
        Kami datang ke rumah anda
      </div>
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          marginTop: 36,
          fontSize: 112,
          fontWeight: 800,
          letterSpacing: -4,
          lineHeight: 1.04,
        }}
      >
        <span>Laptop slow?</span>
        <span style={{ color: "#5c9cff" }}>Format,</span>
        <span style={{ color: "#5c9cff" }}>laju balik.</span>
      </div>
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: 22,
          marginTop: tall ? 64 : 56,
        }}
      >
        {services.map((s) => (
          <div
            key={s}
            style={{
              display: "flex",
              alignItems: "center",
              gap: 22,
              fontSize: 40,
              fontWeight: 700,
            }}
          >
            <Tick size={46} />
            {s}
          </div>
        ))}
      </div>
      {tall && (
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 18,
            marginTop: 64,
            marginBottom: 48,
          }}
        >
          {chat.map(({ me, text }) => (
            <div
              key={text}
              style={{
                display: "flex",
                alignSelf: me ? "flex-end" : "flex-start",
                maxWidth: 720,
                padding: "20px 26px",
                borderRadius: 28,
                background: me ? "#005c4b" : "#1f2c34",
                fontSize: 34,
                fontWeight: 500,
              }}
            >
              {text}
            </div>
          ))}
        </div>
      )}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          marginTop: "auto",
          padding: "30px 36px",
          borderRadius: 32,
          background: "#25d366",
          color: "#03220e",
        }}
      >
        <span style={{ fontSize: 30, fontWeight: 700 }}>
          {tall ? "Tekan link untuk booking" : "Booking di WhatsApp · Link di bio"}
        </span>
        <span style={{ fontSize: 58, fontWeight: 800, letterSpacing: -1 }}>
          WhatsApp {phone}
        </span>
      </div>
    </div>
  );
}

export async function GET(
  _req: Request,
  { params }: { params: Promise<{ kind: string }> },
) {
  const kind = (await params).kind as Kind;
  if (!(kind in formats)) return new Response("Not found", { status: 404 });
  return new ImageResponse(
    kind === "profile" ? <Profile /> : <Poster tall={kind === "story"} />,
    {
      ...formats[kind],
      fonts: await ogFonts(),
      headers: {
        "Content-Disposition": `inline; filename="formatbro-${kind}.png"`,
      },
    },
  );
}
