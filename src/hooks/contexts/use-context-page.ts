import { useState } from 'react'
import { steps } from '@/types/contexto'

export default function useContextPage() {
  const [activeTab, setActiveTab] = useState('idiomas')

  const handleNext = () => {
    const currentIndex = steps.findIndex((step) => step.value === activeTab)
    if (currentIndex < steps.length - 1) {
      setActiveTab(steps[currentIndex + 1].value)
    }
  }

  const handlePrev = () => {
    const currentIndex = steps.findIndex((step) => step.value === activeTab)
    if (currentIndex > 0) {
      setActiveTab(steps[currentIndex - 1].value)
    }
  }

  const currentStepIndex =
    steps.findIndex((step) => step.value === activeTab) + 1

  return {
    activeTab,
    currentStepIndex,
    handleNext,
    handlePrev,
    setActiveTab,
  }
}
