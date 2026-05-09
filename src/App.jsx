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
import OnboardingForm from './components/OnboardingForm'
import Dashboard from './components/Dashboard'

function App() {
  const [showSystemCheck, setShowSystemCheck] = useState(false);
  const [showSchematics, setShowSchematics] = useState(false);
  const [currentView, setCurrentView] = useState('main'); // 'main', 'onboarding', 'dashboard'

  return (
    <div className="bg-background text-on-background selection:bg-primary-container selection:text-on-primary-container font-body-md dark min-h-screen [perspective:1000px] flex flex-col">
      <BotFollower />
      
      {/* View Navigation */}
      <div className="fixed top-24 right-4 z-50 flex flex-col gap-2">
        <button 
          onClick={() => setCurrentView('main')}
          className={`px-4 py-2 text-xs font-mono rounded border ${currentView === 'main' ? 'bg-cyan-500/30 border-cyan-400 text-cyan-200' : 'bg-black/50 border-gray-600 text-gray-400'}`}
        >
          SITE
        </button>
        <button 
          onClick={() => setCurrentView('onboarding')}
          className={`px-4 py-2 text-xs font-mono rounded border ${currentView === 'onboarding' ? 'bg-cyan-500/30 border-cyan-400 text-cyan-200' : 'bg-black/50 border-gray-600 text-gray-400'}`}
        >
          ONBOARDING
        </button>
        <button 
          onClick={() => setCurrentView('dashboard')}
          className={`px-4 py-2 text-xs font-mono rounded border ${currentView === 'dashboard' ? 'bg-cyan-500/30 border-cyan-400 text-cyan-200' : 'bg-black/50 border-gray-600 text-gray-400'}`}
        >
          DASHBOARD
        </button>
      </div>

      <Header onBattleReady={() => setShowSystemCheck(true)} />
      
      <main className="pt-[80px] flex-grow">
        {currentView === 'main' && (
          <>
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
          </>
        )}
        
        {currentView === 'onboarding' && (
          <div className="py-20 min-h-[80vh] flex items-center justify-center relative z-10">
            <OnboardingForm onComplete={() => setCurrentView('dashboard')} />
          </div>
        )}
        
        {currentView === 'dashboard' && (
          <div className="py-20 relative z-10">
            <Dashboard />
          </div>
        )}
      </main>
      
      {currentView === 'main' && <Footer />}
      
      {showSystemCheck && <SystemCheckOverlay onClose={() => setShowSystemCheck(false)} />}
      {showSchematics && <SchematicsModal onClose={() => setShowSchematics(false)} />}
    </div>
  )
}

export default App
