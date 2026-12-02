import { ImageResponse } from "next/og";

const TAR_ROAD = "#17181D";
const SIZES = [192, 512] as const;

export const dynamic = "force-static";

export function generateStaticParams() {
  return SIZES.map((size) => ({ size: `${size}.png` }));
}

/**
 * PNG app icons for the web manifest (Android install, splash). The monogram
 * sits inside the central 80% so the same file is safe as a maskable icon.
 */
export async function GET(
  _req: Request,
  { params }: { params: Promise<{ size: string }> }
) {
  const { size: raw } = await params;
  const size = Number.parseInt(raw, 10);
  if (!SIZES.includes(size as (typeof SIZES)[number])) {
    return new Response("Not found", { status: 404 });
  }
  const markWidth = Math.round(size * 0.62);

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: TAR_ROAD,
        }}
      >
        <svg
          width={markWidth}
          height={Math.round((markWidth * 100) / 292)}
          viewBox="0 0 292 100"
        >
          <path d="M0 0 H28 V72 H62 V100 H0 Z" fill="#fff" />
          <circle cx="127" cy="50" r="36" fill="none" stroke="#fff" strokeWidth="28" />
          <circle cx="242" cy="50" r="36" fill="none" stroke="#fff" strokeWidth="28" />
          <rect x="229" y="38" width="61" height="25" fill="#fff" />
          <rect x="253" y="-6" width="45" height="44" fill={TAR_ROAD} />
          <rect x="-4" y="44.5" width="300" height="11" fill={TAR_ROAD} />
        </svg>
      </div>
    ),
    { width: size, height: size }
  );
}
