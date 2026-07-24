'use client'

import { useEffect } from 'react'

export function SoundEffects() {
  useEffect(() => {
    const createSound = (frequency: number, duration: number, volume: number) => {
      const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)()
      const oscillator = audioContext.createOscillator()
      const gainNode = audioContext.createGain()
      
      oscillator.connect(gainNode)
      gainNode.connect(audioContext.destination)
      
      oscillator.frequency.value = frequency
      oscillator.type = 'sine'
      
      gainNode.gain.setValueAtTime(volume, audioContext.currentTime)
      gainNode.gain.exponentialRampToValueAtTime(0.001, audioContext.currentTime + duration)
      
      oscillator.start(audioContext.currentTime)
      oscillator.stop(audioContext.currentTime + duration)
    }

    const playHover = () => createSound(600, 0.08, 0.1)
    const playClick = () => createSound(800, 0.1, 0.15)
    const playSuccess = () => {
      createSound(523, 0.15, 0.15)
      setTimeout(() => createSound(659, 0.15, 0.15), 150)
      setTimeout(() => createSound(784, 0.2, 0.15), 300)
    }

    const elements = document.querySelectorAll('a, button, .hover-sound')
    
    const handleHover = () => playHover()
    const handleClick = () => playClick()

    elements.forEach((el) => {
      el.addEventListener('mouseenter', handleHover)
      el.addEventListener('click', handleClick)
    })

    const form = document.querySelector('form')
    if (form) {
      form.addEventListener('submit', () => {
        setTimeout(playSuccess, 300)
      })
    }

    return () => {
      elements.forEach((el) => {
        el.removeEventListener('mouseenter', handleHover)
        el.removeEventListener('click', handleClick)
      })
    }
  }, [])

  return null
}