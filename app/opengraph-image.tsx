import { ImageResponse } from 'next/og';
import { readFile } from 'node:fs/promises';
import { join } from 'node:path';

export const alt = 'DevLevelUpper — Practical TypeScript, Next.js, and AI coding workflows.';
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = 'image/png';

const BG_ARROWS = [
  { left: 56, top: 68, w: 46, h: 80, color: '#a38833', opacity: 0.48, bold: true },
  { left: 134, top: 266, w: 28, h: 49, color: '#fde047', opacity: 0.62, bold: false },
  { left: 62, top: 458, w: 44, h: 77, color: '#a38833', opacity: 0.44, bold: true },
  { left: 136, top: 530, w: 22, h: 38, color: '#fde047', opacity: 0.4, bold: false },
  { left: 1094, top: 72, w: 46, h: 80, color: '#a38833', opacity: 0.48, bold: true },
  { left: 1034, top: 264, w: 28, h: 49, color: '#fde047', opacity: 0.62, bold: false },
  { left: 1090, top: 454, w: 44, h: 77, color: '#a38833', opacity: 0.44, bold: true },
  { left: 1038, top: 528, w: 22, h: 38, color: '#fde047', opacity: 0.4, bold: false },
];

export default async function Image() {
  const logoBuffer = await readFile(join(process.cwd(), 'public/assets/devlevelupper_logo.png'));
  const logoSrc = `data:image/png;base64,${logoBuffer.toString('base64')}`;

  return new ImageResponse(
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        position: 'relative',
        backgroundColor: '#09090b',
        backgroundImage:
          'radial-gradient(circle at 18% 12%, rgba(56, 189, 248, 0.16), transparent 48%), radial-gradient(circle at 86% 18%, rgba(250, 204, 21, 0.14), transparent 44%)',
        fontFamily: 'system-ui, -apple-system, BlinkMacSystemFont, sans-serif',
      }}
    >
      {/* Subtle recreated Level-Up yellow arrows framing the card */}
      {BG_ARROWS.map((a, idx) => (
        <svg
          key={idx}
          width={a.w}
          height={a.h}
          viewBox="0 0 64 112"
          fill="none"
          style={{
            position: 'absolute',
            left: a.left,
            top: a.top,
            opacity: a.opacity,
          }}
        >
          <path
            d={a.bold ? 'M32.4 103.5C31.6 80.5 32.8 54 32.1 17.5' : 'M32.2 101C31.8 78 32.5 52 32 18'}
            stroke={a.color}
            strokeWidth={a.bold ? 6.5 : 4.4}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d={
              a.bold
                ? 'M11.5 39.5C18.5 31.2 25.4 22.8 32 13.8C38.8 22.5 45.6 31.2 52.5 39.2'
                : 'M13.5 38.5C20 30.8 26.2 23 32 14.5C38 22.8 44.2 30.6 50.5 38.2'
            }
            stroke={a.color}
            strokeWidth={a.bold ? 6.5 : 4.4}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      ))}

      {/* Clean Terminal Bento Center Card */}
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          width: 820,
          padding: '52px 56px',
          borderRadius: 28,
          backgroundColor: 'rgba(24, 24, 27, 0.88)',
          border: '1.5px solid #27272a',
          boxShadow: '0 24px 70px rgba(0, 0, 0, 0.55)',
        }}
      >
        {/* Top Brand Lockup */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 26 }}>
          <img
            src={logoSrc}
            width={92}
            height={92}
            alt="DevLevelUpper"
            style={{
              borderRadius: 20,
              border: '1.5px solid #3f3f46',
            }}
          />
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
              <span
                style={{
                  fontSize: 54,
                  fontWeight: 800,
                  letterSpacing: '-0.03em',
                  color: '#fafafa',
                  lineHeight: 1,
                }}
              >
                DevLevelUpper
              </span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <span
                style={{
                  fontSize: 20,
                  color: '#d4d4d8',
                  backgroundColor: '#18181b',
                  border: '1px solid #3f3f46',
                  borderRadius: 999,
                  padding: '5px 16px',
                }}
              >
                @DevLevelUpper
              </span>
            </div>
          </div>
        </div>

        {/* Subtitle */}
        <div
          style={{
            marginTop: 34,
            fontSize: 28,
            lineHeight: 1.4,
            color: '#a1a1aa',
            fontWeight: 400,
          }}
        >
          Practical TypeScript, Next.js, and AI coding workflows.
        </div>

        {/* Clean Footer Row */}
        <div
          style={{
            marginTop: 40,
            paddingTop: 24,
            borderTop: '1px solid #27272a',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <span
              style={{
                fontSize: 22,
                fontWeight: 700,
                color: '#fde047',
                letterSpacing: '-0.01em',
              }}
            >
              devlevelupper.com
            </span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 14, fontSize: 19, color: '#71717a' }}>
            <span>YouTube</span>
            <span>·</span>
            <span>GitHub</span>
            <span>·</span>
            <span>Tutorials</span>
          </div>
        </div>
      </div>
    </div>,
    {
      ...size,
    },
  );
}
