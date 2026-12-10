import { readFile } from "node:fs/promises";
import { join } from "node:path";

const fontDir = join(
  process.cwd(),
  "node_modules/@fontsource/plus-jakarta-sans/files",
);

/** Plus Jakarta Sans weights for next/og ImageResponse. */
export async function ogFonts() {
  const weights = [500, 700, 800] as const;
  return Promise.all(
    weights.map(async (weight) => ({
      name: "Jakarta",
      data: await readFile(
        join(fontDir, `plus-jakarta-sans-latin-${weight}-normal.woff`),
      ),
      weight,
      style: "normal" as const,
    })),
  );
}

/** The FormatBro "f_" mark, sized by `size` in px. */
export function LogoMark({ size }: { size: number }) {
  return (
    <div
      style={{
        width: size,
        height: size,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        borderRadius: size * 0.26,
        background: "linear-gradient(135deg, #5b9bff, #2f6ae6)",
        color: "white",
        fontFamily: "monospace",
        fontWeight: 700,
        fontSize: size * 0.7,
        lineHeight: 1,
      }}
    >
      f
      <span
        style={{
          fontSize: size * 0.46,
          alignSelf: "flex-end",
          marginBottom: size * 0.16,
          marginLeft: -size * 0.04,
        }}
      >
        _
      </span>
    </div>
  );
}
