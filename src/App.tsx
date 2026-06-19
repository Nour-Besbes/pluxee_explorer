import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Sidebar from "./components/Sidebar";
import HomeModule from "./modules/HomeModule";
import EcosystemModule from "./modules/EcosystemModule";
import AppsModule from "./modules/AppsModule";
import SearchModule from "./modules/SearchModule";
import OnboardingModule from "./modules/OnboardingModule";
import QuizModule from "./modules/QuizModule";
import AIModule from "./modules/AIModule";
import { iconMap } from "./iconMap";

type Module = "home" | "ecosystem" | "apps" | "search" | "onboarding" | "quiz" | "ai";

const MODULE_TITLES: Record<Module, string> = {
  home: "Accueil – Pluxee Explorer",
  ecosystem: "Cartographie de l'Écosystème",
  apps: "Catalogue des Applications",
  search: "Recherche Intelligente",
  onboarding: "Parcours d'Intégration",
  quiz: "Quiz de Validation",
  ai: "Ask Pluxee AI",
};

const MODULE_STEP_MAP: Partial<Record<Module, number>> = {
  home: 1,
  ecosystem: 2,
  apps: 3,
  quiz: 5,
};

const SearchIcon = iconMap["Search"];

const App: React.FC = () => {
  const [activeModule, setActiveModule] = useState<Module>("home");
  const [completedSteps, setCompletedSteps] = useState<number[]>([]);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const onboardingProgress = Math.round(
    (completedSteps.length / 5) * 100
  );

  const handleNavigate = (module: Module) => {
    setActiveModule(module);
    setIsMobileMenuOpen(false);
    // Auto-mark step as visited
    const stepId = MODULE_STEP_MAP[module];
    if (stepId && !completedSteps.includes(stepId)) {
      // Don't auto-complete, just navigate
    }
  };

  const handleCompleteStep = (stepId: number) => {
    setCompletedSteps((prev) => {
      if (prev.includes(stepId)) return prev;
      return [...prev, stepId];
    });
  };

  const handleQuizComplete = () => {
    handleCompleteStep(5);
  };

  // Unlock step 4 when ecosystem is visited
  useEffect(() => {
    // Step 4 about flows is in ecosystem module
  }, [activeModule]);

  const renderModule = () => {
    switch (activeModule) {
      case "home":
        return <HomeModule onNavigate={handleNavigate} />;
      case "ecosystem":
        return <EcosystemModule />;
      case "apps":
        return <AppsModule />;
      case "search":
        return <SearchModule />;
      case "onboarding":
        return (
          <OnboardingModule
            onNavigate={handleNavigate}
            completedSteps={completedSteps}
            onCompleteStep={handleCompleteStep}
          />
        );
      case "quiz":
        return <QuizModule onComplete={handleQuizComplete} />;
      case "ai":
        return <AIModule />;
      default:
        return <HomeModule onNavigate={handleNavigate} />;
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 font-inter">
      {/* Desktop Sidebar */}
      <div className="hidden lg:block">
        <Sidebar
          activeModule={activeModule}
          onNavigate={handleNavigate}
          onboardingProgress={onboardingProgress}
        />
      </div>

      {/* Mobile Header */}
      <div className="lg:hidden fixed top-0 left-0 right-0 z-50 bg-slate-900 text-white px-4 py-3 flex items-center justify-between shadow-lg">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-gradient-to-br from-green-400 to-green-600 rounded-lg flex items-center justify-center font-bold text-sm">
            P
          </div>
          <div>
            <span className="font-bold">Pluxee</span>
            <span className="text-green-400 ml-1">Explorer</span>
          </div>
        </div>
        <button
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="p-2 hover:bg-white/10 rounded-lg transition-colors"
        >
          {isMobileMenuOpen ? "✕" : "☰"}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ x: "-100%" }}
            animate={{ x: 0 }}
            exit={{ x: "-100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="lg:hidden fixed inset-0 z-40 pt-14"
          >
            <div className="h-full w-64">
              <Sidebar
                activeModule={activeModule}
                onNavigate={handleNavigate}
                onboardingProgress={onboardingProgress}
              />
            </div>
            <div
              className="absolute inset-0 bg-black/50 -z-10"
              onClick={() => setIsMobileMenuOpen(false)}
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Content */}
      <main className="lg:ml-64 min-h-screen">
        {/* Top Bar */}
        <div className="sticky top-0 z-30 bg-white/80 backdrop-blur border-b border-slate-200 px-6 py-4 lg:mt-0 mt-14">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="font-bold text-slate-800 text-lg">{MODULE_TITLES[activeModule]}</h1>
              <div className="flex items-center gap-2 text-xs text-slate-400">
                <span>Pluxee Tunisie</span>
                <span>•</span>
                <span>Plateforme d'Onboarding Interactif</span>
                <span>•</span>
                <span className="text-green-500 font-semibold">{onboardingProgress}% complété</span>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <button
                onClick={() => handleNavigate("search")}
                className="hidden sm:flex items-center gap-2 px-3 py-2 text-sm text-slate-500 bg-slate-100 hover:bg-slate-200 rounded-xl transition-colors"
              >
               

                <div className="flex items-center gap-2">
                {SearchIcon && <SearchIcon size={18} />}
                <span>Rechercher...</span>
              </div>
              </button>
              <button
                onClick={() => handleNavigate("ai")}
                className="flex items-center gap-2 px-3 py-2 text-sm text-white bg-gradient-to-r from-green-500 to-emerald-600  rounded-xl hover:opacity-90 transition-opacity shadow-sm"
              >
                
                <span className="hidden sm:inline">Ask AI</span>
              </button>
            </div>
          </div>
        </div>

        {/* Page Content */}
        <div className="p-6">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeModule}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
            >
              {renderModule()}
            </motion.div>
          </AnimatePresence>
        </div>
      </main>
    </div>
  );
};

export default App;
