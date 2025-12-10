"use client"

import { useState, useEffect } from "react"
import { WelcomeScreen } from "@/components/welcome-screen"
import { ConverterScreen } from "@/components/converter-screen"

export default function Home() {
  const [showWelcome, setShowWelcome] = useState(true)

  useEffect(() => {
    const hasVisited = localStorage.getItem("hasVisitedBefore")
    if (hasVisited) {
      setShowWelcome(false)
    }
  }, [])

  const handleGetStarted = () => {
    localStorage.setItem("hasVisitedBefore", "true")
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
