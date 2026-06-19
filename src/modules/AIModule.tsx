import React, { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { AI_KNOWLEDGE_BASE, APPLICATIONS, ACTORS } from "../data/pluxeeData";

import { 
  Bot,  Sparkles, User, 
  
} from "lucide-react";  // ← AJOUTER CES IMPORTS

interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: Date;
}

const QUICK_QUESTIONS = [
  "À quoi sert CAMO ?",
  "Quel département utilise Navision ?",
  "Comment fonctionne MSS ?",
  "Qui sont les affiliés ?",
  "À quoi sert Freshdesk ?",
  "Quelle est la mission de Pluxee ?",
  "Comment se déroule le chargement d'une carte ?",
  "Qui utilise Salesforce ?",
];

function findAnswer(question: string): string {
  const q = question.toLowerCase();

  // Search in knowledge base
  for (const entry of AI_KNOWLEDGE_BASE) {
    if (entry.keywords.some((kw) => q.includes(kw))) {
      return entry.answer;
    }
  }

  // Search in applications
  for (const app of APPLICATIONS) {
    if (q.includes(app.name.toLowerCase()) || app.keywords.some((kw) => q.includes(kw))) {
      return `**${app.name}** est utilisé par le département ${app.department}. ${app.description} 
      
Fonctionnalités principales : ${app.features.join(", ")}.

Flux métier associé : ${app.flux}`;
    }
  }

  // Search in actors
  for (const actor of ACTORS) {
    if (q.includes(actor.label.toLowerCase()) || q.includes(actor.id)) {
      return `**${actor.label}** – ${actor.description}

Rôle : ${actor.role}
Exemples : ${actor.examples.join(", ")}`;
    }
  }

  // Generic responses
  if (q.includes("bonjour") || q.includes("salut") || q.includes("hello")) {
    return "Bonjour ! Je suis l'assistant intelligent Pluxee Explorer. Je peux vous aider à comprendre les applications, les acteurs et les flux métier de Pluxee Tunisie. Que souhaitez-vous savoir ?";
  }

  if (q.includes("merci")) {
    return "De rien ! N'hésitez pas à poser d'autres questions sur l'écosystème Pluxee. C'est pour ça que je suis là !";
  }

  if (q.includes("département") || q.includes("departement")) {
    return `Voici les principaux départements chez Pluxee Tunisie :
    
• **Sales & Commercial** → Salesforce
• **Opérations** → MSS, CAMO
• **Service Client** → Freshdesk, Freshcaller, Freshchat
• **Finance & Comptabilité** → Navision, CAMO
• **Ressources Humaines** → Corpas
• **Tous départements** → Open Bee`;
  }

  if (q.includes("application") || q.includes("outil") || q.includes("système")) {
    return `Pluxee utilise 9 systèmes d'information principaux :

• Cloud **Salesforce** – CRM (Sales)
• CreditCard **MSS** – Gestion des cartes PLX (Opérations)
• Ticket **Freshdesk** – Support client (Service Client)
• Phone **Freshcaller** – Téléphonie (Service Client)
• MessageSquare **Freshchat** – Chat en direct (Service Client)
• RefreshCw **CAMO** – Remboursements affiliés (Finance)
• BarChart3 **Navision** – ERP comptabilité (Finance)
• FileText **Open Bee** – GED documentaire (Tous)
• Users **Corpas** – SIRH (RH)`;
  }

  return `Je n'ai pas trouvé de réponse spécifique à votre question. Voici ce que je peux vous expliquer :

• Les **applications** de Pluxee (Salesforce, MSS, Freshdesk, CAMO, Navision…)
• Les **acteurs** de l'écosystème (entreprises, porteurs, affiliés…)
• Les **flux métier** (chargement de carte, paiement, réclamation)
• L'**histoire et la mission** de Pluxee

Essayez une question comme : "À quoi sert MSS ?" ou "Qui utilise Freshdesk ?"`;
}

const AIModule: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "welcome",
      role: "assistant",
      content: `Bonjour ! Je suis **Ask Pluxee AI**, votre assistant intelligent pour découvrir l'écosystème Pluxee Tunisie.

Je peux répondre à toutes vos questions sur :
• Les **applications métier** (MSS, Salesforce, Freshdesk, CAMO…)
• Les **acteurs** (entreprises clientes, porteurs, affiliés…)
• Les **flux métier** (chargement, paiement, réclamation)
• Les **départements** et leurs outils

Posez-moi votre première question !`,
      timestamp: new Date(),
    },
  ]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping]);

  const handleSend = async (question?: string) => {
    const text = question || input.trim();
    if (!text) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      role: "user",
      content: text,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setIsTyping(true);

    // Simulate AI thinking delay
    await new Promise((resolve) => setTimeout(resolve, 600 + Math.random() * 800));

    const answer = findAnswer(text);

    const assistantMessage: Message = {
      id: (Date.now() + 1).toString(),
      role: "assistant",
      content: answer,
      timestamp: new Date(),
    };

    setIsTyping(false);
    setMessages((prev) => [...prev, assistantMessage]);
  };

  const formatMessage = (content: string) => {
    // Simple markdown-like formatting
    const lines = content.split("\n");
    return lines.map((line, i) => {
      // Bold text
      const formatted = line.replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>");
      // Bullet points
      if (line.startsWith("•")) {
        return (
          <div key={i} className="flex items-start gap-2 my-0.5">
            <span className="text-green-500 mt-0.5">•</span>
            <span dangerouslySetInnerHTML={{ __html: formatted.slice(1).trim() }} />
          </div>
        );
      }
      if (line.trim() === "") return <div key={i} className="h-2" />;
      return <div key={i} dangerouslySetInnerHTML={{ __html: formatted }} />;
    });
  };

  return (
    <div className="space-y-4 h-full flex flex-col">
      {/* Header */}
      <div className="flex items-center gap-3">
        <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-emerald-600 rounded-2xl flex items-center justify-center shadow-lg">
          <Bot size={24} className="text-white" />  {/* ← MODIFIÉ */}
        </div>
        <div>
          <h2 className="text-2xl font-bold text-slate-800">Ask Pluxee AI</h2>
          <p className="text-slate-500 text-sm">Assistant intelligent – Écosystème Pluxee Tunisie</p>
        </div>
        <div className="ml-auto flex items-center gap-2">
          <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
          <span className="text-sm text-green-600 font-medium">En ligne</span>
          <span className="flex items-center gap-1 text-xs bg-gradient-to-r from-purple-100 to-pink-100 text-purple-700 px-2 py-1 rounded-full font-bold">
            <Sparkles size={12} />  {/* ← MODIFIÉ */}
            BONUS FEATURE
          </span>
        </div>
      </div>

      {/* Quick questions */}
      <div>
        <p className="text-xs text-slate-400 mb-2 font-medium">Questions rapides :</p>
        <div className="flex flex-wrap gap-2">
          {QUICK_QUESTIONS.map((q) => (
            <motion.button
              key={q}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => handleSend(q)}
              className="text-xs bg-white border border-slate-200 hover:border-purple-300 hover:text-purple-600 text-slate-600 px-3 py-1.5 rounded-full font-medium transition-all shadow-sm"
            >
              {q}
            </motion.button>
          ))}
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 bg-white rounded-2xl border border-slate-100 overflow-hidden flex flex-col" style={{ minHeight: "400px" }}>
        <div className="flex-1 overflow-y-auto p-5 space-y-4" style={{ maxHeight: "500px" }}>
          <AnimatePresence>
            {messages.map((msg) => (
              <motion.div
                key={msg.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
              >
                <div
                  className={`flex items-start gap-3 max-w-[85%] ${
                    msg.role === "user" ? "flex-row-reverse" : "flex-row"
                  }`}
                >
                  {/* Avatar */}
                  <div
                    className={`w-8 h-8 rounded-xl flex items-center justify-center flex-shrink-0 ${
                      msg.role === "user"
                        ? "bg-green-500"
                        : "bg-gradient-to-br from-green-500 to-emerald-600"
                    }`}
                  >
                    {msg.role === "user" ? (
                      <User size={16} className="text-white" />  // ← MODIFIÉ
                    ) : (
                      <Bot size={16} className="text-white" />  // ← MODIFIÉ
                    )}
                  </div>

                  {/* Bubble */}
                  <div
                    className={`px-4 py-3 rounded-2xl text-sm leading-relaxed ${
                      msg.role === "user"
                        ? "bg-green-500 text-white rounded-tr-sm"
                        : "bg-slate-50 text-slate-700 border border-slate-100 rounded-tl-sm"
                    }`}
                  >
                    {msg.role === "assistant" ? formatMessage(msg.content) : msg.content}
                    <div
                      className={`text-xs mt-2 ${
                        msg.role === "user" ? "text-green-200" : "text-slate-400"
                      }`}
                    >
                      {msg.timestamp.toLocaleTimeString("fr-FR", { hour: "2-digit", minute: "2-digit" })}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>

          {/* Typing indicator */}
          <AnimatePresence>
            {isTyping && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="flex items-center gap-3"
              >
                <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-green-500 to-emerald-600flex items-center justify-center">
                  <Bot size={16} className="text-white" />  {/* ← MODIFIÉ */}
                </div>
                <div className="bg-slate-100 rounded-2xl rounded-tl-sm px-4 py-3 flex gap-1.5 items-center">
                  {[0, 1, 2].map((i) => (
                    <motion.div
                      key={i}
                      className="w-2 h-2 bg-slate-400 rounded-full"
                      animate={{ y: [-2, 2, -2] }}
                      transition={{ duration: 0.6, repeat: Infinity, delay: i * 0.15 }}
                    />
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
          <div ref={messagesEndRef} />
        </div>

        {/* Input */}
        <div className="border-t border-slate-100 p-4">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSend();
            }}
            className="flex gap-3"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Posez votre question sur Pluxee…"
              className="flex-1 px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-green-400 focus:bg-white transition-all"
            />
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              type="submit"
              disabled={!input.trim() || isTyping}
              className="px-5 py-3 bg-gradient-to-r from-green-500 to-emerald-600 text-white rounded-xl font-semibold text-sm disabled:opacity-50 disabled:cursor-not-allowed shadow-sm hover:shadow-md transition-all"
            >
              Envoyer →
            </motion.button>
          </form>
          <p className="text-xs text-slate-400 mt-2 text-center">
            Assistant basé sur la base de connaissances Pluxee Tunisie
          </p>
        </div>
      </div>
    </div>
  );
};

export default AIModule;