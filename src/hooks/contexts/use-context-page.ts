import { useState } from 'react'
import { TABS } from '@/types/contexto'

export default function useContextPage() {
  const [activeTab, setActiveTab] = useState('idiomas')

  const handleNext = () => {
    const currentIndex = TABS.findIndex((step) => step.value === activeTab)
    if (currentIndex < TABS.length - 1) {
      setActiveTab(TABS[currentIndex + 1].value)
    }
  }

  const handlePrev = () => {
    const currentIndex = TABS.findIndex((step) => step.value === activeTab)
    if (currentIndex > 0) {
      setActiveTab(TABS[currentIndex - 1].value)
    }
  }

  const currentStepIndex =
    TABS.findIndex((step) => step.value === activeTab) + 1

  return {
    activeTab,
    currentStepIndex,
    handleNext,
    handlePrev,
    setActiveTab,
  }
}
