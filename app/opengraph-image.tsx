import { ImageResponse } from 'next/og';

export const runtime = 'edge';
export const contentType = 'image/png';
export const size = { width: 1200, height: 630 };
export const alt = 'NextCanna Connect — Where cannabis operators connect';

export default async function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          background: 'linear-gradient(135deg, #023E73 0%, #026873 100%)',
          color: '#fff',
          padding: '80px',
          fontFamily: 'system-ui',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
          <div
            style={{
              width: 64,
              height: 64,
              background: '#196774',
              borderRadius: 14,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#fff',
              fontWeight: 800,
              fontSize: 36,
            }}
          >
            N
          </div>
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <span style={{ letterSpacing: 4, fontSize: 14, color: 'rgba(255,255,255,0.75)' }}>
              NEXTCANNA
            </span>
            <span style={{ fontSize: 36, fontWeight: 700, letterSpacing: -0.5 }}>CONNECT</span>
          </div>
        </div>

        <div style={{ marginTop: 'auto', display: 'flex', flexDirection: 'column', width: '100%' }}>
          <span
            style={{
              fontSize: 16,
              letterSpacing: 4,
              textTransform: 'uppercase',
              color: '#D5AE40',
              marginBottom: 20,
              fontWeight: 600,
            }}
          >
            Where Cannabis Operators Connect
          </span>
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              fontSize: 82,
              lineHeight: 1.02,
              fontWeight: 600,
              letterSpacing: -2,
              color: '#fff',
            }}
          >
            <span>Cultivated Partners.</span>
            <span>Built for Growth.</span>
          </div>
          <p
            style={{
              fontSize: 26,
              marginTop: 28,
              maxWidth: 860,
              color: 'rgba(255,255,255,0.88)',
              lineHeight: 1.35,
            }}
          >
            The B2B cannabis marketplace connecting licensed operators with cultivators,
            manufacturers, retailers and service providers.
          </p>
        </div>
      </div>
    ),
    size,
  );
}
