import React, { useState,  } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { QUIZ_QUESTIONS } from "../data/pluxeeData";
import { iconMap } from "../iconMap";
import { Trophy, Brain, FileText, CheckCircle, XCircle, RefreshCw } from "lucide-react";

interface QuizModuleProps {
  onComplete: () => void;
}

type QuizState = "intro" | "playing" | "review" | "result";

// ============================================================
// 🎲 FONCTIONS DE MÉLANGE (à ajouter ici, avant le composant)
// ============================================================
const shuffleArray = <T,>(array: T[]): T[] => {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
};

const shuffleQuiz = (questions: typeof QUIZ_QUESTIONS) => {
  return shuffleArray(questions).map((q) => {
    const optionsWithIndex = q.options.map((opt, idx) => ({ opt, idx }));
    const shuffledOptions = shuffleArray(optionsWithIndex);
    
    return {
      ...q,
      options: shuffledOptions.map(o => o.opt),
      answer: shuffledOptions.findIndex(o => o.idx === q.answer)
    };
  });
};

// ============================================================
// COMPOSANT PRINCIPAL (modifié)
// ============================================================
const QuizModule: React.FC<QuizModuleProps> = ({ onComplete }) => {
  // ✅ MODIFICATION 1 : Mélanger les questions au démarrage
  const [shuffledQuestions, setShuffledQuestions] = useState(() => shuffleQuiz(QUIZ_QUESTIONS));
  
  const [quizState, setQuizState] = useState<QuizState>("intro");
  const [currentQ, setCurrentQ] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  
  // ✅ MODIFICATION 2 : Utiliser shuffledQuestions.length
  const [answers, setAnswers] = useState<(number | null)[]>(new Array(shuffledQuestions.length).fill(null));
  const [showExplanation, setShowExplanation] = useState(false);

  // ✅ MODIFICATION 3 : Utiliser shuffledQuestions au lieu de QUIZ_QUESTIONS
  const question = shuffledQuestions[currentQ];
  const score = answers.filter((a, i) => a === shuffledQuestions[i].answer).length;
  const percentage = Math.round((score / shuffledQuestions.length) * 100);

  const handleSelect = (idx: number) => {
    if (selected !== null) return;
    setSelected(idx);
    const newAnswers = [...answers];
    newAnswers[currentQ] = idx;
    setAnswers(newAnswers);
    setShowExplanation(true);
  };

  const handleNext = () => {
    // ✅ MODIFICATION 4 : Utiliser shuffledQuestions.length
    if (currentQ < shuffledQuestions.length - 1) {
      setCurrentQ((prev) => prev + 1);
      setSelected(null);
      setShowExplanation(false);
    } else {
      setQuizState("result");
      onComplete();
    }
  };

  // ✅ MODIFICATION 5 : Re-mélanger au restart
  const handleRestart = () => {
    setShuffledQuestions(shuffleQuiz(QUIZ_QUESTIONS)); // 🎲 Nouveau mélange
    setQuizState("intro");
    setCurrentQ(0);
    setSelected(null);
    setAnswers(new Array(QUIZ_QUESTIONS.length).fill(null));
    setShowExplanation(false);
  };

  const getScoreLabel = () => {
    if (percentage >= 90) return { label: "Excellent", color: "#16a34a", bg: "#dcfce7", icon: Trophy };
    if (percentage >= 70) return { label: "Très bien", color: "#2563eb", bg: "#dbeafe", icon: Trophy };
    if (percentage >= 50) return { label: "Bien", color: "#ea580c", bg: "#ffedd5", icon: Trophy };
    return { label: "À améliorer", color: "#dc2626", bg: "#fee2e2", icon: Trophy };
  };

  return (
    <div className="space-y-6 max-w-2xl mx-auto">
      {/* Header */}
      <div>
        <h2 className="text-3xl font-bold text-slate-800 flex items-center gap-2">
          Quiz de Validation
        </h2>
        <p className="text-slate-500 mt-1">Testez vos connaissances sur l'écosystème Pluxee.</p>
      </div>

      {/* INTRO */}
      {quizState === "intro" && (
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-5">
          <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-2xl p-8 text-white text-center">
            <div className="mb-4">
              <Brain size={64} className="text-yellow-400 mx-auto" />
            </div>
            <h3 className="text-2xl font-bold mb-2">Prêt pour le quiz ?</h3>
            <p className="text-slate-300 mb-6">
              {/* ✅ MODIFICATION 6 : Utiliser shuffledQuestions.length */}
              {shuffledQuestions.length} questions sur Pluxee, ses applications, ses acteurs et ses flux métier.
            </p>
            <div className="grid grid-cols-3 gap-4 mb-8">
              {[
                { icon: "HelpCircle", label: "Questions", value: shuffledQuestions.length.toString() },
                { icon: "Clock", label: "Durée estimée", value: "10 min" },
                { icon: "Target", label: "Score visé", value: "8/10" },
              ].map((stat) => {
                const StatIcon = iconMap[stat.icon];
                return (
                  <div key={stat.label} className="bg-white/10 rounded-xl p-3">
                    <div className="mb-1">
                      {StatIcon && <StatIcon size={32} className="text-yellow-400 mx-auto" />}
                    </div>
                    <div className="font-bold text-xl">{stat.value}</div>
                    <div className="text-xs text-slate-400">{stat.label}</div>
                  </div>
                );
              })}
            </div>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setQuizState("playing")}
              className="bg-green-500 hover:bg-green-400 text-white font-bold px-8 py-4 rounded-xl text-lg shadow-lg transition-all"
            >
               Commencer le Quiz
            </motion.button>
          </div>

          <div className="bg-white rounded-2xl p-5 border border-slate-100">
            <h4 className="font-bold text-slate-700 mb-3 flex items-center gap-2">
              <FileText size={18} className="text-slate-500" />
              Thèmes abordés
            </h4>
            <div className="grid grid-cols-2 gap-2">
              {[
                "Applications métier (MSS, Salesforce…)",
                "Acteurs de l'écosystème",
                "Flux de chargement de carte",
                "Gestion des réclamations",
                "Département & utilisateurs",
                "Histoire de Pluxee",
              ].map((theme) => (
                <div key={theme} className="flex items-center gap-2 text-sm text-slate-600">
                  <div className="w-2 h-2 bg-green-400 rounded-full flex-shrink-0" />
                  {theme}
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      )}

      {/* PLAYING */}
      {quizState === "playing" && (
        <div className="space-y-5">
          {/* Progress bar */}
          <div>
            <div className="flex justify-between text-sm text-slate-500 mb-2">
              {/* ✅ MODIFICATION 7 : Utiliser shuffledQuestions.length */}
              <span>Question {currentQ + 1} sur {shuffledQuestions.length}</span>
              <span className="font-semibold">{Math.round(((currentQ) / shuffledQuestions.length) * 100)}% complété</span>
            </div>
            <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
              <motion.div
                className="h-full bg-gradient-to-r from-green-400 to-emerald-500 rounded-full"
                animate={{ width: `${((currentQ) / shuffledQuestions.length) * 100}%` }}
                transition={{ duration: 0.3 }}
              />
            </div>
            <div className="flex justify-between mt-1">
              {/* ✅ MODIFICATION 8 : Utiliser shuffledQuestions */}
              {shuffledQuestions.map((_, i) => (
                <div
                  key={i}
                  className={`h-1.5 flex-1 mx-0.5 rounded-full transition-all ${
                    i < currentQ
                      ? answers[i] === shuffledQuestions[i].answer
                        ? "bg-green-400"
                        : "bg-red-400"
                      : i === currentQ
                      ? "bg-blue-400"
                      : "bg-slate-200"
                  }`}
                />
              ))}
            </div>
          </div>

          {/* Question card */}
          <AnimatePresence mode="wait">
            <motion.div
              key={currentQ}
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -30 }}
              className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100"
            >
              <div className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">
                Question {currentQ + 1}
              </div>
              <h3 className="text-lg font-bold text-slate-800 mb-6 leading-relaxed">
                {question.question}
              </h3>

              <div className="space-y-3">
                {question.options.map((option, idx) => {
                  let buttonStyle = "border-2 border-slate-200 bg-white text-slate-700 hover:border-blue-300 hover:bg-blue-50";
                  if (selected !== null) {
                    if (idx === question.answer) {
                      buttonStyle = "border-2 border-green-400 bg-green-50 text-green-800";
                    } else if (idx === selected && selected !== question.answer) {
                      buttonStyle = "border-2 border-red-400 bg-red-50 text-red-800";
                    } else {
                      buttonStyle = "border-2 border-slate-100 bg-slate-50 text-slate-400";
                    }
                  }

                  return (
                    <motion.button
                      key={idx}
                      whileHover={selected === null ? { scale: 1.01 } : {}}
                      whileTap={selected === null ? { scale: 0.99 } : {}}
                      onClick={() => handleSelect(idx)}
                      className={`w-full text-left px-4 py-3 rounded-xl font-medium text-sm transition-all ${buttonStyle}`}
                      disabled={selected !== null}
                    >
                      <div className="flex items-center gap-3">
                        <div
                          className={`w-7 h-7 rounded-full border-2 flex items-center justify-center text-xs font-bold flex-shrink-0 ${
                            selected !== null && idx === question.answer
                              ? "bg-green-500 border-green-500 text-white"
                              : selected !== null && idx === selected && selected !== question.answer
                              ? "bg-red-500 border-red-500 text-white"
                              : "border-slate-300 text-slate-500"
                          }`}
                        >
                          {selected !== null && idx === question.answer ? (
                            <CheckCircle size={16} />
                          ) : selected !== null && idx === selected && selected !== question.answer ? (
                            <XCircle size={16} />
                          ) : (
                            String.fromCharCode(65 + idx)
                          )}
                        </div>
                        {option}
                      </div>
                    </motion.button>
                  );
                })}
              </div>

              {/* Explanation */}
              <AnimatePresence>
                {showExplanation && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    className={`mt-4 p-4 rounded-xl text-sm ${
                      selected === question.answer
                        ? "bg-green-50 border border-green-200 text-green-800"
                        : "bg-orange-50 border border-orange-200 text-orange-800"
                    }`}
                  >
                    <strong>
                      {selected === question.answer ? (
                        <span className="flex items-center gap-1">
                          <CheckCircle size={16} className="inline" />
                          Bonne réponse !
                        </span>
                      ) : (
                        <span className="flex items-center gap-1">
                          <XCircle size={16} className="inline" />
                          Pas tout à fait.
                        </span>
                      )}
                    </strong>
                    <p className="mt-1">{question.explanation}</p>
                  </motion.div>
                )}
              </AnimatePresence>

              {selected !== null && (
                <motion.button
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={handleNext}
                  className="mt-5 w-full bg-slate-800 hover:bg-slate-700 text-white font-bold py-3 rounded-xl transition-all flex items-center justify-center gap-2"
                >
                  {/* ✅ MODIFICATION 9 : Utiliser shuffledQuestions.length */}
                  {currentQ < shuffledQuestions.length - 1 ? (
                    <>Question suivante →</>
                  ) : (
                    <>
                      <Trophy size={20} className="text-yellow-400" />
                      Voir mes résultats
                    </>
                  )}
                </motion.button>
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      )}

      {/* RESULT */}
      {quizState === "result" && (
        <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="space-y-5">
          {/* Score card */}
          <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-2xl p-8 text-white text-center">
            <div className="mb-4">
              <Trophy size={80} className="text-yellow-400 mx-auto" />
            </div>
            <h3 className="text-2xl font-bold mb-2">Quiz terminé !</h3>
            <div
              className="inline-block px-6 py-3 rounded-xl mb-4 font-bold text-2xl"
              style={{ backgroundColor: getScoreLabel().bg, color: getScoreLabel().color }}
            >
              {/* ✅ MODIFICATION 10 : Utiliser shuffledQuestions.length */}
              {score}/{shuffledQuestions.length} – {getScoreLabel().label}
            </div>
            <div className="w-full bg-white/10 rounded-full h-4 mb-4 overflow-hidden">
              <motion.div
                className="h-full rounded-full"
                style={{ backgroundColor: getScoreLabel().color }}
                initial={{ width: 0 }}
                animate={{ width: `${percentage}%` }}
                transition={{ duration: 1, ease: "easeOut" }}
              />
            </div>
            <p className="text-slate-300 text-sm">Score : {percentage}%</p>
          </div>

          {/* Detailed review */}
          <div className="bg-white rounded-2xl border border-slate-100 overflow-hidden">
            <div className="px-5 py-4 border-b border-slate-100 flex items-center justify-between">
              <h3 className="font-bold text-slate-800 flex items-center gap-2">
                <FileText size={20} className="text-slate-500" />
                Récapitulatif détaillé
              </h3>
              {/* ✅ MODIFICATION 11 : Utiliser shuffledQuestions.length */}
              <span className="text-sm text-slate-500">{score} correcte{score !== 1 ? "s" : ""} / {shuffledQuestions.length}</span>
            </div>
            <div className="divide-y divide-slate-50">
              {/* ✅ MODIFICATION 12 : Utiliser shuffledQuestions */}
              {shuffledQuestions.map((q, i) => {
                const isCorrect = answers[i] === q.answer;
                return (
                  <div key={q.id} className="px-5 py-4">
                    <div className="flex items-start gap-3">
                      <div
                        className={`w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5 ${
                          isCorrect ? "bg-green-100 text-green-600" : "bg-red-100 text-red-600"
                        }`}
                      >
                        {isCorrect ? <CheckCircle size={20} /> : <XCircle size={20} />}
                      </div>
                      <div className="flex-1">
                        <p className="text-sm font-semibold text-slate-700">{q.question}</p>
                        <p className="text-xs text-slate-500 mt-1">
                          Bonne réponse : <strong className="text-green-600">{q.options[q.answer]}</strong>
                          {!isCorrect && answers[i] !== null && (
                            <> · Ta réponse : <strong className="text-red-600">{q.options[answers[i]!]}</strong></>
                          )}
                        </p>
                        <p className="text-xs text-slate-400 mt-1 italic">{q.explanation}</p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="flex gap-3">
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={handleRestart}
              className="flex-1 bg-slate-800 hover:bg-slate-700 text-white font-bold py-3 rounded-xl transition-all flex items-center justify-center gap-2"
            >
              <RefreshCw size={20} />
              Recommencer le Quiz
            </motion.button>
          </div>
        </motion.div>
      )}
    </div>
  );
};

export default QuizModule;