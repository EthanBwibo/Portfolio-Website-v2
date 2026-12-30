import { ImageResponse } from 'next/og';
import { readFile } from 'node:fs/promises';
import { join } from 'node:path';

export const alt = 'Ethan Bwibo, Software Engineer in Nairobi';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default async function OpengraphImage() {
  const photo = await readFile(join(process.cwd(), 'public/media/Bwibo.jpeg'));
  const photoSrc = `data:image/jpeg;base64,${photo.toString('base64')}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          background: '#0a0a0a',
          backgroundImage:
            'radial-gradient(ellipse 70% 80% at 30% 40%, rgba(255,215,0,0.12) 0%, transparent 70%)',
          padding: '0 80px',
          gap: 64,
          fontFamily: 'sans-serif',
        }}
      >
        <div style={{ display: 'flex', flexDirection: 'column', flex: 1 }}>
          <div
            style={{
              fontSize: 24,
              letterSpacing: 6,
              textTransform: 'uppercase',
              color: '#FFD700',
              marginBottom: 24,
            }}
          >
            Portfolio
          </div>
          <div style={{ display: 'flex', fontSize: 92, fontWeight: 800, color: '#ffffff', lineHeight: 1 }}>
            Ethan&nbsp;
            <span
              style={{
                backgroundImage: 'linear-gradient(135deg, #FFD700 0%, #FFA500 100%)',
                backgroundClip: 'text',
                color: 'transparent',
              }}
            >
              Bwibo
            </span>
          </div>
          <div style={{ fontSize: 40, color: '#FFD700', marginTop: 24, fontWeight: 700 }}>
            Software Engineer
          </div>
          <div style={{ fontSize: 28, color: '#9ca3af', marginTop: 20 }}>
            AI-powered, full-stack and mobile software
          </div>
          <div style={{ fontSize: 28, color: '#6b7280', marginTop: 8 }}>Nairobi, Kenya</div>
        </div>
        <img
          src={photoSrc}
          alt=""
          width={380}
          height={380}
          style={{
            borderRadius: 32,
            objectFit: 'cover',
            objectPosition: 'top',
            border: '2px solid rgba(255,215,0,0.35)',
          }}
        />
      </div>
    ),
    size
  );
}
