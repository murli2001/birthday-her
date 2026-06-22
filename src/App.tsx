import { useState } from 'react'
import { AnimatePresence } from 'framer-motion'
import { Starfield } from './components/Starfield'
import { LandingPage } from './components/LandingPage'
import { PinLock } from './components/PinLock'
import { UnlockCelebration } from './components/UnlockCelebration'
import { BirthdayHero } from './components/BirthdayHero'
import { MakeAWish } from './components/MakeAWish'
import { LoveLetter } from './components/LoveLetter'
import { CutTheCake } from './components/CutTheCake'
import { PhotoGallery } from './components/PhotoGallery'
import { CatCelebration } from './components/CatCelebration'
import { MusicPlayer } from './components/MusicPlayer'
import { RealGift } from './components/RealGift'
import { FourWishes } from './components/FourWishes'
import './App.css'

type Screen = 'landing' | 'pin' | 'celebration' | 'main'

function App() {
  const [screen, setScreen] = useState<Screen>('landing')
  const [fromCelebration, setFromCelebration] = useState(false)

  const handleUnlock = () => setScreen('celebration')

  const handleCelebrationComplete = () => {
    setFromCelebration(true)
    setScreen('main')
  }

  return (
    <>
      <Starfield />

      <AnimatePresence mode="wait">
        {screen === 'landing' && (
          <LandingPage key="landing" onContinue={() => setScreen('pin')} />
        )}
        {screen === 'pin' && (
          <PinLock key="pin" onUnlock={handleUnlock} />
        )}
        {screen === 'celebration' && (
          <UnlockCelebration key="celebration" onComplete={handleCelebrationComplete} />
        )}
      </AnimatePresence>

      {screen === 'main' && (
        <main className="main-content">
          <BirthdayHero fromCelebration={fromCelebration} />
          <MakeAWish />
          <LoveLetter />
          <CutTheCake />
          <PhotoGallery variant="her" />
          <CatCelebration />
          <PhotoGallery variant="ours" />
          <MusicPlayer />
          <RealGift />
          <FourWishes />
        </main>
      )}
    </>
  )
}

export default App
