import React, { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { APPLICATIONS, ACTORS, BUSINESS_FLOWS, DEPARTMENTS } from "../data/pluxeeData";
import { Search, X, Filter, Sparkles, ArrowRight, Users, Workflow, AppWindow, Building2 } from "lucide-react";

// ============================================================
// TYPES
// ============================================================
type ResultType = "app" | "actor" | "flow" | "department";

type SearchResult = {
  type: ResultType;
  id: string;
  title: string;
  description: string;
  emoji: string;
  category: string;
  color: string;
  bgColor: string;
  relevanceScore?: number;
};

// ============================================================
// CONFIG
// ============================================================
const SUGGESTIONS = [
  { label: "CRM", icon: "☁️" },
  { label: "carte PLX", icon: "💳" },
  { label: "réclamation", icon: "🎫" },
  { label: "Salesforce", icon: "☁️" },
  { label: "MSS", icon: "💳" },
  { label: "remboursement", icon: "🔄" },
  { label: "comptabilité", icon: "📊" },
  { label: "affilié", icon: "🏪" },
  { label: "document", icon: "📄" },
  { label: "appel", icon: "📞" },
  { label: "ticket", icon: "🎫" },
  { label: "marketing", icon: "📣" },
];

const POPULAR_SEARCHES = [
  { query: "Comment charger une carte PLX ?", type: "flow" as ResultType },
  { query: "Quel outil pour les réclamations ?", type: "app" as ResultType },
  { query: "Rôle de l'affilié", type: "actor" as ResultType },
  { query: "Outils du service client", type: "department" as ResultType },
];

const TYPE_CONFIG: Record<ResultType, { label: string; pluralLabel: string; icon: React.ReactNode; color: string; bgColor: string }> = {
  app: {
    label: "Application",
    pluralLabel: "Applications",
    icon: <AppWindow size={14} />,
    color: "text-blue-700",
    bgColor: "bg-blue-50 border-blue-200",
  },
  actor: {
    label: "Acteur",
    pluralLabel: "Acteurs",
    icon: <Users size={14} />,
    color: "text-green-700",
    bgColor: "bg-green-50 border-green-200",
  },
  flow: {
    label: "Flux Métier",
    pluralLabel: "Flux Métier",
    icon: <Workflow size={14} />,
    color: "text-orange-700",
    bgColor: "bg-orange-50 border-orange-200",
  },
  department: {
    label: "Département",
    pluralLabel: "Départements",
    icon: <Building2 size={14} />,
    color: "text-purple-700",
    bgColor: "bg-purple-50 border-purple-200",
  },
};

// ============================================================
// COMPOSANT PRINCIPAL
// ============================================================
const SearchModule: React.FC = () => {
  const [query, setQuery] = useState("");
  const [selectedResult, setSelectedResult] = useState<SearchResult | null>(null);
  const [activeFilter, setActiveFilter] = useState<ResultType | "all">("all");

  // ============================================================
  // Construction de l'index de recherche
  // ============================================================
  const allResults: SearchResult[] = useMemo(() => {
    const results: SearchResult[] = [];

    APPLICATIONS.forEach((app) => {
      results.push({
        type: "app",
        id: app.id,
        title: app.name,
        description: app.description,
        emoji: app.emoji,
        category: app.category,
        color: app.color,
        bgColor: app.bgColor,
      });
    });

    ACTORS.forEach((actor) => {
      results.push({
        type: "actor",
        id: actor.id,
        title: actor.label,
        description: actor.description,
        emoji: actor.emoji,
        category: "Acteur Métier",
        color: actor.color,
        bgColor: actor.bgColor,
      });
    });

    BUSINESS_FLOWS.forEach((flow) => {
      results.push({
        type: "flow",
        id: flow.id,
        title: flow.title,
        description: flow.description,
        emoji: flow.emoji,
        category: "Flux Métier",
        color: flow.color,
        bgColor: "#fff7ed",
      });
    });

    DEPARTMENTS.forEach((dept) => {
      results.push({
        type: "department",
        id: dept.id,
        title: dept.name,
        description: dept.mission,
        emoji: dept.emoji,
        category: "Département",
        color: dept.color,
        bgColor: dept.bgColor,
      });
    });

    return results;
  }, []);

  // ============================================================
  // Recherche avec scoring de pertinence
  // ============================================================
  const filtered = useMemo(() => {
    if (!query.trim()) return [];
    const q = query.toLowerCase().trim();
    const words = q.split(/\s+/);

    const scored = allResults
      .map((r) => {
        let score = 0;
        const titleLower = r.title.toLowerCase();
        const descLower = r.description.toLowerCase();
        const catLower = r.category.toLowerCase();

        // Correspondance exacte du titre → score très élevé
        if (titleLower === q) score += 100;
        // Le titre commence par la requête
        else if (titleLower.startsWith(q)) score += 80;
        // Le titre contient la requête
        else if (titleLower.includes(q)) score += 60;

        // Catégorie correspond
        if (catLower.includes(q)) score += 40;

        // Description contient la requête
        if (descLower.includes(q)) score += 20;

        // Recherche par mots individuels
        words.forEach((word) => {
          if (word.length < 2) return;
          if (titleLower.includes(word)) score += 15;
          if (descLower.includes(word)) score += 5;
        });

        // Recherche dans les keywords (applications)
        if (r.type === "app") {
          const app = APPLICATIONS.find((a) => a.id === r.id);
          if (app?.keywords?.some((k) => k.includes(q) || q.includes(k))) {
            score += 50;
          }
          // Recherche dans les features
          if (app?.features?.some((f) => f.toLowerCase().includes(q))) {
            score += 25;
          }
          // Recherche dans le département
          if (app?.department?.toLowerCase().includes(q)) {
            score += 30;
          }
        }

        // Recherche dans les responsabilités (départements)
        if (r.type === "department") {
          const dept = DEPARTMENTS.find((d) => d.id === r.id);
          if (dept?.responsibilities?.some((resp) => resp.toLowerCase().includes(q))) {
            score += 30;
          }
          if (dept?.tools?.some((tool) => tool.toLowerCase().includes(q))) {
            score += 40;
          }
        }

        // Recherche dans les flux (acteurs)
        if (r.type === "actor") {
          const actor = ACTORS.find((a) => a.id === r.id);
          if (actor?.flux?.some((f) => f.toLowerCase().includes(q))) {
            score += 25;
          }
          if (actor?.role?.toLowerCase().includes(q)) {
            score += 35;
          }
        }

        return { ...r, relevanceScore: score };
      })
      .filter((r) => r.relevanceScore > 0)
      .filter((r) => activeFilter === "all" || r.type === activeFilter)
      .sort((a, b) => (b.relevanceScore || 0) - (a.relevanceScore || 0));

    return scored;
  }, [query, allResults, activeFilter]);

  // ============================================================
  // Comptage par type
  // ============================================================
  const typeCounts = useMemo(() => {
    if (!query.trim()) return {};
    const q = query.toLowerCase().trim();
    const all = allResults.filter((r) => {
      const titleLower = r.title.toLowerCase();
      const descLower = r.description.toLowerCase();
      return titleLower.includes(q) || descLower.includes(q) ||
        (r.type === "app" && APPLICATIONS.find((a) => a.id === r.id)?.keywords?.some((k) => k.includes(q) || q.includes(k)));
    });

    return {
      all: all.length,
      app: all.filter((r) => r.type === "app").length,
      actor: all.filter((r) => r.type === "actor").length,
      flow: all.filter((r) => r.type === "flow").length,
      department: all.filter((r) => r.type === "department").length,
    };
  }, [query, allResults]);

  // ============================================================
  // Highlight du texte correspondant
  // ============================================================
  const highlightText = (text: string, maxLength?: number) => {
    let displayText = text;
    if (maxLength && text.length > maxLength) {
      displayText = text.substring(0, maxLength) + "…";
    }

    if (!query.trim()) return <span>{displayText}</span>;

    const regex = new RegExp(`(${query.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")})`, "gi");
    const parts = displayText.split(regex);

    return (
      <span>
        {parts.map((part, i) =>
          regex.test(part) ? (
            <mark key={i} className="bg-yellow-200 text-yellow-900 rounded px-0.5 font-semibold">
              {part}
            </mark>
          ) : (
            <span key={i}>{part}</span>
          )
        )}
      </span>
    );
  };

  // ============================================================
  // Rendu des détails selon le type
  // ============================================================
  const renderDetails = (result: SearchResult) => {
    switch (result.type) {
      case "app": {
        const app = APPLICATIONS.find((a) => a.id === result.id);
        if (!app) return null;
        return (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <div className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Département</div>
              <div className="text-sm text-slate-700 font-medium">{app.department}</div>
            </div>
            <div>
              <div className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Utilisé par</div>
              <div className="flex flex-wrap gap-1">
                {app.usedBy.map((u) => (
                  <span key={u} className="text-xs bg-slate-100 text-slate-600 px-2 py-1 rounded-lg">{u}</span>
                ))}
              </div>
            </div>
            <div className="md:col-span-2">
              <div className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Fonctionnalités</div>
              <div className="flex flex-wrap gap-1.5">
                {app.features.map((f) => (
                  <span
                    key={f}
                    className="text-xs px-2.5 py-1 rounded-lg font-medium border"
                    style={{ backgroundColor: app.bgColor, color: app.color, borderColor: `${app.color}30` }}
                  >
                    {f}
                  </span>
                ))}
              </div>
            </div>
            <div className="md:col-span-2">
              <div className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Flux</div>
              <div className="flex items-center gap-2 flex-wrap">
                {app.flux.split("→").map((step, idx, arr) => (
                  <React.Fragment key={idx}>
                    <span className="text-xs bg-slate-100 text-slate-700 px-2.5 py-1 rounded-lg font-medium">
                      {step.trim()}
                    </span>
                    {idx < arr.length - 1 && <ArrowRight size={12} className="text-slate-400" />}
                  </React.Fragment>
                ))}
              </div>
            </div>
          </div>
        );
      }

      case "actor": {
        const actor = ACTORS.find((a) => a.id === result.id);
        if (!actor) return null;
        return (
          <div className="space-y-3">
            <div>
              <div className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Rôle</div>
              <div
                className="text-sm font-medium px-3 py-2 rounded-lg"
                style={{ backgroundColor: actor.bgColor, color: actor.color }}
              >
                {actor.role}
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <div className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Exemples</div>
                <div className="flex flex-wrap gap-1">
                  {actor.examples.map((ex) => (
                    <span key={ex} className="text-xs bg-slate-100 text-slate-600 px-2 py-1 rounded-lg">{ex}</span>
                  ))}
                </div>
              </div>
              <div>
                <div className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Flux associés</div>
                {actor.flux.map((f) => (
                  <div key={f} className="flex items-center gap-1.5 text-xs text-slate-600 mb-1">
                    <div className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: actor.color }} />
                    {f}
                  </div>
                ))}
              </div>
            </div>
          </div>
        );
      }

      case "flow": {
        const flow = BUSINESS_FLOWS.find((f) => f.id === result.id);
        if (!flow) return null;
        return (
          <div>
            <div className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">Étapes du flux</div>
            <div className="flex flex-wrap items-center gap-2">
              {flow.steps.map((step, idx) => (
                <React.Fragment key={step.label}>
                  <div
                    className="flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-medium border"
                    style={{ backgroundColor: step.color, borderColor: `${step.color}88` }}
                  >
                    <span>{step.emoji}</span>
                    <div>
                      <div className="font-bold text-slate-800">{step.label}</div>
                      <div className="text-slate-500">{step.sublabel}</div>
                    </div>
                  </div>
                  {idx < flow.steps.length - 1 && <ArrowRight size={16} className="text-slate-400 flex-shrink-0" />}
                </React.Fragment>
              ))}
            </div>
          </div>
        );
      }

      case "department": {
        const dept = DEPARTMENTS.find((d) => d.id === result.id);
        if (!dept) return null;
        return (
          <div className="space-y-3">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <div>
                <div className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Responsabilités</div>
                <div className="space-y-1">
                  {dept.responsibilities.slice(0, 4).map((resp, idx) => (
                    <div key={idx} className="flex items-start gap-1.5 text-xs text-slate-600">
                      <div className="w-1.5 h-1.5 rounded-full mt-1.5 flex-shrink-0" style={{ backgroundColor: dept.color }} />
                      {resp}
                    </div>
                  ))}
                  {dept.responsibilities.length > 4 && (
                    <div className="text-xs text-slate-400 italic">
                      +{dept.responsibilities.length - 4} autres…
                    </div>
                  )}
                </div>
              </div>
              <div>
                <div className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Outils utilisés</div>
                <div className="flex flex-wrap gap-1.5">
                  {dept.tools.map((tool) => (
                    <span
                      key={tool}
                      className="text-xs px-2.5 py-1 rounded-lg font-medium border"
                      style={{ backgroundColor: dept.bgColor, color: dept.color, borderColor: `${dept.color}30` }}
                    >
                      {tool}
                    </span>
                  ))}
                </div>
                {dept.keyMetrics && (
                  <>
                    <div className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2 mt-3">KPIs</div>
                    <div className="grid grid-cols-2 gap-2">
                      {dept.keyMetrics.map((m, idx) => (
                        <div key={idx} className="p-2 rounded-lg border" style={{ borderColor: `${dept.color}30`, backgroundColor: `${dept.bgColor}60` }}>
                          <div className="text-xs text-slate-500">{m.label}</div>
                          <div className="text-sm font-bold" style={{ color: dept.color }}>{m.value}</div>
                        </div>
                      ))}
                    </div>
                  </>
                )}
              </div>
            </div>
          </div>
        );
      }

      default:
        return null;
    }
  };

  // ============================================================
  // RENDU
  // ============================================================
  return (
    <div
      className="space-y-6 max-w-10xl mx-auto rounded-3xl p-10 md:p-16 relative overflow-hidden min-h-[80vh]"
      style={{
        backgroundImage: "linear-gradient(rgba(0,0,0,0.3), rgba(0,0,0,0.5)), url('./bg5.jpg')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }}
    >
      <div className="space-y-6 max-w-3xl mx-auto">
        {/* ===== HEADER ===== */}
        <div className="text-center">
          <motion.h2
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-3xl md:text-4xl font-bold text-white flex items-center justify-center gap-3"
          >
            <Search size={32} className="text-green-400" />
            Recherche Intelligente
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-white/70 mt-2 text-sm md:text-base"
          >
            Trouvez instantanément une application, un acteur, un flux ou un département.
          </motion.p>
        </div>

        {/* ===== SEARCH BAR ===== */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="relative"
        >
          <div className="absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none">
            <Search size={22} className="text-slate-400" />
          </div>
          <input
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setSelectedResult(null);
            }}
            placeholder='Rechercher : "CRM", "carte PLX", "réclamation", "finance"…'
            className="w-full pl-12 pr-12 py-4 text-lg border-2 border-white/20 rounded-2xl focus:outline-none focus:border-green-400 focus:ring-4 focus:ring-green-400/20 bg-white/95 backdrop-blur-md shadow-lg transition-all placeholder:text-slate-400"
            autoFocus
          />
          {query && (
            <button
              onClick={() => {
                setQuery("");
                setSelectedResult(null);
                setActiveFilter("all");
              }}
              className="absolute right-4 top-1/2 -translate-y-1/2 w-8 h-8 flex items-center justify-center rounded-full bg-slate-100 hover:bg-slate-200 text-slate-500 hover:text-slate-700 transition-all"
            >
              <X size={16} />
            </button>
          )}
        </motion.div>

        {/* ===== ÉTAT VIDE : Suggestions + Questions populaires ===== */}
        {!query && (
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="space-y-5">
            {/* Suggestions rapides */}
            <div className="bg-white/95 backdrop-blur-md rounded-2xl p-5 shadow-lg border border-white/20">
              <p className="text-sm text-slate-600 mb-3 font-semibold flex items-center gap-2">
                <Sparkles size={16} className="text-yellow-500" />
                Suggestions rapides
              </p>
              <div className="flex flex-wrap gap-2">
                {SUGGESTIONS.map((s) => (
                  <motion.button
                    key={s.label}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setQuery(s.label)}
                    className="px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium text-slate-600 hover:border-green-400 hover:bg-green-50 hover:text-green-700 transition-all flex items-center gap-1.5"
                  >
                    <span>{s.icon}</span>
                    {s.label}
                  </motion.button>
                ))}
              </div>
            </div>

            {/* Questions populaires */}
            <div className="bg-white/95 backdrop-blur-md rounded-2xl p-5 shadow-lg border border-white/20">
              <p className="text-sm text-slate-600 mb-3 font-semibold flex items-center gap-2">
                🔥 Questions fréquentes
              </p>
              <div className="space-y-2">
                {POPULAR_SEARCHES.map((ps) => (
                  <motion.button
                    key={ps.query}
                    whileHover={{ x: 4 }}
                    onClick={() => setQuery(ps.query.split(" ").slice(-2).join(" "))}
                    className="w-full text-left px-4 py-3 bg-slate-50 hover:bg-green-50 rounded-xl text-sm text-slate-600 hover:text-green-700 transition-all flex items-center gap-3 group border border-transparent hover:border-green-200"
                  >
                    <span className={`text-xs px-2 py-0.5 rounded-full font-medium border ${TYPE_CONFIG[ps.type].bgColor} ${TYPE_CONFIG[ps.type].color}`}>
                      {TYPE_CONFIG[ps.type].label}
                    </span>
                    <span className="flex-1">{ps.query}</span>
                    <ArrowRight size={14} className="text-slate-300 group-hover:text-green-500 transition-colors" />
                  </motion.button>
                ))}
              </div>
            </div>

            {/* Stats rapides */}
            <div className="grid grid-cols-4 gap-3">
              {(Object.keys(TYPE_CONFIG) as ResultType[]).map((type) => {
                const config = TYPE_CONFIG[type];
                const count = allResults.filter((r) => r.type === type).length;
                return (
                  <motion.button
                    key={type}
                    whileHover={{ scale: 1.03 }}
                    onClick={() => {
                      setActiveFilter(type);
                      setQuery(" ");
                      setTimeout(() => {
                        const el = document.querySelector("input");
                        if (el) { el.value = ""; el.focus(); }
                      }, 0);
                    }}
                    className="bg-white/95 backdrop-blur-md rounded-xl p-3 shadow-md border border-white/20 text-center hover:shadow-lg transition-all"
                  >
                    <div className="text-2xl mb-1">{type === "app" ? "⚙️" : type === "actor" ? "👥" : type === "flow" ? "🔄" : "🏢"}</div>
                    <div className="text-lg font-bold text-slate-800">{count}</div>
                    <div className="text-xs text-slate-500">{config.pluralLabel}</div>
                  </motion.button>
                );
              })}
            </div>
          </motion.div>
        )}

        {/* ===== RÉSULTATS ===== */}
        <AnimatePresence>
          {query.trim() && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="space-y-4"
            >
              {/* Filtres par type */}
              <div className="bg-white/95 backdrop-blur-md rounded-xl p-3 shadow-md border border-white/20">
                <div className="flex items-center gap-2 flex-wrap">
                  <Filter size={14} className="text-slate-400" />
                  <button
                    onClick={() => setActiveFilter("all")}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                      activeFilter === "all"
                        ? "bg-slate-800 text-white shadow-sm"
                        : "text-slate-500 hover:bg-slate-100"
                    }`}
                  >
                    Tous ({filtered.length})
                  </button>
                  {(Object.keys(TYPE_CONFIG) as ResultType[]).map((type) => {
                    const config = TYPE_CONFIG[type];
                    const count = typeCounts[type] || 0;
                    if (count === 0 && activeFilter !== type) return null;
                    return (
                      <button
                        key={type}
                        onClick={() => setActiveFilter(activeFilter === type ? "all" : type)}
                        className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all flex items-center gap-1.5 border ${
                          activeFilter === type
                            ? `${config.bgColor} ${config.color} shadow-sm`
                            : "text-slate-500 hover:bg-slate-50 border-transparent"
                        }`}
                      >
                        {config.icon}
                        {config.pluralLabel} ({count})
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Compteur de résultats */}
              <div className="flex items-center justify-between px-1">
                <p className="text-sm text-white/80">
                  <strong className="text-white">{filtered.length}</strong> résultat{filtered.length !== 1 ? "s" : ""}
                  {query.trim() && (
                    <>
                      {" "}pour <strong className="text-green-300">"{query.trim()}"</strong>
                    </>
                  )}
                </p>
              </div>

              {/* Aucun résultat */}
              {filtered.length === 0 ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="bg-white/95 backdrop-blur-md rounded-2xl p-10 text-center border border-white/20 shadow-lg"
                >
                  <div className="text-5xl mb-4">🔍</div>
                  <h3 className="font-bold text-slate-700 text-lg mb-2">Aucun résultat trouvé</h3>
                  <p className="text-slate-500 text-sm max-w-md mx-auto mb-4">
                    Aucun élément ne correspond à <strong>"{query}"</strong>.
                    Essayez avec d'autres mots-clés.
                  </p>
                  <div className="flex flex-wrap gap-2 justify-center">
                    {["MSS", "ticket", "finance", "affilié", "carte"].map((s) => (
                      <button
                        key={s}
                        onClick={() => setQuery(s)}
                        className="px-3 py-1.5 bg-slate-100 hover:bg-green-50 text-slate-600 hover:text-green-700 rounded-lg text-sm font-medium transition-all border border-slate-200 hover:border-green-300"
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                </motion.div>
              ) : (
                <div className="space-y-3">
                  {filtered.map((result, i) => (
                    <motion.div
                      key={result.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.03 }}
                    >
                      <motion.button
                        whileHover={{ scale: 1.005 }}
                        onClick={() => setSelectedResult(selectedResult?.id === result.id ? null : result)}
                        className={`w-full text-left bg-white/95 backdrop-blur-md rounded-2xl p-5 shadow-md transition-all border-2 ${
                          selectedResult?.id === result.id
                            ? "shadow-lg"
                            : "border-white/20 hover:border-white/40 hover:shadow-lg"
                        }`}
                        style={{
                          borderColor: selectedResult?.id === result.id ? result.color : undefined,
                        }}
                      >
                        <div className="flex items-start gap-4">
                          {/* Icon */}
                          <div
                            className="w-14 h-14 rounded-xl flex items-center justify-center text-2xl flex-shrink-0 border"
                            style={{ backgroundColor: result.bgColor, borderColor: `${result.color}20` }}
                          >
                            {result.emoji}
                          </div>

                          {/* Content */}
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-2 flex-wrap mb-1">
                              <h3 className="font-bold text-slate-800 text-base">
                                {highlightText(result.title)}
                              </h3>
                              <span
                                className={`text-xs px-2 py-0.5 rounded-full font-semibold border flex items-center gap-1 ${TYPE_CONFIG[result.type].bgColor} ${TYPE_CONFIG[result.type].color}`}
                              >
                                {TYPE_CONFIG[result.type].icon}
                                {TYPE_CONFIG[result.type].label}
                              </span>
                              <span
                                className="text-xs px-2 py-0.5 rounded-full font-medium"
                                style={{ backgroundColor: result.bgColor, color: result.color }}
                              >
                                {result.category}
                              </span>
                            </div>
                            <p className="text-slate-500 text-sm leading-relaxed">
                              {highlightText(result.description, 150)}
                            </p>

                            {/* Relevance indicator */}
                            {result.relevanceScore && result.relevanceScore >= 60 && (
                              <div className="mt-2 flex items-center gap-1.5">
                                <Sparkles size={12} className="text-yellow-500" />
                                <span className="text-xs text-yellow-600 font-medium">Très pertinent</span>
                              </div>
                            )}
                          </div>

                          {/* Toggle */}
                          <div
                            className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 transition-all"
                            style={{
                              backgroundColor: selectedResult?.id === result.id ? result.bgColor : "#f1f5f9",
                              color: selectedResult?.id === result.id ? result.color : "#94a3b8",
                            }}
                          >
                            {selectedResult?.id === result.id ? "▲" : "▼"}
                          </div>
                        </div>

                        {/* Expanded Details */}
                        <AnimatePresence>
                          {selectedResult?.id === result.id && (
                            <motion.div
                              initial={{ opacity: 0, height: 0 }}
                              animate={{ opacity: 1, height: "auto" }}
                              exit={{ opacity: 0, height: 0 }}
                              className="mt-4 pt-4 border-t border-slate-100"
                            >
                              {renderDetails(result)}
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </motion.button>
                    </motion.div>
                  ))}
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default SearchModule;