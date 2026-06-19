import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { APPLICATIONS } from "../data/pluxeeData";

const AppsModule: React.FC = () => {
  const [selectedApp, setSelectedApp] = useState<typeof APPLICATIONS[0] | null>(null);
  const [filter, setFilter] = useState<string>("all");

  const categories = ["all", ...Array.from(new Set(APPLICATIONS.map((a) => a.category)))];

  const filtered =
    filter === "all" ? APPLICATIONS : APPLICATIONS.filter((a) => a.category === filter);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-3xl font-bold text-slate-800">Catalogue des Applications</h2>
        <p className="text-slate-500 mt-1">Découvrez tous les outils et systèmes d'information utilisés chez Pluxee.</p>
      </div>

      {/* Category Filter */}
      <div className="flex flex-wrap gap-2">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setFilter(cat)}
            className={`px-4 py-2 rounded-xl text-sm font-semibold transition-all ${
              filter === cat
                ? "bg-green-500 text-white shadow-md"
                : "bg-white text-slate-600 border border-slate-200 hover:border-green-300 hover:text-green-600"
            }`}
          >
            {cat === "all" ? "Toutes" : cat}
          </button>
        ))}
      </div>

      <div className="grid lg:grid-cols-3 gap-5">
        {/* App Grid */}
        <div className="lg:col-span-2 grid sm:grid-cols-2 gap-4 content-start">
          {filtered.map((app, i) => (
            <motion.button
              key={app.id}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.05 }}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => setSelectedApp(selectedApp?.id === app.id ? null : app)}
              className={`text-left bg-white rounded-2xl p-5 shadow-sm border-2 transition-all ${
                selectedApp?.id === app.id
                  ? "shadow-md"
                  : "border-slate-100 hover:border-slate-200"
              }`}
              style={{ borderColor: selectedApp?.id === app.id ? app.color : undefined }}
            >
              <div className="flex items-start gap-3">
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl flex-shrink-0"
                  style={{ backgroundColor: app.bgColor }}
                >
                  {app.emoji}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <h3 className="font-bold text-slate-800">{app.name}</h3>
                    <span
                      className="text-xs px-2 py-0.5 rounded-full font-medium"
                      style={{ backgroundColor: app.bgColor, color: app.color }}
                    >
                      {app.category}
                    </span>
                  </div>
                  <p className="text-xs text-slate-500 mt-1 leading-relaxed line-clamp-2">
                    {app.description}
                  </p>
                </div>
              </div>
              <div className="mt-3 flex items-center gap-2">
                <div className="text-xs text-slate-400 flex items-center gap-1">
                  🏢 <span>{app.department}</span>
                </div>
              </div>
            </motion.button>
          ))}
        </div>

        {/* Detail Panel */}
        <div className="lg:col-span-1">
          <AnimatePresence mode="wait">
            {selectedApp ? (
              <motion.div
                key={selectedApp.id}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                className="bg-white rounded-2xl shadow-sm border border-slate-100 sticky top-6"
              >
                {/* App Header */}
                <div
                  className="p-5 rounded-t-2xl"
                  style={{ backgroundColor: selectedApp.bgColor }}
                >
                  <div className="flex items-center gap-3">
                    <div className="text-4xl">{selectedApp.emoji}</div>
                    <div>
                      <h3 className="text-xl font-bold" style={{ color: selectedApp.color }}>
                        {selectedApp.name}
                      </h3>
                      <span
                        className="text-xs font-semibold px-2 py-0.5 rounded-full bg-white/60"
                        style={{ color: selectedApp.color }}
                      >
                        {selectedApp.category}
                      </span>
                    </div>
                  </div>
                </div>

                {/* App Body */}
                <div className="p-5 space-y-5">
                  <div>
                    <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Description</h4>
                    <p className="text-slate-600 text-sm leading-relaxed">{selectedApp.description}</p>
                  </div>

                  <div>
                    <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Département</h4>
                    <span className="inline-block bg-slate-100 text-slate-700 text-sm px-3 py-1 rounded-lg font-medium">
                      🏢 {selectedApp.department}
                    </span>
                  </div>

                  <div>
                    <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Utilisateurs</h4>
                    <div className="flex flex-wrap gap-2">
                      {selectedApp.usedBy.map((u) => (
                        <span key={u} className="text-xs bg-slate-100 text-slate-600 px-2 py-1 rounded-full font-medium">
                          👤 {u}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Fonctionnalités</h4>
                    <div className="space-y-2">
                      {selectedApp.features.map((f) => (
                        <div key={f} className="flex items-center gap-2 text-sm text-slate-600">
                          <div
                            className="w-1.5 h-1.5 rounded-full flex-shrink-0"
                            style={{ backgroundColor: selectedApp.color }}
                          />
                          {f}
                        </div>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Flux Métier</h4>
                    <div
                      className="text-xs px-3 py-2 rounded-lg font-mono"
                      style={{ backgroundColor: selectedApp.bgColor, color: selectedApp.color }}
                    >
                      {selectedApp.flux}
                    </div>
                  </div>
                </div>
              </motion.div>
            ) : (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="bg-slate-50 rounded-2xl p-8 border-2 border-dashed border-slate-200 flex flex-col items-center justify-center text-center min-h-[300px]"
              >
                <div className="text-5xl mb-3">⚙️</div>
                <h3 className="font-bold text-slate-600 text-lg">Sélectionnez une application</h3>
                <p className="text-slate-400 text-sm mt-2">
                  Cliquez sur une application pour voir sa description, ses utilisateurs, ses fonctionnalités et ses flux associés.
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      
    </div>
  );
};

export default AppsModule;
