import { ImageResponse } from "next/og";
import { LogoMark } from "@/lib/og";

const sizes = [192, 512];

export function generateStaticParams() {
  return sizes.map((size) => ({ size: String(size) }));
}

export async function GET(
  _req: Request,
  { params }: { params: Promise<{ size: string }> },
) {
  const size = Number((await params).size);
  if (!sizes.includes(size)) return new Response("Not found", { status: 404 });
  // Full-bleed background so Android's maskable crop keeps the mark centred.
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "#07090f",
      }}
    >
      <LogoMark size={size * 0.6} />
    </div>,
    { width: size, height: size },
  );
}
