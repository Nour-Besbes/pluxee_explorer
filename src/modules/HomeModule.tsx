import React from "react";
import { motion } from "framer-motion";
import { PLUXEE_STATS } from "../data/pluxeeData";
import { iconMap } from "../iconMap";

interface HomeModuleProps {
  onNavigate: (module: any) => void;
}

const HomeModule: React.FC<HomeModuleProps> = ({ onNavigate }) => {
  return (
    <div className="space-y-8">
      {/* Hero */}
      <motion.div
  initial={{ opacity: 0, y: -20 }}
  animate={{ opacity: 1, y: 0 }}
  className="relative overflow-hidden rounded-3xl text-white p-10 shadow-2xl"
  style={{
    backgroundImage: `url(./bg.jpg)`,
    backgroundSize: "cover",
    backgroundPosition: "center",
  }}
>
        {/* Decorative circles */}
        <div className="absolute -top-16 -right-16 w-64 h-64 bg-white/5 rounded-full" />
        <div className="absolute -bottom-12 -left-12 w-48 h-48 bg-white/5 rounded-full" />
        <div className="absolute top-1/2 right-1/4 w-32 h-32 bg-white/5 rounded-full" />

        <div className="relative z-10">
          <div className="flex items-center gap-3 mb-6">
           <img
              src="./logo.jpg"
              alt="Pluxee Logo"
              className="w-30 h-25 object-contain bg-white/20 backdrop-blur-sm rounded-2xl p-2 shadow-lg border border-white/20"
            />
            <div>
              <h1 className="text-4xl font-bold">Pluxee Explorer</h1>
              <p className="text-green-200 text-lg">Plateforme Interactive d'Onboarding</p>
            </div>
          </div>
          <p className="text-green-100 text-lg max-w-2xl leading-relaxed mb-8">
            Bienvenue dans votre espace d'intégration interactif. Découvrez l'écosystème Pluxee Tunisie, 
            ses processus métiers et ses systèmes d'information en quelques clics.
          </p>
          <div className="flex flex-wrap gap-3">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => onNavigate("onboarding")}
              className="bg-white text-green-700 font-bold px-6 py-3 rounded-xl shadow-lg hover:shadow-xl transition-all"
            >
               Commencer le parcours
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => onNavigate("ecosystem")}
              className="bg-white/10 backdrop-blur border border-white/20 text-white font-semibold px-6 py-3 rounded-xl hover:bg-white/20 transition-all"
            >
               Explorer l'écosystème
            </motion.button>
          </div>
        </div>
      </motion.div>

      {/* Stats */}
      <div>
        <h2 className="text-2xl font-bold text-slate-800 mb-5">Pluxee en chiffres</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {PLUXEE_STATS.map((stat, i) => (
            <motion.div
  key={stat.label}
  initial={{ opacity: 0, scale: 0.9 }}
  animate={{ opacity: 1, scale: 1 }}
  transition={{ delay: i * 0.08 }}
  className="relative overflow-hidden rounded-2xl p-5 shadow-sm border border-slate-100 h-44"
  style={{
    backgroundImage: `url(${stat.image})`,
    backgroundSize: "cover",
    backgroundPosition: "center",
  }}
>
  {/* Overlay */}
  <div className="absolute inset-0 bg-black/20" />
              <div className="text-2xl font-extrabold text-black text-center group-hover:text-green-600 transition-colors">
                {stat.value}
              </div>
              <div className="text-lg text-dark font-medium text-center">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* About Pluxee */}
      <div className="grid md:grid-cols-2 gap-6">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100 bg-[url('/bg2.jpg')] bg-cover bg-left "
        >
          <h3 className="text-xl font-bold text-slate-800 mb-4 flex items-center gap-2">
            Qui est Pluxee ?
          </h3>
          <p className="text-white leading-relaxed mb-4">
            <strong>Pluxee</strong> (anciennement <em>Sodexo Benefits & Rewards</em>) est un leader mondial 
            des avantages salariaux et des solutions d'engagement employés. Présente dans <strong>28 pays</strong>, 
            Pluxee accompagne plus de <strong>500 000 entreprises clientes</strong> à travers le monde.
          </p>
          <p className="text-white leading-relaxed">
            En Tunisie, Pluxee propose des solutions innovantes comme la <strong>carte PLX</strong> pour 
            les avantages en nature, les titres-restaurant dématérialisés et bien plus encore.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.4 }}
          className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100  bg-[url('/bg3.jpg')] bg-cover bg-left "
        >
          <h3 className="text-xl font-bold text-slate-800 mb-4 flex items-center gap-2">
            Notre Mission
          </h3>
          <div className="space-y-3 ">
           {[
  { icon: "Briefcase", text: "Améliorer la qualité de vie au travail" },
  { icon: "CreditCard", text: "Gérer les avantages salariaux des employés" },
  { icon: "Handshake", text: "Connecter entreprises,salariés,commerçants" },
  { icon: "Globe", text: "Promouvoir l'économie locale via les affiliés" },
  { icon: "CheckCircle", text: "Sécuriser les transactions et la conformité" },
].map((item) => {
  const Icon = iconMap[item.icon];

  return (
    <div key={item.text} className="flex items-center gap-3 text-white">
      <span className="text-xl">
        {Icon && <Icon size={18} />}
      </span>
      <span>{item.text}</span>
    </div>
  );
})}
          </div>
        </motion.div>
      </div>

      {/* Products */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100"
      >
        <h3 className="text-xl font-bold text-slate-800 mb-5 flex items-center gap-2">
           Nos Produits & Services
        </h3>
        <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-4">
        {[
  {
    icon: "CreditCard",
    title: "Carte PLX",
    desc: "Carte multi-usage pour avantages salariaux",
  },
  {
    icon: "Ticket",
    title: "Titres-Restaurant",
    desc: "Solution démat. pour les repas des salariés",
  },
  {
    icon: "Trophy",
    title: "Cartes Cadeaux",
    desc: "Incentives et récompenses pour équipes",
  },
  {
    icon: "Shirt",
    title: "Avantages Habillement",
    desc: "Prise en charge des frais d’habillement professionnel",
  },
].map((product) => {
  const Icon = iconMap[product.icon];

  return (
    <div
      key={product.title}
      className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-4 border border-green-100"
    >
      <div className="text-3xl mb-2">
        {Icon && <Icon size={26} />}
      </div>

      <div className="font-bold text-slate-800 text-sm">
        {product.title}
      </div>

      <div className="text-xs text-slate-500 mt-1">
        {product.desc}
      </div>
    </div>
  );
})}
        </div>
      </motion.div>

     
    </div>
  );
};

export default HomeModule;
