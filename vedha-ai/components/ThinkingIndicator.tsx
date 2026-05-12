import IndianFlag from './IndianFlag'

export default function ThinkingIndicator() {
  return (
    <div style={{ display: 'flex', padding: '8px 16px', gap: 12, animation: 'fadeIn 0.3s ease-out' }}>
      <div style={{
        width: 32,
        height: 32,
        borderRadius: '50%',
        background: 'linear-gradient(135deg, #1a1a2e, #16161f)',
        border: '1px solid #FF993333',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        flexShrink: 0,
        animation: 'glow 2s ease-in-out infinite alternate',
      }}>
        <span style={{
          fontFamily: 'Cinzel, serif',
          fontSize: '0.7rem',
          background: 'linear-gradient(135deg, #FF9933, #ffb347)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          fontWeight: 700,
        }}>V</span>
      </div>

      <div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}>
          <span style={{ fontFamily: 'Cinzel, serif', fontSize: '0.8rem', color: '#FF9933', fontWeight: 600 }}>VedhaAI</span>
          <IndianFlag size="sm" />
        </div>
        <div className="chat-bubble-ai" style={{ padding: '14px 16px', borderRadius: '4px 16px 16px 16px', display: 'inline-flex', alignItems: 'center', gap: 10 }}>
          <span style={{ fontSize: '0.85rem', color: '#6b6b80', fontFamily: 'Outfit, sans-serif' }}>Thinking</span>
          <div style={{ display: 'flex', gap: 4 }}>
            <div className="thinking-dot" />
            <div className="thinking-dot" />
            <div className="thinking-dot" />
          </div>
        </div>
      </div>
    </div>
  )
}
