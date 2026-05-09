import React, { useState } from 'react'
import Header from './components/Header'
import Hero from './components/Hero'
import TechnicalSpecs from './components/TechnicalSpecs'
import HardwareSpecs from './components/HardwareSpecs'
import CombatLogic from './components/CombatLogic'
import Gallery from './components/Gallery'
import Mission from './components/Mission'
import Engineers from './components/Engineers'
import Footer from './components/Footer'
import BotFollower from './components/BotFollower'
import SystemCheckOverlay from './components/SystemCheckOverlay'
import SchematicsModal from './components/SchematicsModal'

function App() {
  const [showSystemCheck, setShowSystemCheck] = useState(false);
  const [showSchematics, setShowSchematics] = useState(false);

  return (
    <div className="bg-background text-on-background selection:bg-primary-container selection:text-on-primary-container font-body-md dark min-h-screen [perspective:1000px]">
      <BotFollower />
      <Header onBattleReady={() => setShowSystemCheck(true)} />
      <main className="pt-[80px]">
        <Hero 
          onBattleReady={() => setShowSystemCheck(true)}
          onViewSchematics={() => setShowSchematics(true)}
        />
        <TechnicalSpecs />
        <HardwareSpecs />
        <CombatLogic />
        <Gallery />
        <Mission />
        <Engineers />
      </main>
      <Footer />
      
      {showSystemCheck && <SystemCheckOverlay onClose={() => setShowSystemCheck(false)} />}
      {showSchematics && <SchematicsModal onClose={() => setShowSchematics(false)} />}
    </div>
  )
}

export default App
