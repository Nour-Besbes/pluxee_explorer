import React from "react";
import { motion } from "framer-motion";
import { Home, Map, AppWindow, Search, Target, Trophy, Bot } from "lucide-react";

type Module = "home" | "ecosystem" | "apps" | "search" | "onboarding" | "quiz" | "ai";

interface SidebarProps {
  activeModule: Module;
  onNavigate: (module: Module) => void;
  onboardingProgress: number;
}

const navItems: {
  id: Module;
  label: string;
  icon: any;
  description: string;
}[]  = [
  { id: "home", label: "Accueil", icon: Home, description: "Vue d'ensemble Pluxee" },
  { id: "onboarding", label: "Parcours", icon: Target, description: "Intégration guidée" },
  { id: "ecosystem", label: "Écosystème", icon: Map, description: "Cartographie & flux" },
  { id: "apps", label: "Applications", icon: AppWindow, description: "Catalogue des outils" },
  { id: "search", label: "Recherche", icon: Search, description: "Recherche intelligente" },

  { id: "quiz", label: "Quiz", icon: Trophy, description: "Validation des connaissances" },
  { id: "ai", label: "Ask Pluxee AI", icon: Bot, description: "Assistant intelligent" },
];

const Sidebar: React.FC<SidebarProps> = ({ activeModule, onNavigate, onboardingProgress }) => {
  return (
    <aside className="fixed left-0 top-0 h-full w-64 bg-gradient-to-b from-slate-900 to-slate-800 text-white flex flex-col shadow-2xl z-50">
      {/* Logo */}
      <div className="p-5 border-b border-slate-700">
        <div className="flex items-center gap-3">
           <img
      src="./logo.jpg" 
      alt="Pluxee Logo"
      className="w-50 h-20 object-contain"
    />
          
        </div>
        <div className="mt-3">
          <div className="flex justify-between text-xs text-slate-400 mb-1">
            <span>Progression</span>
            <span className="text-green-400 font-medium">{onboardingProgress}%</span>
          </div>
          <div className="h-1.5 bg-slate-700 rounded-full overflow-hidden">
            <motion.div
              className="h-full bg-gradient-to-r from-green-400 to-emerald-500 rounded-full"
              initial={{ width: 0 }}
              animate={{ width: `${onboardingProgress}%` }}
              transition={{ duration: 0.5 }}
            />
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-3 space-y-1 overflow-y-auto">
        {navItems.map((item) => (
          <motion.button
            key={item.id}
            onClick={() => onNavigate(item.id)}
            whileHover={{ x: 4 }}
            whileTap={{ scale: 0.98 }}
            className={`w-full flex items-center gap-3 px-3 py-3 rounded-xl text-left transition-all duration-200 group ${
              activeModule === item.id
                ? "bg-green-500/20 text-white border border-green-500/30"
                : "text-slate-400 hover:text-white hover:bg-slate-700/50"
            }`}
          >
            <item.icon size={20} />
            <div className="flex-1 min-w-0">
              <div
                className={`font-medium text-sm ${activeModule === item.id ? "text-green-400" : "text-slate-300 group-hover:text-white"}`}
              >
                {item.label}
              </div>
              <div className="text-xs text-slate-500 truncate">{item.description}</div>
            </div>
            {activeModule === item.id && (
              <div className="w-1.5 h-1.5 bg-green-400 rounded-full flex-shrink-0" />
            )}
            {item.id === "ai" && (
              <span className="text-xs bg-gradient-to-r from-purple-500 to-pink-500 text-white px-1.5 py-0.5 rounded-full font-medium flex-shrink-0">
                NEW
              </span>
            )}
          </motion.button>
        ))}
      </nav>

      {/* Footer */}
      <div className="p-4 border-t border-slate-700">
        <div className="text-xs text-slate-500 text-center">
          <div className="font-medium text-slate-400">Pluxee Tunisie</div>
          <div>@copyright-2026</div>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
