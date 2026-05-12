import Head from 'next/head'
import { useEffect, useRef, useState, useCallback } from 'react'
import { useRouter } from 'next/router'
import { v4 as uuidv4 } from 'uuid'
import Sidebar from '../components/Sidebar'
import ChatMessage from '../components/ChatMessage'
import ThinkingIndicator from '../components/ThinkingIndicator'
import IndianFlag from '../components/IndianFlag'
import AshokaChakra from '../components/AshokaChakra'

interface Message {
  role: 'user' | 'assistant'
  content: string
}

interface ChatSession {
  id: string
  title: string
  messages: Message[]
  timestamp: Date
}

const STORAGE_KEY = 'vedha-chat-sessions'
const ACTIVE_KEY = 'vedha-active-session'

function loadSessions(): ChatSession[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return []
    return JSON.parse(raw)
  } catch { return [] }
}

function saveSessions(sessions: ChatSession[]) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(sessions))
  } catch {}
}

const starters = [
  'Explain quantum computing in simple terms',
  'Write a Python function to sort a list',
  'What are India\'s greatest contributions to mathematics?',
  'Help me write a professional email',
  'Explain the Bhagavad Gita\'s key teachings',
  'How do I start a business in India?',
]

export default function ChatPage() {
  const router = useRouter()
  const [sessions, setSessions] = useState<ChatSession[]>([])
  const [activeId, setActiveId] = useState<string | null>(null)
  const [messages, setMessages] = useState<Message[]>([])
  const [input, setInput] = useState('')
  const [isThinking, setIsThinking] = useState(false)
  const [sidebarOpen, setSidebarOpen] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const chatEndRef = useRef<HTMLDivElement>(null)
  const textareaRef = useRef<HTMLTextAreaElement>(null)

  useEffect(() => {
    const loaded = loadSessions()
    setSessions(loaded)
    const lastActive = localStorage.getItem(ACTIVE_KEY)
    if (lastActive && loaded.find(s => s.id === lastActive)) {
      setActiveId(lastActive)
      setMessages(loaded.find(s => s.id === lastActive)?.messages || [])
    }
    // Hide sidebar on mobile
    if (window.innerWidth < 768) setSidebarOpen(false)
  }, [])

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, isThinking])

  const getActiveSession = useCallback(() => {
    return sessions.find(s => s.id === activeId)
  }, [sessions, activeId])

  const createNewChat = useCallback(() => {
    setMessages([])
    setActiveId(null)
    setError(null)
    if (window.innerWidth < 768) setSidebarOpen(false)
  }, [])

  const selectChat = useCallback((id: string) => {
    const session = sessions.find(s => s.id === id)
    if (session) {
      setActiveId(id)
      setMessages(session.messages)
      localStorage.setItem(ACTIVE_KEY, id)
      setError(null)
      if (window.innerWidth < 768) setSidebarOpen(false)
    }
  }, [sessions])

  const deleteChat = useCallback((id: string) => {
    setSessions(prev => {
      const updated = prev.filter(s => s.id !== id)
      saveSessions(updated)
      return updated
    })
    if (activeId === id) {
      setActiveId(null)
      setMessages([])
    }
  }, [activeId])

  const sendMessage = useCallback(async (text?: string) => {
    const content = (text || input).trim()
    if (!content || isThinking) return

    setInput('')
    setError(null)

    const userMessage: Message = { role: 'user', content }
    const newMessages = [...messages, userMessage]
    setMessages(newMessages)

    // Auto-resize textarea
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto'
    }

    setIsThinking(true)

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: newMessages }),
      })

      const data = await res.json()

      if (!res.ok) {
        throw new Error(data.error || 'Failed to get response')
      }

      const aiMessage: Message = { role: 'assistant', content: data.content }
      const finalMessages = [...newMessages, aiMessage]
      setMessages(finalMessages)

      // Save to sessions
      const title = content.slice(0, 50) + (content.length > 50 ? '...' : '')
      setSessions(prev => {
        let updated: ChatSession[]
        if (activeId && prev.find(s => s.id === activeId)) {
          updated = prev.map(s => s.id === activeId ? { ...s, messages: finalMessages } : s)
        } else {
          const newSession: ChatSession = {
            id: uuidv4(),
            title,
            messages: finalMessages,
            timestamp: new Date(),
          }
          updated = [newSession, ...prev]
          setActiveId(newSession.id)
          localStorage.setItem(ACTIVE_KEY, newSession.id)
        }
        saveSessions(updated)
        return updated
      })
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Something went wrong'
      setError(msg)
      // Remove the user message on error? No, keep it
      setMessages(prev => prev.slice(0, -1))
    } finally {
      setIsThinking(false)
    }
  }, [input, messages, isThinking, activeId])

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      sendMessage()
    }
  }

  const handleTextareaChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setInput(e.target.value)
    // Auto resize
    e.target.style.height = 'auto'
    e.target.style.height = Math.min(e.target.scrollHeight, 200) + 'px'
  }

  const isEmpty = messages.length === 0

  return (
    <>
      <Head>
        <title>VedhaAI Chat — India's AI Assistant</title>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><text y='.9em' font-size='90'>🇮🇳</text></svg>" />
      </Head>

      <div style={{ display: 'flex', height: '100vh', overflow: 'hidden', background: '#09090f' }}>
        {/* Sidebar */}
        <Sidebar
          sessions={sessions}
          activeId={activeId}
          onNewChat={createNewChat}
          onSelectChat={selectChat}
          onDeleteChat={deleteChat}
          isOpen={sidebarOpen}
          onToggle={() => setSidebarOpen(!sidebarOpen)}
        />

        {/* Main chat area */}
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', height: '100vh', overflow: 'hidden', minWidth: 0 }}>
          {/* Top bar */}
          <div style={{
            padding: '0 16px',
            height: 56,
            borderBottom: '1px solid #1e1e2e',
            display: 'flex',
            alignItems: 'center',
            gap: 12,
            flexShrink: 0,
            background: 'rgba(9,9,15,0.8)',
            backdropFilter: 'blur(8px)',
          }}>
            {/* Sidebar toggle */}
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              style={{
                background: 'transparent',
                border: 'none',
                color: '#6b6b80',
                cursor: 'pointer',
                padding: 6,
                borderRadius: 6,
                display: 'flex',
                alignItems: 'center',
              }}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M3 12h18M3 6h18M3 18h18" />
              </svg>
            </button>

            {/* Logo */}
            <button
              onClick={() => router.push('/')}
              style={{
                background: 'transparent',
                border: 'none',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: 8,
                padding: 0,
              }}
            >
              <div style={{ opacity: 0.7 }}>
                <AshokaChakra size={18} />
              </div>
              <span style={{
                fontFamily: 'Cinzel, serif',
                fontSize: '0.9rem',
                fontWeight: 700,
                background: 'linear-gradient(135deg, #FF9933, #ffb347)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                letterSpacing: '0.06em',
              }}>VEDHA AI</span>
            </button>

            {/* Current session title */}
            {activeId && (
              <span style={{
                fontSize: '0.78rem',
                color: '#3a3a55',
                fontFamily: 'Outfit, sans-serif',
                overflow: 'hidden',
                textOverflow: 'ellipsis',
                whiteSpace: 'nowrap',
                maxWidth: 200,
              }}>
                — {sessions.find(s => s.id === activeId)?.title || 'Chat'}
              </span>
            )}

            <div style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: 10 }}>
              <IndianFlag size="sm" />
              <div style={{
                fontSize: '0.65rem',
                color: '#3a3a55',
                fontFamily: 'Outfit, sans-serif',
                letterSpacing: '0.1em',
                display: 'none',
              }} className="desktop-only">
                MADE IN INDIA
              </div>
            </div>
          </div>

          {/* Messages */}
          <div className="chat-area" style={{ flex: 1, overflow: 'auto', padding: '16px 0' }}>
            {isEmpty ? (
              // Welcome screen
              <div style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                minHeight: '60vh',
                padding: '32px 24px',
                textAlign: 'center',
              }}>
                <div style={{ marginBottom: 24, opacity: 0.6 }}>
                  <div className="animate-float">
                    <AshokaChakra size={56} />
                  </div>
                </div>
                <h1 style={{
                  fontFamily: 'Cinzel, serif',
                  fontSize: 'clamp(1.5rem, 4vw, 2rem)',
                  fontWeight: 600,
                  background: 'linear-gradient(135deg, #FF9933, #ffb347)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  marginBottom: 8,
                  letterSpacing: '0.05em',
                }}>
                  Namaste! I'm VedhaAI
                </h1>
                <p style={{
                  color: '#6b6b80',
                  marginBottom: 40,
                  fontSize: '0.95rem',
                  maxWidth: 400,
                  lineHeight: 1.7,
                }}>
                  India's own AI assistant. Ask me anything — I'm here to help with studies, coding, writing, business, and everything else.
                </p>

                {/* Starter questions */}
                <div style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
                  gap: 10,
                  maxWidth: 700,
                  width: '100%',
                }}>
                  {starters.map((s, i) => (
                    <button
                      key={i}
                      onClick={() => sendMessage(s)}
                      style={{
                        background: '#111118',
                        border: '1px solid #1e1e2e',
                        borderRadius: 10,
                        padding: '12px 16px',
                        color: '#8888aa',
                        fontSize: '0.82rem',
                        fontFamily: 'Outfit, sans-serif',
                        cursor: 'pointer',
                        textAlign: 'left',
                        transition: 'all 0.2s',
                        lineHeight: 1.5,
                      }}
                      onMouseEnter={e => {
                        (e.currentTarget).style.borderColor = '#FF993333'
                        ;(e.currentTarget).style.color = '#e8e8f0'
                      }}
                      onMouseLeave={e => {
                        (e.currentTarget).style.borderColor = '#1e1e2e'
                        ;(e.currentTarget).style.color = '#8888aa'
                      }}
                    >
                      "{s}"
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              <div style={{ maxWidth: 760, margin: '0 auto', width: '100%' }}>
                {messages.map((msg, i) => (
                  <ChatMessage key={i} message={msg} />
                ))}
                {isThinking && <ThinkingIndicator />}
                {error && (
                  <div style={{
                    margin: '8px 16px',
                    padding: '12px 16px',
                    background: '#ff444420',
                    border: '1px solid #ff444440',
                    borderRadius: 10,
                    color: '#ff6666',
                    fontSize: '0.875rem',
                    fontFamily: 'Outfit, sans-serif',
                  }}>
                    ⚠️ {error}
                  </div>
                )}
                <div ref={chatEndRef} />
              </div>
            )}
          </div>

          {/* Input area */}
          <div style={{
            padding: '12px 16px 20px',
            flexShrink: 0,
            background: 'rgba(9,9,15,0.95)',
            backdropFilter: 'blur(8px)',
          }}>
            <div style={{ maxWidth: 760, margin: '0 auto' }}>
              <div className="input-area" style={{
                display: 'flex',
                alignItems: 'flex-end',
                gap: 8,
                padding: '10px 14px',
                borderRadius: 14,
              }}>
                <textarea
                  ref={textareaRef}
                  value={input}
                  onChange={handleTextareaChange}
                  onKeyDown={handleKeyDown}
                  placeholder="Message VedhaAI..."
                  disabled={isThinking}
                  rows={1}
                  style={{
                    flex: 1,
                    background: 'transparent',
                    border: 'none',
                    outline: 'none',
                    color: '#e8e8f0',
                    fontFamily: 'Outfit, sans-serif',
                    fontSize: '0.95rem',
                    resize: 'none',
                    lineHeight: 1.6,
                    maxHeight: 200,
                    overflowY: 'auto',
                    paddingTop: 2,
                  }}
                />
                <button
                  onClick={() => sendMessage()}
                  disabled={!input.trim() || isThinking}
                  style={{
                    width: 36,
                    height: 36,
                    borderRadius: 8,
                    background: input.trim() && !isThinking
                      ? 'linear-gradient(135deg, #FF9933, #e8821f)'
                      : '#1e1e2e',
                    border: 'none',
                    cursor: input.trim() && !isThinking ? 'pointer' : 'not-allowed',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                    transition: 'all 0.2s',
                  }}
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5">
                    <path d="M22 2L11 13M22 2L15 22l-4-9-9-4 20-7z" />
                  </svg>
                </button>
              </div>
              <div style={{
                textAlign: 'center',
                marginTop: 8,
                fontSize: '0.7rem',
                color: '#2a2a3e',
                fontFamily: 'Outfit, sans-serif',
                letterSpacing: '0.05em',
              }}>
                🇮🇳 VedhaAI · Made in India · Press Enter to send, Shift+Enter for new line
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
