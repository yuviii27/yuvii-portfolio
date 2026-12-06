import { useState, useEffect } from 'react'

export default function useIsLowPower() {
  const [isLowPower, setIsLowPower] = useState(false)

  useEffect(() => {
    const isMobile = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent)
    const smallScreen = window.innerWidth < 768
    const fewCores = navigator.hardwareConcurrency && navigator.hardwareConcurrency <= 4
    setIsLowPower(isMobile && (smallScreen || fewCores))
  }, [])

  return isLowPower
}
