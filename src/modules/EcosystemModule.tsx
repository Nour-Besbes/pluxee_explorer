import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ACTORS, BUSINESS_FLOWS } from "../data/pluxeeData";

const EcosystemModule: React.FC = () => {
  const [selectedActor, setSelectedActor] = useState<typeof ACTORS[0] | null>(null);
  const [selectedFlow, setSelectedFlow] = useState<typeof BUSINESS_FLOWS[0] | null>(null);
  const [selectedDepartment, setSelectedDepartment] = useState<typeof DEPARTMENTS[0] | null>(null);
  const [activeTab, setActiveTab] = useState<"actors" | "flows" | "departments">("actors");

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-3xl font-bold text-slate-800"> Cartographie de l'Écosystème</h2>
        <p className="text-slate-500 mt-1">Visualisez les acteurs, leurs rôles et les flux métier de Pluxee.</p>
      </div>

      {/* Tabs */}
      <div className="flex gap-2 bg-slate-100 p-1 rounded-xl w-fit">
        <button
          onClick={() => setActiveTab("actors")}
          className={`px-5 py-2 rounded-lg font-semibold text-sm transition-all ${
            activeTab === "actors" ? "bg-white text-green-600 shadow-sm" : "text-slate-500 hover:text-slate-700"
          }`}
        >
          👥 Acteurs Métier
        </button>
        <button
          onClick={() => setActiveTab("flows")}
          className={`px-5 py-2 rounded-lg font-semibold text-sm transition-all ${
            activeTab === "flows" ? "bg-white text-green-600 shadow-sm" : "text-slate-500 hover:text-slate-700"
          }`}
        >
          🔄 Flux Métier
        </button>
        <button
          onClick={() => setActiveTab("departments")}
          className={`px-5 py-2 rounded-lg font-semibold text-sm transition-all ${
            activeTab === "departments" ? "bg-white text-green-600 shadow-sm" : "text-slate-500 hover:text-slate-700"
          }`}
        >
          🏢 Départements
        </button>
      </div>

      {/* ===== ACTORS TAB ===== */}
      {activeTab === "actors" && (
        <div className="grid lg:grid-cols-2 gap-6">
          {/* Visual Chain */}
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100" style={{
            backgroundImage: "linear-gradient(rgba(255,255,255,0.50), rgba(255,255,255,0.60)), url('./bg4.jpg')",
            backgroundSize: "cover",
            backgroundPosition: "center",
            backgroundRepeat: "no-repeat",
          }}>
            <h3 className="font-bold text-slate-700 mb-6 text-lg">Chaîne de valeur Pluxee</h3>
            <div className="flex flex-col items-center gap-1">
              {ACTORS.map((actor, index) => (
                <React.Fragment key={actor.id}>
                  <motion.button
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.97 }}
                    onClick={() => setSelectedActor(selectedActor?.id === actor.id ? null : actor)}
                    className={`w-full max-w-xs px-5 py-3 rounded-xl font-semibold text-sm text-left flex items-center gap-3 transition-all border-2 ${
                      selectedActor?.id === actor.id
                        ? "border-current shadow-md"
                        : "border-transparent hover:border-gray-200"
                    }`}
                    style={{
                      backgroundColor: actor.bgColor,
                      color: actor.color,
                      borderColor: selectedActor?.id === actor.id ? actor.color : undefined,
                    }}
                  >
                    <span className="flex-1">{actor.label}</span>
                    <span className="text-xs opacity-60">
                      {selectedActor?.id === actor.id ? "▲" : "▼"}
                    </span>
                  </motion.button>
                  {index < ACTORS.length - 1 && (
                    <div className="flex flex-col items-center">
                      <div className="w-0.5 h-4 bg-slate-300" />
                      <div className="text-slate-400 text-xs">↓</div>
                      <div className="w-0.5 h-4 bg-slate-300" />
                    </div>
                  )}
                </React.Fragment>
              ))}
            </div>
            <p className="text-xs text-slate-400 text-center mt-6">
              Cliquez sur un acteur pour voir son détail →
            </p>
          </div>

          {/* Actor Detail */}
          <AnimatePresence mode="wait">
            {selectedActor ? (
              <motion.div
                key={selectedActor.id}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100"
              >
                <div
                  className="inline-flex items-center gap-3 px-4 py-2 rounded-xl mb-4 font-bold text-lg"
                  style={{ backgroundColor: selectedActor.bgColor, color: selectedActor.color }}
                >
                  {selectedActor.label}
                </div>

                <div className="space-y-4">
                  <div>
                    <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Description</h4>
                    <p className="text-slate-600 text-sm leading-relaxed">{selectedActor.description}</p>
                  </div>

                  <div>
                    <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Rôle</h4>
                    <div
                      className="px-4 py-2 rounded-lg text-sm font-medium"
                      style={{ backgroundColor: selectedActor.bgColor, color: selectedActor.color }}
                    >
                      {selectedActor.role}
                    </div>
                  </div>

                  <div>
                    <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Exemples</h4>
                    <div className="flex flex-wrap gap-2">
                      {selectedActor.examples.map((ex) => (
                        <span
                          key={ex}
                          className="text-xs px-3 py-1 rounded-full bg-slate-100 text-slate-600 font-medium"
                        >
                          {ex}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Flux associés</h4>
                    <div className="space-y-2">
                      {selectedActor.flux.map((f) => (
                        <div key={f} className="flex items-center gap-2 text-sm text-slate-600">
                          <div
                            className="w-2 h-2 rounded-full flex-shrink-0"
                            style={{ backgroundColor: selectedActor.color }}
                          />
                          {f}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            ) : (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="bg-slate-50 rounded-2xl p-6 border-2 border-dashed border-slate-200 flex flex-col items-center justify-center text-center"
              >
                <div className="text-5xl mb-3">👆</div>
                <h3 className="font-bold text-slate-600 text-lg">Sélectionnez un acteur</h3>
                <p className="text-slate-400 text-sm mt-2 max-w-xs">
                  Cliquez sur un élément de la chaîne de valeur pour afficher ses détails, son rôle et ses flux associés.
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      )}

      {/* ===== FLOWS TAB ===== */}
      {activeTab === "flows" && (
        <div className="space-y-5">
          <div className="grid md:grid-cols-3 gap-4">
            {BUSINESS_FLOWS.map((flow) => (
              <motion.button
                key={flow.id}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setSelectedFlow(selectedFlow?.id === flow.id ? null : flow)}
                className={`text-left bg-white rounded-2xl p-5 shadow-sm border-2 transition-all ${
                  selectedFlow?.id === flow.id ? "border-current shadow-md" : "border-slate-100 hover:border-slate-200"
                }`}
                style={{ borderColor: selectedFlow?.id === flow.id ? flow.color : undefined }}
              >
                <h3 className="font-bold text-slate-800 mb-2">{flow.title}</h3>
                <p className="text-slate-500 text-sm leading-relaxed">{flow.description}</p>
                <div
                  className="mt-3 text-xs font-semibold flex items-center gap-1"
                  style={{ color: flow.color }}
                >
                  {selectedFlow?.id === flow.id ? "▲ Masquer le flux" : "▼ Voir le flux détaillé"}
                </div>
              </motion.button>
            ))}
          </div>

          <AnimatePresence>
            {selectedFlow && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden"
              >
                <div className="p-6">
                  <h3 className="font-bold text-xl text-slate-800 mb-6 flex items-center gap-2">
                    <span>{selectedFlow.emoji}</span> {selectedFlow.title}
                  </h3>
                  <div className="flex flex-wrap items-center gap-2">
                    {selectedFlow.steps.map((step, index) => (
                      <React.Fragment key={step.label}>
                        <motion.div
                          initial={{ opacity: 0, scale: 0.8 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ delay: index * 0.1 }}
                          className="flex flex-col items-center"
                        >
                          <div
                            className="rounded-2xl px-5 py-3 text-center min-w-[120px] border-2"
                            style={{
                              backgroundColor: step.color,
                              borderColor: `${step.color}88`,
                            }}
                          >
                            <div className="text-2xl mb-1">{step.emoji}</div>
                            <div className="font-bold text-slate-800 text-xs">{step.label}</div>
                            <div className="text-slate-500 text-xs mt-0.5">{step.sublabel}</div>
                          </div>
                          <div
                            className="text-xs font-bold mt-1 px-2 py-0.5 rounded-full text-white"
                            style={{ backgroundColor: selectedFlow.color }}
                          >
                            Étape {index + 1}
                          </div>
                        </motion.div>
                        {index < selectedFlow.steps.length - 1 && (
                          <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: index * 0.1 + 0.05 }}
                            className="flex flex-col items-center"
                          >
                            <div className="text-2xl text-slate-400">→</div>
                          </motion.div>
                        )}
                      </React.Fragment>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      )}

      {/* ===== DEPARTMENTS TAB ===== */}
      {activeTab === "departments" && (
        <div className="space-y-5">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {DEPARTMENTS.map((dept) => (
              <motion.button
                key={dept.id}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setSelectedDepartment(selectedDepartment?.id === dept.id ? null : dept)}
                className={`text-left bg-white rounded-2xl p-5 shadow-sm border-2 transition-all ${
                  selectedDepartment?.id === dept.id ? "border-current shadow-md" : "border-slate-100 hover:border-slate-200"
                }`}
                style={{
                  borderColor: selectedDepartment?.id === dept.id ? dept.color : undefined,
                  backgroundColor: selectedDepartment?.id === dept.id ? dept.bgColor : "white"
                }}
              >
                <div className="flex items-center gap-3 mb-3">
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl"
                    style={{ backgroundColor: dept.bgColor }}
                  >
                    {dept.emoji}
                  </div>
                  <div className="flex-1">
                    <h3 className="font-bold text-slate-800">{dept.name}</h3>
                    <p className="text-xs text-slate-500">{dept.teamSize}</p>
                  </div>
                </div>
                <p className="text-slate-600 text-sm leading-relaxed">{dept.mission}</p>
              </motion.button>
            ))}
          </div>

          <AnimatePresence mode="wait">
            {selectedDepartment && (
              <motion.div
                key={selectedDepartment.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100"
              >
                <div className="flex items-start gap-4 mb-6">
                  <div
                    className="w-16 h-16 rounded-2xl flex items-center justify-center text-3xl flex-shrink-0"
                    style={{ backgroundColor: selectedDepartment.bgColor }}
                  >
                    {selectedDepartment.emoji}
                  </div>
                  <div className="flex-1">
                    <h3 className="font-bold text-2xl text-slate-800 mb-1">{selectedDepartment.name}</h3>
                    <p className="text-slate-500 text-sm">{selectedDepartment.teamSize}</p>
                  </div>
                </div>

                <div className="space-y-5">
                  <div>
                    <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Mission</h4>
                    <p className="text-slate-700 leading-relaxed">{selectedDepartment.mission}</p>
                  </div>

                  <div>
                    <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">
                      Responsabilités principales
                    </h4>
                    <div className="space-y-2">
                      {selectedDepartment.responsibilities.map((resp, idx) => (
                        <div key={idx} className="flex items-start gap-2 text-sm text-slate-600">
                          <div
                            className="w-1.5 h-1.5 rounded-full mt-1.5 flex-shrink-0"
                            style={{ backgroundColor: selectedDepartment.color }}
                          />
                          {resp}
                        </div>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">
                      Outils utilisés
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {selectedDepartment.tools.map((tool) => (
                        <span
                          key={tool}
                          className="text-xs px-3 py-1.5 rounded-lg font-medium"
                          style={{
                            backgroundColor: selectedDepartment.bgColor,
                            color: selectedDepartment.color
                          }}
                        >
                          {tool}
                        </span>
                      ))}
                    </div>
                  </div>

                  {selectedDepartment.keyMetrics && (
                    <div>
                      <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">
                        Indicateurs clés
                      </h4>
                      <div className="grid grid-cols-2 gap-3">
                        {selectedDepartment.keyMetrics.map((metric, idx) => (
                          <div
                            key={idx}
                            className="p-3 rounded-xl border-2"
                            style={{
                              borderColor: selectedDepartment.bgColor,
                              backgroundColor: `${selectedDepartment.bgColor}40`
                            }}
                          >
                            <div className="text-xs text-slate-500 mb-1">{metric.label}</div>
                            <div className="text-lg font-bold" style={{ color: selectedDepartment.color }}>
                              {metric.value}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {!selectedDepartment && (
            <div className="bg-slate-50 rounded-2xl p-8 border-2 border-dashed border-slate-200 text-center">
              <div className="text-5xl mb-3">🏢</div>
              <h3 className="font-bold text-slate-600 text-lg mb-2">Sélectionnez un département</h3>
              <p className="text-slate-400 text-sm max-w-md mx-auto">
                Cliquez sur un département pour découvrir sa mission, ses responsabilités et les outils qu'il utilise.
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

// ============================================================
// 🏢 DATA: DEPARTMENTS (à ajouter dans pluxeeData.ts)
// ============================================================
const DEPARTMENTS = [
  {
    id: "sales",
    name: "Sales & Commercial",
    emoji: "📈",
    color: "#2563eb",
    bgColor: "#dbeafe",
    teamSize: "~15 personnes",
    mission: "Développer le portefeuille client et assurer la croissance commerciale de Pluxee.",
    responsibilities: [
      "Prospection et acquisition de nouveaux clients",
      "Gestion des comptes clients existants",
      "Élaboration de propositions commerciales",
      "Suivi des contrats et renouvellements",
      "Reporting commercial et analyse des performances"
    ],
    tools: ["Salesforce", "Corpas", "Navision"],
    keyMetrics: [
      { label: "Clients actifs", value: "500K+" },
      { label: "Taux de conversion", value: "35%" }
    ]
  },
  {
    id: "operations",
    name: "Opérations",
    emoji: "⚙️",
    color: "#16a34a",
    bgColor: "#dcfce7",
    teamSize: "~25 personnes",
    mission: "Assurer le traitement opérationnel des commandes et la gestion des cartes PLX.",
    responsibilities: [
      "Traitement des commandes de cartes et chèques",
      "Émission et activation des cartes PLX",
      "Chargement des soldes",
      "Gestion des blocages/déblocages",
      "Coordination avec les partenaires techniques"
    ],
    tools: ["MSS", "Corpas", "CAMO", "Salesforce"],
    keyMetrics: [
      { label: "Commandes/mois", value: "50K+" },
      { label: "Cartes actives", value: "2M+" }
    ]
  },
  {
    id: "customer-care",
    name: "Service Client",
    emoji: "🎧",
    color: "#7c3aed",
    bgColor: "#ede9fe",
    teamSize: "~30 personnes",
    mission: "Garantir la satisfaction client par un support réactif et efficace.",
    responsibilities: [
      "Réception et traitement des réclamations",
      "Support téléphonique et chat",
      "Résolution des incidents techniques",
      "Suivi de la satisfaction client (NPS)",
      "Gestion de la base de connaissances"
    ],
    tools: ["Freshdesk", "Freshcaller", "Freshchat", "MSS"],
    keyMetrics: [
      { label: "Tickets/mois", value: "12K+" },
      { label: "Temps de résolution", value: "< 24h" }
    ]
  },
  {
    id: "finance",
    name: "Finance & Comptabilité",
    emoji: "💰",
    color: "#ea580c",
    bgColor: "#ffedd5",
    teamSize: "~10 personnes",
    mission: "Gérer la comptabilité, la trésorerie et les remboursements affiliés.",
    responsibilities: [
      "Comptabilité générale et analytique",
      "Traitement des remboursements affiliés",
      "Gestion de la trésorerie",
      "Rapprochements bancaires",
      "Reporting financier mensuel"
    ],
    tools: ["Navision", "CAMO", "Excel"],
    keyMetrics: [
      { label: "Transactions/an", value: "100M+" },
      { label: "Budget annuel", value: "150M TND" }
    ]
  },
  {
    id: "it",
    name: "IT & Digital",
    emoji: "💻",
    color: "#0ea5e9",
    bgColor: "#e0f2fe",
    teamSize: "~12 personnes",
    mission: "Développer et maintenir l'infrastructure technique et les applications métier.",
    responsibilities: [
      "Maintenance des applications (MSS, Salesforce, etc.)",
      "Développement de nouvelles fonctionnalités",
      "Support technique niveau 3",
      "Sécurité informatique",
      "Gestion des projets IT"
    ],
    tools: ["MSS", "Salesforce", "Azure", "GitHub"],
    keyMetrics: [
      { label: "Disponibilité", value: "99.9%" },
      { label: "Projets/an", value: "15+" }
    ]
  },
  {
    id: "marketing",
    name: "Marketing & Communication",
    emoji: "📣",
    color: "#ec4899",
    bgColor: "#fce7f3",
    teamSize: "~8 personnes",
    mission: "Développer la notoriété de la marque Pluxee et fidéliser les porteurs de cartes.",
    responsibilities: [
      "Campagnes marketing B2B et B2C",
      "Gestion des réseaux sociaux",
      "Événements et partenariats",
      "Communication interne et externe",
      "Analyse des données marketing"
    ],
    tools: ["Salesforce Marketing Cloud", "Canva", "Google Analytics"],
    keyMetrics: [
      { label: "Campagnes/an", value: "25+" },
      { label: "Taux d'engagement", value: "18%" }
    ]
  },
  {
    id: "hr",
    name: "Ressources Humaines",
    emoji: "👥",
    color: "#8b5cf6",
    bgColor: "#ede9fe",
    teamSize: "~6 personnes",
    mission: "Gérer les talents, le recrutement et le développement des collaborateurs.",
    responsibilities: [
      "Recrutement et onboarding",
      "Gestion administrative du personnel",
      "Formation et développement des compétences",
      "Gestion de la paie",
      "Climat social et bien-être"
    ],
    tools: ["Corpas", "Navision", "LinkedIn"],
    keyMetrics: [
      { label: "Collaborateurs", value: "100+" },
      { label: "Taux de rétention", value: "92%" }
    ]
  },
  {
    id: "affiliates",
    name: "Gestion des Affiliés",
    emoji: "🏪",
    color: "#ca8a04",
    bgColor: "#fef9c3",
    teamSize: "~10 personnes",
    mission: "Développer et gérer le réseau de commerçants partenaires.",
    responsibilities: [
      "Prospection de nouveaux affiliés",
      "Contractualisation et intégration",
      "Formation des commerçants",
      "Support affilié",
      "Suivi des commissions"
    ],
    tools: ["CAMO", "Salesforce", "MSS"],
    keyMetrics: [
      { label: "Affiliés actifs", value: "15K+" },
      { label: "Nouveaux/mois", value: "200+" }
    ]
  }
];

export default EcosystemModule;