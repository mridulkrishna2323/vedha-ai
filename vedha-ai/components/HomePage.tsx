import { useRouter } from 'next/router'
import AshokaChakra from './AshokaChakra'
import IndianFlag from './IndianFlag'

const features = [
  {
    icon: '🎓',
    title: 'Education & Study',
    desc: 'From school homework to advanced research, VedhaAI explains any concept with clarity and depth.',
  },
  {
    icon: '💻',
    title: 'Coding Assistant',
    desc: 'Write, debug, and understand code in any language. Get explanations, reviews, and solutions instantly.',
  },
  {
    icon: '✍️',
    title: 'Writing & Content',
    desc: 'Emails, essays, reports, stories — crafted with precision. VedhaAI writes with you, not for you.',
  },
  {
    icon: '📊',
    title: 'Business Intelligence',
    desc: 'Market analysis, strategy, plans, presentations. Get actionable insights for Indian and global markets.',
  },
  {
    icon: '🔬',
    title: 'Research & Analysis',
    desc: 'Deep dives into any topic. Synthesized, structured, and accurate information at your fingertips.',
  },
  {
    icon: '🌐',
    title: 'General Knowledge',
    desc: 'History, science, culture, current affairs — VedhaAI knows it all and explains it beautifully.',
  },
]

const whyIndia = [
  {
    stat: '1.4B',
    label: 'Indians deserve AI built for them',
    desc: 'Western AI models are trained predominantly on Western data. VedhaAI understands Indian context, languages, culture, and needs.',
  },
  {
    stat: '100%',
    label: 'Data sovereignty',
    desc: 'Your conversations stay secure. No data sold to third parties. Built with Indian privacy values.',
  },
  {
    stat: '∞',
    label: 'India\'s AI potential',
    desc: 'India has 5,000 years of knowledge traditions. VedhaAI combines that wisdom with cutting-edge AI to serve you.',
  },
]

export default function HomePage() {
  const router = useRouter()

  return (
    <div style={{ background: '#09090f', minHeight: '100vh', fontFamily: 'Outfit, sans-serif', color: '#e8e8f0' }}>
      {/* Header */}
      <header style={{
        position: 'fixed',
        top: 0, left: 0, right: 0,
        zIndex: 100,
        background: 'rgba(9,9,15,0.85)',
        backdropFilter: 'blur(12px)',
        borderBottom: '1px solid #1e1e2e',
        padding: '0 24px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        height: 64,
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <IndianFlag size="md" />
          <div>
            <div style={{
              fontFamily: 'Cinzel, serif',
              fontSize: '1.1rem',
              fontWeight: 700,
              background: 'linear-gradient(135deg, #FF9933, #ffb347)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              letterSpacing: '0.08em',
            }}>
              VEDHA AI
            </div>
            <div style={{ fontSize: '0.6rem', color: '#4a4a6a', letterSpacing: '0.15em' }}>
              INDIA'S OWN AI ASSISTANT
            </div>
          </div>
        </div>

        <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
          <div style={{
            display: 'flex', gap: 6, padding: '4px 10px',
            background: '#FF993310',
            border: '1px solid #FF993325',
            borderRadius: 20,
            fontSize: '0.7rem',
            color: '#FF9933',
            letterSpacing: '0.1em',
          }}>
            🇮🇳 Made in India
          </div>
          <button
            onClick={() => router.push('/chat')}
            className="btn-primary"
            style={{ fontSize: '0.875rem', padding: '8px 20px' }}
          >
            Start Chatting →
          </button>
        </div>
      </header>

      {/* Hero */}
      <section style={{
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        textAlign: 'center',
        padding: '100px 24px 60px',
        position: 'relative',
        overflow: 'hidden',
      }}>
        {/* Background orbs */}
        <div className="orb orb-saffron" style={{ width: 600, height: 600, top: '5%', left: '50%', transform: 'translateX(-50%)', opacity: 0.3 }} />
        <div className="orb orb-green" style={{ width: 400, height: 400, bottom: '10%', right: '10%', opacity: 0.2 }} />
        <div className="orb orb-saffron" style={{ width: 300, height: 300, bottom: '20%', left: '5%', opacity: 0.15 }} />

        {/* Spinning Chakra watermark */}
        <div style={{ position: 'absolute', opacity: 0.04, top: '50%', left: '50%', transform: 'translate(-50%, -50%)' }}>
          <div className="chakra-spin">
            <AshokaChakra size={500} />
          </div>
        </div>

        {/* Badges */}
        <div style={{ display: 'flex', gap: 8, marginBottom: 32, flexWrap: 'wrap', justifyContent: 'center' }}>
          {['🇮🇳 Made by Indians', '🏭 Made in India', '❤️ Made for India'].map(badge => (
            <div key={badge} style={{
              padding: '6px 14px',
              background: '#FF993312',
              border: '1px solid #FF993330',
              borderRadius: 20,
              fontSize: '0.78rem',
              color: '#FF9933',
              letterSpacing: '0.05em',
            }}>{badge}</div>
          ))}
        </div>

        {/* Hero title */}
        <h1 style={{
          fontFamily: 'Cinzel, serif',
          fontSize: 'clamp(2.5rem, 7vw, 5rem)',
          fontWeight: 700,
          background: 'linear-gradient(135deg, #FF9933 0%, #ffb347 40%, #e8e8f0 70%, #138808 100%)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          lineHeight: 1.2,
          maxWidth: 800,
          marginBottom: 16,
          letterSpacing: '0.02em',
        }}>
          India's Own<br />AI Assistant
        </h1>

        <p style={{
          fontSize: 'clamp(1rem, 2.5vw, 1.25rem)',
          color: '#6b6b80',
          maxWidth: 560,
          lineHeight: 1.7,
          marginBottom: 40,
        }}>
          VedhaAI — from Sanskrit "वेध" meaning piercing insight. Built in India, trained for India, competing globally.
        </p>

        <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', justifyContent: 'center' }}>
          <button
            onClick={() => router.push('/chat')}
            className="btn-primary"
            style={{ fontSize: '1rem', padding: '14px 32px', borderRadius: 12 }}
          >
            Start Chatting Free →
          </button>
          <button
            onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })}
            style={{
              padding: '14px 32px',
              background: 'transparent',
              border: '1px solid #2a2a3e',
              borderRadius: 12,
              color: '#8888aa',
              fontFamily: 'Outfit, sans-serif',
              fontSize: '1rem',
              cursor: 'pointer',
              transition: 'all 0.2s',
            }}
            onMouseEnter={e => { e.currentTarget.style.borderColor = '#FF933333'; e.currentTarget.style.color = '#e8e8f0' }}
            onMouseLeave={e => { e.currentTarget.style.borderColor = '#2a2a3e'; e.currentTarget.style.color = '#8888aa' }}
          >
            Learn More
          </button>
        </div>

        {/* Scroll indicator */}
        <div style={{ position: 'absolute', bottom: 40, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8, opacity: 0.4 }}>
          <div style={{ width: 1, height: 40, background: 'linear-gradient(to bottom, transparent, #FF9933)' }} />
          <div style={{ fontSize: '0.7rem', letterSpacing: '0.2em', color: '#FF9933' }}>SCROLL</div>
        </div>
      </section>

      {/* About */}
      <section id="about" style={{
        padding: '80px 24px',
        maxWidth: 1000,
        margin: '0 auto',
      }}>
        <div style={{
          background: '#111118',
          border: '1px solid #1e1e2e',
          borderRadius: 20,
          padding: '48px',
          position: 'relative',
          overflow: 'hidden',
        }}>
          <div className="orb orb-saffron" style={{ width: 300, height: 300, top: -100, right: -100, opacity: 0.15 }} />
          <div style={{
            display: 'inline-block',
            padding: '6px 16px',
            background: '#FF993312',
            border: '1px solid #FF993330',
            borderRadius: 20,
            fontSize: '0.75rem',
            color: '#FF9933',
            letterSpacing: '0.1em',
            marginBottom: 20,
          }}>
            ABOUT VEDHA AI
          </div>
          <h2 style={{
            fontFamily: 'Cinzel, serif',
            fontSize: 'clamp(1.5rem, 4vw, 2.5rem)',
            fontWeight: 600,
            marginBottom: 20,
            background: 'linear-gradient(135deg, #e8e8f0, #a0a0c0)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
          }}>
            Intelligence Born from Ancient Wisdom
          </h2>
          <p style={{ color: '#8888aa', lineHeight: 1.8, fontSize: '1rem', maxWidth: 700, marginBottom: 20 }}>
            VedhaAI is India's answer to the global AI revolution. Named after the Sanskrit concept of "वेध" — meaning to pierce through, to gain deep insight — VedhaAI is built to serve 1.4 billion Indians with the intelligence they deserve.
          </p>
          <p style={{ color: '#6b6b80', lineHeight: 1.8, fontSize: '0.95rem', maxWidth: 700 }}>
            From Aryabhata's zero to Ramanujan's infinite series — India's tradition of knowledge and discovery is legendary. VedhaAI continues that tradition, bringing cutting-edge artificial intelligence to every Indian student, professional, and curious mind.
          </p>
        </div>
      </section>

      {/* Why Indian AI Matters */}
      <section style={{ padding: '40px 24px 80px', maxWidth: 1000, margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: 48 }}>
          <div style={{
            display: 'inline-block',
            padding: '6px 16px',
            background: '#13880812',
            border: '1px solid #13880830',
            borderRadius: 20,
            fontSize: '0.75rem',
            color: '#138808',
            letterSpacing: '0.1em',
            marginBottom: 16,
          }}>
            WHY INDIAN AI MATTERS
          </div>
          <h2 style={{
            fontFamily: 'Cinzel, serif',
            fontSize: 'clamp(1.5rem, 4vw, 2.5rem)',
            fontWeight: 600,
            background: 'linear-gradient(135deg, #e8e8f0, #a0a0c0)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
          }}>
            India Deserves Its Own AI
          </h2>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 20 }}>
          {whyIndia.map((item, i) => (
            <div key={i} style={{
              background: '#111118',
              border: '1px solid #1e1e2e',
              borderRadius: 16,
              padding: '32px 28px',
              transition: 'all 0.3s',
              cursor: 'default',
            }}
              onMouseEnter={e => { (e.currentTarget as HTMLDivElement).style.borderColor = '#FF993333'; (e.currentTarget as HTMLDivElement).style.transform = 'translateY(-4px)' }}
              onMouseLeave={e => { (e.currentTarget as HTMLDivElement).style.borderColor = '#1e1e2e'; (e.currentTarget as HTMLDivElement).style.transform = 'translateY(0)' }}
            >
              <div style={{
                fontFamily: 'Cinzel, serif',
                fontSize: '2.5rem',
                fontWeight: 700,
                background: 'linear-gradient(135deg, #FF9933, #ffb347)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                marginBottom: 8,
              }}>{item.stat}</div>
              <div style={{ fontWeight: 600, color: '#e8e8f0', marginBottom: 8, fontSize: '0.95rem' }}>{item.label}</div>
              <div style={{ color: '#6b6b80', fontSize: '0.875rem', lineHeight: 1.6 }}>{item.desc}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Features */}
      <section style={{ padding: '40px 24px 80px', maxWidth: 1000, margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: 48 }}>
          <div style={{
            display: 'inline-block',
            padding: '6px 16px',
            background: '#FF993312',
            border: '1px solid #FF993330',
            borderRadius: 20,
            fontSize: '0.75rem',
            color: '#FF9933',
            letterSpacing: '0.1em',
            marginBottom: 16,
          }}>
            FEATURES
          </div>
          <h2 style={{
            fontFamily: 'Cinzel, serif',
            fontSize: 'clamp(1.5rem, 4vw, 2.5rem)',
            fontWeight: 600,
            background: 'linear-gradient(135deg, #e8e8f0, #a0a0c0)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
          }}>
            What VedhaAI Can Do
          </h2>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 16 }}>
          {features.map((f, i) => (
            <div key={i} style={{
              background: '#111118',
              border: '1px solid #1e1e2e',
              borderRadius: 12,
              padding: '24px',
              display: 'flex',
              gap: 16,
              transition: 'all 0.2s',
            }}
              onMouseEnter={e => { (e.currentTarget as HTMLDivElement).style.borderColor = '#FF993333' }}
              onMouseLeave={e => { (e.currentTarget as HTMLDivElement).style.borderColor = '#1e1e2e' }}
            >
              <div style={{ fontSize: '1.8rem', flexShrink: 0 }}>{f.icon}</div>
              <div>
                <div style={{ fontWeight: 600, color: '#e8e8f0', marginBottom: 6, fontSize: '0.95rem' }}>{f.title}</div>
                <div style={{ color: '#6b6b80', fontSize: '0.85rem', lineHeight: 1.6 }}>{f.desc}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Privacy */}
      <section style={{ padding: '40px 24px 80px', maxWidth: 1000, margin: '0 auto' }}>
        <div style={{
          background: 'linear-gradient(135deg, #111118, #0d0d15)',
          border: '1px solid #1e1e2e',
          borderRadius: 20,
          padding: '48px',
          textAlign: 'center',
          position: 'relative',
          overflow: 'hidden',
        }}>
          <div className="orb orb-green" style={{ width: 300, height: 300, top: -100, left: -100, opacity: 0.1 }} />
          <div style={{ fontSize: '2.5rem', marginBottom: 16 }}>🔒</div>
          <div style={{
            display: 'inline-block',
            padding: '6px 16px',
            background: '#13880812',
            border: '1px solid #13880830',
            borderRadius: 20,
            fontSize: '0.75rem',
            color: '#138808',
            letterSpacing: '0.1em',
            marginBottom: 16,
          }}>
            PRIVACY & SECURITY
          </div>
          <h2 style={{
            fontFamily: 'Cinzel, serif',
            fontSize: 'clamp(1.3rem, 3vw, 2rem)',
            fontWeight: 600,
            marginBottom: 16,
            background: 'linear-gradient(135deg, #e8e8f0, #a0a0c0)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
          }}>
            Your Data. Your Rights. Your India.
          </h2>
          <p style={{ color: '#6b6b80', maxWidth: 600, margin: '0 auto', lineHeight: 1.8, fontSize: '0.95rem' }}>
            VedhaAI never sells your data. Conversations are encrypted and not used to train third-party models. We believe in digital sovereignty — your data belongs to you.
          </p>
          <div style={{ display: 'flex', justifyContent: 'center', gap: 24, marginTop: 32, flexWrap: 'wrap' }}>
            {['🔐 End-to-End Encrypted', '🇮🇳 India-First Data Policy', '🚫 Zero Data Selling', '✅ Privacy by Design'].map(item => (
              <div key={item} style={{ color: '#8888aa', fontSize: '0.85rem' }}>{item}</div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{
        padding: '60px 24px 80px',
        textAlign: 'center',
        position: 'relative',
        overflow: 'hidden',
      }}>
        <div className="orb orb-saffron" style={{ width: 400, height: 400, top: '50%', left: '50%', transform: 'translate(-50%,-50%)', opacity: 0.2 }} />
        <h2 style={{
          fontFamily: 'Cinzel, serif',
          fontSize: 'clamp(1.5rem, 4vw, 2.5rem)',
          fontWeight: 600,
          marginBottom: 16,
          background: 'linear-gradient(135deg, #FF9933, #ffb347)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
        }}>
          Ready to Experience Indian AI?
        </h2>
        <p style={{ color: '#6b6b80', marginBottom: 32, fontSize: '1rem' }}>
          Join the revolution. India's AI is here.
        </p>
        <button
          onClick={() => router.push('/chat')}
          className="btn-primary"
          style={{ fontSize: '1.1rem', padding: '16px 40px', borderRadius: 14 }}
        >
          Start Chatting with VedhaAI →
        </button>
      </section>

      {/* Footer */}
      <footer style={{
        borderTop: '1px solid #1e1e2e',
        padding: '32px 24px',
        textAlign: 'center',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10, marginBottom: 12 }}>
          <IndianFlag size="md" />
          <span style={{
            fontFamily: 'Cinzel, serif',
            fontSize: '1rem',
            fontWeight: 700,
            background: 'linear-gradient(135deg, #FF9933, #ffb347)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            letterSpacing: '0.1em',
          }}>VEDHA AI</span>
        </div>
        <div style={{ color: '#3a3a55', fontSize: '0.8rem', marginBottom: 4 }}>
          🇮🇳 Made by Indians · Made in India · Made for India
        </div>
        <div style={{ color: '#2a2a3e', fontSize: '0.75rem' }}>
          India's Own AI Assistant · Built in India for the Future · © 2024 VedhaAI
        </div>
      </footer>
    </div>
  )
}
