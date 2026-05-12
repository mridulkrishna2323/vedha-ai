import { useState } from 'react'
import IndianFlag from './IndianFlag'
import AshokaChakra from './AshokaChakra'

interface ChatSession {
  id: string
  title: string
  timestamp: Date
}

interface SidebarProps {
  sessions: ChatSession[]
  activeId: string | null
  onNewChat: () => void
  onSelectChat: (id: string) => void
  onDeleteChat: (id: string) => void
  isOpen: boolean
  onToggle: () => void
}

export default function Sidebar({
  sessions, activeId, onNewChat, onSelectChat, onDeleteChat, isOpen, onToggle
}: SidebarProps) {
  const [hoveredId, setHoveredId] = useState<string | null>(null)

  const formatTime = (date: Date) => {
    const now = new Date()
    const diff = now.getTime() - new Date(date).getTime()
    if (diff < 3600000) return `${Math.floor(diff / 60000)}m ago`
    if (diff < 86400000) return `${Math.floor(diff / 3600000)}h ago`
    return new Date(date).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })
  }

  return (
    <>
      {/* Mobile overlay */}
      {isOpen && (
        <div
          onClick={onToggle}
          style={{
            position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.5)',
            zIndex: 40, display: 'none',
          }}
          className="mobile-overlay"
        />
      )}

      <div
        className="sidebar"
        style={{
          width: isOpen ? 260 : 0,
          minWidth: isOpen ? 260 : 0,
          height: '100vh',
          display: 'flex',
          flexDirection: 'column',
          overflow: 'hidden',
          transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
          flexShrink: 0,
        }}
      >
        {/* Logo */}
        <div style={{
          padding: '20px 16px 16px',
          borderBottom: '1px solid #1e1e2e',
          display: 'flex',
          alignItems: 'center',
          gap: 10,
          flexShrink: 0,
        }}>
          <div className="chakra-spin" style={{ opacity: 0.8 }}>
            <AshokaChakra size={22} />
          </div>
          <div>
            <div style={{
              fontFamily: 'Cinzel, serif',
              fontSize: '1rem',
              fontWeight: 700,
              background: 'linear-gradient(135deg, #FF9933, #ffb347)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              letterSpacing: '0.05em',
            }}>
              VEDHA AI
            </div>
            <div style={{ fontSize: '0.6rem', color: '#3a3a55', fontFamily: 'Outfit, sans-serif', letterSpacing: '0.1em' }}>
              INDIA'S AI
            </div>
          </div>
          <div style={{ marginLeft: 'auto' }}>
            <IndianFlag size="sm" />
          </div>
        </div>

        {/* New Chat */}
        <div style={{ padding: '12px 12px 8px' }}>
          <button
            onClick={onNewChat}
            style={{
              width: '100%',
              padding: '10px 14px',
              background: 'linear-gradient(135deg, #FF993315, #FF993308)',
              border: '1px solid #FF993330',
              borderRadius: 10,
              color: '#FF9933',
              fontFamily: 'Outfit, sans-serif',
              fontWeight: 600,
              fontSize: '0.875rem',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: 8,
              transition: 'all 0.2s',
              letterSpacing: '0.02em',
            }}
            onMouseEnter={e => (e.currentTarget.style.background = 'linear-gradient(135deg, #FF993325, #FF993315)')}
            onMouseLeave={e => (e.currentTarget.style.background = 'linear-gradient(135deg, #FF993315, #FF993308)')}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M12 5v14M5 12h14" />
            </svg>
            New Chat
          </button>
        </div>

        {/* Chat history */}
        <div style={{ flex: 1, overflowY: 'auto', padding: '0 8px' }}>
          {sessions.length === 0 && (
            <div style={{
              padding: '24px 12px',
              textAlign: 'center',
              color: '#3a3a55',
              fontFamily: 'Outfit, sans-serif',
              fontSize: '0.8rem',
            }}>
              No conversations yet.<br />Start chatting with VedhaAI!
            </div>
          )}
          {sessions.map(session => (
            <div
              key={session.id}
              className={`chat-item ${activeId === session.id ? 'active' : ''}`}
              style={{
                padding: '10px 12px',
                borderRadius: 8,
                cursor: 'pointer',
                marginBottom: 2,
                display: 'flex',
                alignItems: 'center',
                gap: 8,
                transition: 'all 0.15s',
                borderLeft: activeId === session.id ? '2px solid #FF9933' : '2px solid transparent',
              }}
              onClick={() => onSelectChat(session.id)}
              onMouseEnter={() => setHoveredId(session.id)}
              onMouseLeave={() => setHoveredId(null)}
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#4a4a6a" strokeWidth="2" style={{ flexShrink: 0 }}>
                <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
              </svg>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{
                  fontSize: '0.82rem',
                  fontFamily: 'Outfit, sans-serif',
                  color: activeId === session.id ? '#e8e8f0' : '#8888aa',
                  whiteSpace: 'nowrap',
                  overflow: 'hidden',
                  textOverflow: 'ellipsis',
                }}>
                  {session.title}
                </div>
                <div style={{ fontSize: '0.68rem', color: '#3a3a55', fontFamily: 'Outfit, sans-serif' }}>
                  {formatTime(session.timestamp)}
                </div>
              </div>
              {hoveredId === session.id && (
                <button
                  onClick={e => { e.stopPropagation(); onDeleteChat(session.id) }}
                  style={{
                    background: 'transparent',
                    border: 'none',
                    color: '#4a4a6a',
                    cursor: 'pointer',
                    padding: 2,
                    flexShrink: 0,
                    display: 'flex',
                    alignItems: 'center',
                  }}
                >
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M18 6L6 18M6 6l12 12" />
                  </svg>
                </button>
              )}
            </div>
          ))}
        </div>

        {/* Footer */}
        <div style={{
          padding: '12px 16px',
          borderTop: '1px solid #1e1e2e',
          display: 'flex',
          flexDirection: 'column',
          gap: 4,
          flexShrink: 0,
        }}>
          <div style={{ fontSize: '0.7rem', color: '#3a3a55', fontFamily: 'Outfit, sans-serif', textAlign: 'center', letterSpacing: '0.1em' }}>
            🇮🇳 Made by Indians · Made in India
          </div>
          <div style={{ fontSize: '0.65rem', color: '#2a2a3e', fontFamily: 'Outfit, sans-serif', textAlign: 'center' }}>
            Built for India · For the World
          </div>
        </div>
      </div>
    </>
  )
}
