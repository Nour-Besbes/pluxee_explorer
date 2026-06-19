import React from "react";
import { motion } from "framer-motion";
import { ONBOARDING_STEPS } from "../data/pluxeeData";

type Module = "home" | "ecosystem" | "apps" | "search" | "onboarding" | "quiz" | "ai";

interface OnboardingModuleProps {
  onNavigate: (module: Module) => void;
  completedSteps: number[];
  onCompleteStep: (stepId: number) => void;
}

const OnboardingModule: React.FC<OnboardingModuleProps> = ({ onNavigate, completedSteps, onCompleteStep }) => {
  const progress = Math.round((completedSteps.length / ONBOARDING_STEPS.length) * 100);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-3xl font-bold text-slate-800">Parcours d'Intégration</h2>
        <p className="text-slate-500 mt-1">
          Suivez ce parcours guidé pour maîtriser rapidement l'écosystème Pluxee.
        </p>
      </div>

      {/* Progress Overview */}
      <div className="bg-gradient-to-r from-green-600 to-emerald-600 rounded-2xl p-6 text-white">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="text-xl font-bold">Votre progression</h3>
            <p className="text-green-200 text-sm">
              {completedSteps.length} étape{completedSteps.length !== 1 ? "s" : ""} complétée{completedSteps.length !== 1 ? "s" : ""} sur {ONBOARDING_STEPS.length}
            </p>
          </div>
          <div className="text-right">
            <div className="text-4xl font-extrabold">{progress}%</div>
            <div className="text-green-200 text-sm">Complété</div>
          </div>
        </div>
        <div className="h-3 bg-white/20 rounded-full overflow-hidden">
          <motion.div
            className="h-full bg-white rounded-full"
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          />
        </div>
        {progress === 100 && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-4 bg-white/20 rounded-xl px-4 py-3 text-center font-bold"
          >
            🎉 Félicitations ! Tu as complété le parcours d'intégration !
          </motion.div>
        )}
      </div>

      {/* Steps */}
      <div className="space-y-4">
        {ONBOARDING_STEPS.map((step, index) => {
          const isCompleted = completedSteps.includes(step.id);
          const isNext = !isCompleted && (index === 0 || completedSteps.includes(ONBOARDING_STEPS[index - 1]?.id));
          const isLocked = !isCompleted && !isNext;

          return (
            <motion.div
              key={step.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              className={`bg-white rounded-2xl border-2 transition-all overflow-hidden ${
                isCompleted
                  ? "border-green-200"
                  : isNext
                  ? "border-blue-200 shadow-md"
                  : "border-slate-100 opacity-70"
              }`}
            >
              <div className="p-5 flex items-start gap-4">
                {/* Step number / status */}
                <div
                  className="w-14 h-14 rounded-2xl flex items-center justify-center text-2xl flex-shrink-0"
                  style={{
                    backgroundColor: isCompleted
                      ? "#dcfce7"
                      : isNext
                      ? "#dbeafe"
                      : "#f1f5f9",
                  }}
                >
                  {isCompleted ? "✅" : isLocked ? "🔒" : step.icon}
                </div>

                <div className="flex-1">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <div className="flex items-center gap-2 flex-wrap">
                        <h3
                          className={`font-bold text-lg ${
                            isCompleted
                              ? "text-green-700"
                              : isNext
                              ? "text-slate-800"
                              : "text-slate-500"
                          }`}
                        >
                          Étape {step.id} – {step.title}
                        </h3>
                        {isNext && !isCompleted && (
                          <span className="text-xs bg-blue-100 text-blue-700 px-2 py-0.5 rounded-full font-bold animate-pulse">
                            EN COURS
                          </span>
                        )}
                        {isCompleted && (
                          <span className="text-xs bg-green-100 text-green-700 px-2 py-0.5 rounded-full font-bold">
                            ✓ COMPLÉTÉ
                          </span>
                        )}
                      </div>
                      <p className="text-slate-500 text-sm mt-1">{step.description}</p>
                      <div className="flex items-center gap-3 mt-2">
                        <span className="text-xs text-slate-400">⏱ {step.duration}</span>
                      </div>
                    </div>
                  </div>

                  {!isLocked && (
                    <div className="mt-4 flex gap-3">
                      <motion.button
                        whileHover={{ scale: 1.03 }}
                        whileTap={{ scale: 0.97 }}
                        onClick={() => onNavigate(step.module as Module)}
                        className="px-4 py-2 rounded-xl text-sm font-semibold transition-all"
                        style={{
                          backgroundColor: step.color + "20",
                          color: step.color,
                        }}
                      >
                        {isCompleted ? "🔄 Revoir" : "▶ Commencer"} le module
                      </motion.button>
                      {!isCompleted && (
                        <motion.button
                          whileHover={{ scale: 1.03 }}
                          whileTap={{ scale: 0.97 }}
                          onClick={() => onCompleteStep(step.id)}
                          className="px-4 py-2 rounded-xl text-sm font-semibold bg-green-50 text-green-700 border border-green-200 hover:bg-green-100 transition-all"
                        >
                          ✅ Marquer comme fait
                        </motion.button>
                      )}
                    </div>
                  )}
                </div>
              </div>

              {/* Progress bar for next step */}
              {isNext && (
                <div className="h-1 bg-slate-100">
                  <div className="h-full bg-blue-400 w-1/3 rounded-full" />
                </div>
              )}
            </motion.div>
          );
        })}
      </div>

      {/* Tips */}
      <div className="bg-amber-50 border border-amber-200 rounded-2xl p-5">
        <h3 className="font-bold text-amber-800 flex items-center gap-2 mb-3">
          <span>💡</span> Conseils pour votre intégration
        </h3>
        <ul className="space-y-2">
          {[
            "Prenez des notes sur les applications que vous utiliserez dans votre département.",
            "N'hésitez pas à explorer le module Écosystème pour visualiser les flux métier.",
            "Utilisez l'assistant IA 'Ask Pluxee' pour poser vos questions rapidement.",
            "Faites le quiz final pour valider vos connaissances et impressionner votre encadrant !",
          ].map((tip, i) => (
            <li key={i} className="flex items-start gap-2 text-sm text-amber-700">
              <span className="text-amber-500 mt-0.5">•</span>
              {tip}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default OnboardingModule;
