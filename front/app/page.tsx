"use client"

import { useState } from "react"
import { WelcomeScreen } from "@/components/welcome-screen"
import { ConverterScreen } from "@/components/converter-screen"

export default function Home() {
  const [showWelcome, setShowWelcome] = useState(true)

  const handleGetStarted = () => {
    setShowWelcome(false)
  }

  const handleSkip = () => {
    setShowWelcome(false)
  }

  if (showWelcome) {
    return <WelcomeScreen onGetStarted={handleGetStarted} onSkip={handleSkip} />
  }

  return <ConverterScreen />
}
