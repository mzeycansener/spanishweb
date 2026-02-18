import { useState } from 'react';
import { MainLayout } from './layouts/MainLayout';
import { Navbar } from './components/ui/Navbar';
import { Footer } from './components/ui/Footer';
import { motion, AnimatePresence } from 'framer-motion';
import { UnitWorldMap } from './components/ui/unit-world-map';
import { HeroSection } from './components/landing/HeroSection';
import { FeatureNavigation } from './components/landing/FeatureNavigation';
import { CultureSection } from './components/landing/culture-section';
import { ChatDemo } from './components/landing/chat-demo';
import type { Unit } from './features/curriculum/UnitView';
import { UnitView } from './features/curriculum/UnitView';
import { MistakeHub } from './features/gamification/MistakeHub';
import { Passport } from './features/gamification/Passport';
import { ShopView } from './features/shop/ShopView';
import { ProfileView } from './features/profile/ProfileView';
import { LeaderboardView } from './features/leaderboard/LeaderboardView';
import { SettingsView } from './features/settings/SettingsView';
import curriculumData from './data/curriculum.json';

function App() {
  const [selectedUnit, setSelectedUnit] = useState<Unit | null>(null);
  const [showMistakes, setShowMistakes] = useState(false);
  const [showPassport, setShowPassport] = useState(false);
  const [showCulture, setShowCulture] = useState(false); // Controls Culture Overlay
  const [showChat, setShowChat] = useState(false); // Controls Chat Demo Overlay
  const [currentView, setCurrentView] = useState('lobby'); // Default to lobby (World Map)

  // New state to control transition from Landing Page to Main App
  const [hasStarted, setHasStarted] = useState(false);

  // Load initial progress from localStorage or default to 1
  const [maxUnlockedUnit, setMaxUnlockedUnit] = useState(() => {
    const saved = localStorage.getItem('maxUnlockedUnit');
    return saved ? parseInt(saved, 10) : 1;
  });

  const handleUnitComplete = (unitId: number) => {
    if (unitId >= maxUnlockedUnit) {
      const nextUnit = unitId + 1;
      setMaxUnlockedUnit(nextUnit);
      localStorage.setItem('maxUnlockedUnit', nextUnit.toString());
    }
    setSelectedUnit(null);
  };

  const handleFeatureNavigation = (section: string) => {
    if (section === 'learn') {
      // Transition to Main App
      setHasStarted(true);
      setCurrentView('lobby');
    } else if (section === 'chat') {
      setShowChat(true); // Open Chat Demo Overlay
    } else if (section === 'culture') {
      setShowCulture(true); // Open Culture Overlay
    } else if (section === 'arena') {
      setHasStarted(true);
      setCurrentView('leaderboard');
    }
  };

  // We need to type-cast the json data because it might have optional fields missing
  // which is allowed by our new Unit interface
  // Using explicit casting for lesson types
  const units = curriculumData.map(u => ({
    ...u,
    lessons: u.lessons?.map(l => ({
      ...l,
      type: l.type as "flashcard" | "quiz" | "dialogue"
    }))
  })) as Unit[];

  return (
    <>
      <AnimatePresence mode="wait">
        {!hasStarted && (
          <motion.div
            key="landing"
            exit={{ opacity: 0, y: -20, transition: { duration: 0.5 } }}
          >
            <HeroSection />
            <FeatureNavigation onSectionSelect={handleFeatureNavigation} />
            <Footer />
          </motion.div>
        )}

        <AnimatePresence>
          {showCulture && (
            <CultureSection onBack={() => setShowCulture(false)} />
          )}
          {showChat && (
            <ChatDemo onBack={() => setShowChat(false)} />
          )}
        </AnimatePresence>

        {hasStarted && (
          <>
            <Navbar currentView={currentView} onNavigate={setCurrentView} />
            <motion.div
              key="app"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1, transition: { duration: 0.8 } }}
            >
              <MainLayout currentView={currentView} onNavigate={setCurrentView}>
                <header className="mb-8">
                  <motion.h1
                    initial={{ y: -20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    className="text-4xl font-extrabold text-white mb-2 text-shadow"
                  >
                    {currentView === 'lobby' ? 'Hola, Hero! 👋' : ''}
                  </motion.h1>
                </header>

                {/* View Switcher */}
                <AnimatePresence mode="wait">
                  {currentView === 'lobby' && (
                    <motion.div
                      key="lobby"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className="mb-12"
                    >
                      {/* Only show sub-header in lobby */}
                      <p className="text-lg text-gray-300 mb-8">Your journey to B1 continues here.</p>
                      <UnitWorldMap
                        units={units}
                        maxUnlockedUnit={maxUnlockedUnit}
                        onUnitClick={(unit) => {
                          // Double check locking logic here for safety
                          if (unit.unit_id > maxUnlockedUnit) return;
                          // Find the full unit object from our processed 'units' array to get the lessons
                          const fullUnit = units.find(u => u.unit_id === unit.unit_id);
                          if (fullUnit) setSelectedUnit(fullUnit);
                        }}
                      />
                    </motion.div>
                  )}

                  {currentView === 'shop' && <ShopView key="shop" />}
                  {currentView === 'profile' && <ProfileView key="profile" />}
                  {currentView === 'leaderboard' && <LeaderboardView key="leaderboard" />}
                  {currentView === 'settings' && <SettingsView key="settings" />}
                </AnimatePresence>

                {/* Temporary Debug Controls to open units & gamification features */}
                <div className="fixed bottom-8 right-8 flex flex-col gap-2 md:flex-row z-50">
                  <button
                    onClick={() => setShowMistakes(true)}
                    className="px-6 py-3 rounded-xl bg-red-500 text-white font-bold shadow-lg hover:scale-105 transition-transform text-sm md:text-base border border-red-400"
                  >
                    💔 Mistakes
                  </button>
                  <button
                    onClick={() => setShowPassport(true)}
                    className="px-6 py-3 rounded-xl bg-amber-500 text-white font-bold shadow-lg hover:scale-105 transition-transform text-sm md:text-base border border-amber-400"
                  >
                    🛂 Passport
                  </button>
                </div>

                {/* Modals */}
                <AnimatePresence>
                  {selectedUnit && (
                    <UnitView
                      unit={selectedUnit as any}
                      onClose={() => setSelectedUnit(null)}
                      onComplete={() => handleUnitComplete(selectedUnit.unit_id)}
                    />
                  )}
                  {showMistakes && <MistakeHub onClose={() => setShowMistakes(false)} />}
                  {showPassport && <Passport onClose={() => setShowPassport(false)} />}
                </AnimatePresence>
              </MainLayout>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}

export default App;
