import { useState } from 'react'
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter'
import { vscDarkPlus } from 'react-syntax-highlighter/dist/cjs/styles/prism'
import IndianFlag from './IndianFlag'

interface Message {
  role: 'user' | 'assistant'
  content: string
}

function CopyButton({ text }: { text: string }) {
  const [copied, setCopied] = useState(false)
  const copy = async () => {
    await navigator.clipboard.writeText(text)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }
  return (
    <button onClick={copy} style={{
      background: 'transparent',
      border: '1px solid #2a2a3e',
      borderRadius: 6,
      padding: '4px 10px',
      color: copied ? '#138808' : '#6b6b80',
      fontSize: '0.75rem',
      cursor: 'pointer',
      fontFamily: 'Outfit, sans-serif',
      transition: 'all 0.2s',
    }}>
      {copied ? '✓ Copied' : 'Copy'}
    </button>
  )
}

export default function ChatMessage({ message }: { message: Message }) {
  const isUser = message.role === 'user'

  if (isUser) {
    return (
      <div style={{ display: 'flex', justifyContent: 'flex-end', padding: '8px 16px', animation: 'fadeIn 0.3s ease-out' }}>
        <div className="chat-bubble-user" style={{
          maxWidth: '75%',
          padding: '12px 16px',
          borderRadius: '16px 16px 4px 16px',
          fontSize: '0.95rem',
          lineHeight: 1.6,
          fontFamily: 'Outfit, sans-serif',
        }}>
          {message.content}
        </div>
        <div style={{
          width: 32,
          height: 32,
          borderRadius: '50%',
          background: 'linear-gradient(135deg, #FF9933, #e8821f)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          marginLeft: 8,
          flexShrink: 0,
          fontSize: '0.8rem',
          color: 'white',
          fontWeight: 700,
          fontFamily: 'Cinzel, serif',
        }}>
          U
        </div>
      </div>
    )
  }

  return (
    <div style={{ display: 'flex', padding: '8px 16px', gap: 12, animation: 'fadeIn 0.3s ease-out' }}>
      {/* VedhaAI avatar */}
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
        boxShadow: '0 0 10px #FF993322',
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

      <div style={{ flex: 1, maxWidth: 'calc(100% - 60px)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 6 }}>
          <span style={{ fontFamily: 'Cinzel, serif', fontSize: '0.8rem', color: '#FF9933', fontWeight: 600 }}>VedhaAI</span>
          <IndianFlag size="sm" />
        </div>

        <div className="chat-bubble-ai" style={{
          padding: '14px 16px',
          borderRadius: '4px 16px 16px 16px',
          fontSize: '0.95rem',
        }}>
          <div className="prose-chat">
            <ReactMarkdown
              remarkPlugins={[remarkGfm]}
              components={{
                // eslint-disable-next-line @typescript-eslint/no-explicit-any
                code({ inline, className, children, ...props }: any) {
                  const match = /language-(\w+)/.exec(className || '')
                  const codeString = String(children).replace(/\n$/, '')

                  if (!inline && match) {
                    return (
                      <div className="code-block" style={{ margin: '8px 0' }}>
                        <div className="code-header">
                          <span style={{ fontSize: '0.75rem', color: '#6b6b80', fontFamily: 'JetBrains Mono, monospace' }}>
                            {match[1]}
                          </span>
                          <CopyButton text={codeString} />
                        </div>
                        <SyntaxHighlighter
                          style={vscDarkPlus}
                          language={match[1]}
                          PreTag="div"
                          customStyle={{
                            margin: 0,
                            background: 'transparent',
                            padding: '16px',
                            fontSize: '0.85rem',
                          }}
                          {...props}
                        >
                          {codeString}
                        </SyntaxHighlighter>
                      </div>
                    )
                  }

                  return (
                    <code className={className} {...props}>
                      {children}
                    </code>
                  )
                },
              }}
            >
              {message.content}
            </ReactMarkdown>
          </div>
        </div>

        {/* Copy full response */}
        <div style={{ marginTop: 6, display: 'flex', gap: 8 }}>
          <CopyButton text={message.content} />
        </div>
      </div>
    </div>
  )
}
