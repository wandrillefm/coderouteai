import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Theme } from '../types';
import { 
  Signpost, 
  User, 
  Map, 
  Users, 
  FileText, 
  Ambulance, 
  Key, 
  Wrench, 
  ShieldCheck, 
  Leaf, 
  Shuffle,
  Timer
} from 'lucide-react';

export const PracticeSetup: React.FC = () => {
  const navigate = useNavigate();

  const handleSelect = (themeId: string) => {
    // Mode Entraînement : 5 questions, pas de chrono stressant
    navigate('/quiz', { state: { theme: themeId, mode: 'PRACTICE' } });
  };

  const handleExam = () => {
    // Mode Examen : 20 questions (pour la démo), chrono 30s
    navigate('/quiz', { state: { theme: 'MIX', mode: 'EXAM' } });
  };

  const categories = [
    { 
      id: Theme.CIRCULATION, 
      label: 'La Circulation routière', 
      desc: 'Signalisation, priorités, vitesses',
      icon: <Signpost className="w-6 h-6" />, 
      color: "bg-blue-500", 
      lightColor: "bg-blue-50 text-blue-700" 
    },
    { 
      id: Theme.CONDUCTEUR, 
      label: 'Le Conducteur', 
      desc: 'Temps de réaction, alcool, fatigue',
      icon: <User className="w-6 h-6" />, 
      color: "bg-indigo-500", 
      lightColor: "bg-indigo-50 text-indigo-700" 
    },
    { 
      id: Theme.ROUTE, 
      label: 'La Route', 
      desc: 'Intempéries, nuit, autoroute',
      icon: <Map className="w-6 h-6" />, 
      color: "bg-slate-500", 
      lightColor: "bg-slate-50 text-slate-700" 
    },
    { 
      id: Theme.USAGERS, 
      label: 'Les Autres usagers', 
      desc: 'Piétons, cyclistes, poids lourds',
      icon: <Users className="w-6 h-6" />, 
      color: "bg-orange-500", 
      lightColor: "bg-orange-50 text-orange-700" 
    },
    { 
      id: Theme.DIVERS, 
      label: 'Réglementation & Divers', 
      desc: 'Documents, permis, infractions',
      icon: <FileText className="w-6 h-6" />, 
      color: "bg-gray-500", 
      lightColor: "bg-gray-50 text-gray-700" 
    },
    { 
      id: Theme.PREMIERS_SECOURS, 
      label: 'Premiers secours', 
      desc: 'Accidents, gestes qui sauvent',
      icon: <Ambulance className="w-6 h-6" />, 
      color: "bg-red-500", 
      lightColor: "bg-red-50 text-red-700" 
    },
    { 
      id: Theme.VEHICULE_INSTALLATION, 
      label: 'Prendre/Quitter son véhicule', 
      desc: 'Installation, visibilité',
      icon: <Key className="w-6 h-6" />, 
      color: "bg-purple-500", 
      lightColor: "bg-purple-50 text-purple-700" 
    },
    { 
      id: Theme.MECANIQUE, 
      label: 'Mécanique & Équipements', 
      desc: 'Entretien, dépannage, voyants',
      icon: <Wrench className="w-6 h-6" />, 
      color: "bg-zinc-500", 
      lightColor: "bg-zinc-50 text-zinc-700" 
    },
    { 
      id: Theme.SECURITE, 
      label: 'Sécurité du passager', 
      desc: 'Ceinture, siège auto, airbag',
      icon: <ShieldCheck className="w-6 h-6" />, 
      color: "bg-cyan-500", 
      lightColor: "bg-cyan-50 text-cyan-700" 
    },
    { 
      id: Theme.ENVIRONNEMENT, 
      label: 'L\'Environnement', 
      desc: 'Éco-conduite, pollution',
      icon: <Leaf className="w-6 h-6" />, 
      color: "bg-green-500", 
      lightColor: "bg-green-50 text-green-700" 
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50 py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-3xl font-extrabold text-gray-900 text-center mb-4">
          Entraînement & Examen
        </h1>
        <p className="text-center text-gray-500 mb-12 max-w-2xl mx-auto">
          Choisissez un thème spécifique pour réviser ou lancez l'examen blanc pour tester votre niveau en conditions réelles.
        </p>
        
        {/* Mode Examen Blanc Highlighted */}
        <div className="mb-12 transform hover:scale-[1.01] transition-transform duration-300">
          <button
            onClick={handleExam}
            className="w-full bg-gradient-to-r from-blue-700 to-indigo-800 rounded-2xl shadow-xl p-8 text-left relative overflow-hidden group border-2 border-blue-600/50"
          >
            <div className="absolute top-0 right-0 w-64 h-64 bg-white opacity-5 rounded-full -mr-16 -mt-16 transition-transform group-hover:scale-110"></div>
            
            <div className="relative z-10 flex flex-col sm:flex-row items-center sm:justify-between gap-6">
              <div className="flex items-center gap-6">
                <div className="p-4 bg-white/20 rounded-xl backdrop-blur-sm border border-white/10">
                  <Timer className="w-10 h-10 text-white animate-pulse" />
                </div>
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <h2 className="text-2xl font-bold text-white">Examen Blanc Officiel</h2>
                    <span className="bg-red-500 text-white text-xs font-bold px-2 py-0.5 rounded animate-pulse">LIVE</span>
                  </div>
                  <ul className="text-blue-100 text-sm space-y-1">
                    <li className="flex items-center gap-2">
                      <Shuffle className="w-4 h-4" /> 20 Questions (Mélange des thèmes)
                    </li>
                    <li className="flex items-center gap-2">
                      <Timer className="w-4 h-4" /> Chronomètre 30s par question
                    </li>
                  </ul>
                </div>
              </div>
              <span className="px-8 py-4 bg-white text-blue-800 font-bold text-lg rounded-xl shadow-lg hover:bg-blue-50 transition-colors whitespace-nowrap">
                Commencer l'Examen
              </span>
            </div>
          </button>
        </div>

        {/* Grid des 10 thèmes */}
        <h3 className="text-xl font-bold text-gray-800 mb-6 px-2 border-l-4 border-blue-500 flex justify-between items-end">
          <span>Entraînement par Thème</span>
          <span className="text-sm font-normal text-gray-500">5 questions • Sans chrono</span>
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => handleSelect(cat.id)}
              className="group flex flex-col bg-white rounded-xl border border-gray-100 shadow-sm hover:shadow-xl hover:border-blue-200 transition-all duration-300 overflow-hidden text-left"
            >
              <div className="p-6 flex-grow">
                <div className={`w-12 h-12 rounded-lg ${cat.lightColor} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                  {cat.icon}
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors">
                  {cat.label}
                </h3>
                <p className="text-sm text-gray-500 leading-relaxed">
                  {cat.desc}
                </p>
              </div>
              <div className={`h-1.5 w-full ${cat.color} opacity-80`}></div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};