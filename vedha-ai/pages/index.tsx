import Head from 'next/head'
import { useEffect, useState } from 'react'
import LaunchScreen from '../components/LaunchScreen'
import HomePage from '../components/HomePage'

export default function Index() {
  const [launched, setLaunched] = useState(false)
  const [showLaunch, setShowLaunch] = useState(true)

  useEffect(() => {
    // Skip launch animation if already seen in this session
    const seen = sessionStorage.getItem('vedha-launched')
    if (seen) {
      setShowLaunch(false)
      setLaunched(true)
    }
  }, [])

  const handleLaunchComplete = () => {
    setLaunched(true)
    sessionStorage.setItem('vedha-launched', '1')
    setTimeout(() => setShowLaunch(false), 700)
  }

  return (
    <>
      <Head>
        <title>VedhaAI — India's Own AI Assistant</title>
        <meta name="description" content="VedhaAI is India's most advanced conversational AI assistant. Made by Indians, Made in India, Made for India. Ask anything, get intelligent answers." />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta property="og:title" content="VedhaAI — India's Own AI Assistant" />
        <meta property="og:description" content="India's most advanced AI. Built in India for India." />
        <meta name="theme-color" content="#09090f" />
        <link rel="icon" href="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><text y='.9em' font-size='90'>🇮🇳</text></svg>" />
      </Head>

      {showLaunch && <LaunchScreen onComplete={handleLaunchComplete} />}
      <div style={{ opacity: launched ? 1 : 0, transition: 'opacity 0.5s ease-out' }}>
        <HomePage />
      </div>
    </>
  )
}
