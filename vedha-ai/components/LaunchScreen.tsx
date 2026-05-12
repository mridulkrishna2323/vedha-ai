import { useEffect, useState } from 'react'
import AshokaChakra from './AshokaChakra'

export default function LaunchScreen({ onComplete }: { onComplete: () => void }) {
  const [phase, setPhase] = useState(0)

  useEffect(() => {
    const t1 = setTimeout(() => setPhase(1), 400)
    const t2 = setTimeout(() => setPhase(2), 1200)
    const t3 = setTimeout(() => setPhase(3), 2000)
    const t4 = setTimeout(() => onComplete(), 3000)
    return () => { clearTimeout(t1); clearTimeout(t2); clearTimeout(t3); clearTimeout(t4) }
  }, [onComplete])

  return (
    <div
      className="launch-screen"
      style={{
        opacity: phase === 3 ? 0 : 1,
        transition: 'opacity 0.6s ease-out',
        pointerEvents: phase === 3 ? 'none' : 'all',
      }}
    >
      {/* Background orbs */}
      <div className="orb orb-saffron" style={{ width: 400, height: 400, top: '10%', left: '20%', opacity: 0.6 }} />
      <div className="orb orb-green" style={{ width: 300, height: 300, bottom: '10%', right: '20%', opacity: 0.4 }} />

      {/* Center content */}
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 24 }}>
        {/* Chakra */}
        <div style={{
          opacity: phase >= 1 ? 1 : 0,
          transform: phase >= 1 ? 'scale(1) rotate(0deg)' : 'scale(0.5) rotate(-180deg)',
          transition: 'all 0.8s cubic-bezier(0.34, 1.56, 0.64, 1)',
        }}>
          <div className="chakra-spin">
            <AshokaChakra size={80} />
          </div>
        </div>

        {/* Logo text */}
        <div style={{
          opacity: phase >= 2 ? 1 : 0,
          transform: phase >= 2 ? 'translateY(0)' : 'translateY(20px)',
          transition: 'all 0.6s ease-out',
          textAlign: 'center',
        }}>
          <h1 style={{
            fontFamily: 'Cinzel, serif',
            fontSize: '3rem',
            fontWeight: 700,
            background: 'linear-gradient(135deg, #FF9933, #ffb347)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            letterSpacing: '0.1em',
          }}>
            VEDHA AI
          </h1>
          <p style={{
            fontFamily: 'Outfit, sans-serif',
            color: '#6b6b80',
            fontSize: '0.85rem',
            letterSpacing: '0.25em',
            marginTop: 4,
          }}>
            INDIA'S OWN AI ASSISTANT
          </p>
        </div>

        {/* Loading bar */}
        <div style={{
          opacity: phase >= 2 ? 1 : 0,
          transition: 'opacity 0.4s ease-out',
          width: 200,
          height: 2,
          background: '#1e1e2e',
          borderRadius: 1,
          overflow: 'hidden',
          marginTop: 8,
        }}>
          <div style={{
            height: '100%',
            background: 'linear-gradient(90deg, #FF9933, #138808)',
            borderRadius: 1,
            width: phase >= 2 ? '100%' : '0%',
            transition: 'width 1.2s ease-out',
          }} />
        </div>
      </div>

      {/* Made in India tag */}
      <div style={{
        position: 'absolute',
        bottom: 40,
        opacity: phase >= 2 ? 0.5 : 0,
        transition: 'opacity 0.6s ease-out',
        fontFamily: 'Outfit, sans-serif',
        fontSize: '0.75rem',
        color: '#6b6b80',
        letterSpacing: '0.2em',
      }}>
        🇮🇳 MADE IN INDIA
      </div>
    </div>
  )
}
