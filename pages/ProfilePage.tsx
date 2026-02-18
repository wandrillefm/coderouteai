import React, { useEffect, useState } from 'react';
import { UserStats } from '../types';
import { AuthService, User } from '../services/authService';
import { Trophy, Target, TrendingUp, History, AlertCircle, Award, LogOut, User as UserIcon, Loader2 } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';

export const ProfilePage: React.FC = () => {
  const [stats, setStats] = useState<UserStats | null>(null);
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const loadData = async () => {
      // 1. Charger l'utilisateur
      const currentUser = await AuthService.getCurrentUser();
      setUser(currentUser);

      // 2. Charger les stats (Clé dynamique basée sur l'ID user)
      const storageKey = await AuthService.getStatsKey();
      const saved = localStorage.getItem(storageKey);
      
      if (saved) {
        setStats(JSON.parse(saved));
      }
      setLoading(false);
    };

    loadData();

    // S'assurer que le profil se met à jour si l'état auth change
    const unsubscribe = AuthService.onAuthStateChange(() => {
        loadData();
    });

    return () => unsubscribe();
  }, []);

  const handleLogout = () => {
    AuthService.logout();
    navigate('/');
  };

  if (loading) {
    return (
        <div className="min-h-screen bg-gray-50 flex items-center justify-center">
            <Loader2 className="w-8 h-8 text-blue-600 animate-spin" />
        </div>
    );
  }

  if (!stats) {
    return (
      <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center text-center px-4">
        <div className="bg-white p-8 rounded-2xl shadow-lg max-w-md w-full">
           <div className="w-16 h-16 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
             <TrendingUp className="w-8 h-8" />
           </div>
           <h2 className="text-2xl font-bold text-gray-900 mb-2">Bienvenue {user ? (user.name || user.email) : 'Pilote'} !</h2>
           <p className="text-gray-500 mb-6">
             {user 
               ? "Vous n'avez pas encore de données. Lancez un test pour commencer." 
               : "Connectez-vous pour sauvegarder votre progression ou commencez un test."}
           </p>
           
           <div className="space-y-3">
             <Link to="/practice" className="block w-full py-3 bg-blue-600 text-white font-bold rounded-lg hover:bg-blue-700 transition-colors">
               Lancer un test
             </Link>
             {!user && (
               <Link to="/login" className="block w-full py-3 bg-white border-2 border-blue-600 text-blue-600 font-bold rounded-lg hover:bg-blue-50 transition-colors">
                 Se connecter
               </Link>
             )}
             {user && (
               <button onClick={handleLogout} className="block w-full py-2 text-gray-500 hover:text-red-600 text-sm">
                 Se déconnecter
               </button>
             )}
           </div>
        </div>
      </div>
    );
  }

  // Calculate Exam specifics
  const examStats = stats.themeStats['Examen Blanc'];
  const examAverage = examStats ? Math.round((examStats.correct / examStats.total) * 100) : 0;
  const examCount = stats.history.filter(h => h.theme === 'Examen Blanc').length;

  return (
    <div className="min-h-screen bg-gray-50 py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        
        {/* User Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4 bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-indigo-100 text-indigo-600 rounded-full flex items-center justify-center">
              <UserIcon className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-gray-900">
                {user ? `Profil de ${user.name || user.email}` : 'Profil Invité'}
              </h1>
              <p className="text-sm text-gray-500">
                {user ? user.email : 'Données stockées localement'}
              </p>
            </div>
          </div>
          
          <div className="flex items-center gap-3">
            {examAverage >= 85 && (
              <span className="px-4 py-2 bg-green-100 text-green-800 font-bold rounded-full flex items-center gap-2 shadow-sm border border-green-200">
                <Award className="w-5 h-5" />
                Prêt pour l'examen
              </span>
            )}
            {user && (
              <button 
                onClick={handleLogout}
                className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                title="Se déconnecter"
              >
                <LogOut className="w-5 h-5" />
              </button>
            )}
          </div>
        </div>

        {/* Stats globales */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-10">
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
            <div className="flex items-center gap-4 mb-2">
              <div className="p-3 bg-blue-50 text-blue-600 rounded-lg">
                <Target className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-semibold text-gray-700">Réussite Globale</h3>
            </div>
            <p className="text-4xl font-bold text-gray-900">{Math.round(stats.averageScore)}%</p>
            <p className="text-sm text-gray-500 mt-1">Moyenne de toutes les réponses</p>
          </div>

          <div className="bg-gradient-to-br from-indigo-500 to-blue-600 p-6 rounded-xl shadow-lg text-white transform hover:scale-105 transition-transform duration-300">
             <div className="flex items-center gap-4 mb-2">
              <div className="p-3 bg-white/20 rounded-lg backdrop-blur-sm">
                <Award className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-lg font-bold">Moyenne Examen</h3>
            </div>
            {examCount > 0 ? (
               <>
                 <p className="text-4xl font-bold">{examAverage}%</p>
                 <p className="text-sm text-blue-100 mt-1">Sur {examCount} examen(s) blanc(s)</p>
               </>
            ) : (
               <p className="text-sm opacity-90 mt-2">Passez un examen blanc pour voir votre niveau officiel.</p>
            )}
          </div>

          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
            <div className="flex items-center gap-4 mb-2">
              <div className="p-3 bg-purple-50 text-purple-600 rounded-lg">
                <TrendingUp className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-semibold text-gray-700">Tests Réalisés</h3>
            </div>
            <p className="text-4xl font-bold text-gray-900">{stats.totalQuizzes}</p>
            <p className="text-sm text-gray-500 mt-1">{stats.questionsAnswered} questions répondues</p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
            <div className="flex items-center gap-4 mb-2">
              <div className="p-3 bg-green-50 text-green-600 rounded-lg">
                <Trophy className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-semibold text-gray-700">Estimation</h3>
            </div>
            <p className="text-2xl font-bold text-gray-900">
              {examAverage >= 85 ? 'Prêt' : examAverage >= 70 ? 'Intermédiaire' : 'Débutant'}
            </p>
            <p className="text-sm text-gray-500 mt-1">Basé sur les examens blancs</p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Progression par thème */}
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
            <h3 className="text-xl font-bold text-gray-900 mb-6">Performance par Thème</h3>
            <div className="space-y-5">
              {Object.entries(stats.themeStats)
                .filter(([name]) => name !== 'Examen Blanc') // Hide Exam Blanc aggregate from themes list
                .map(([themeName, data]) => {
                const themeData = data as { correct: number; total: number };
                const percent = Math.round((themeData.correct / themeData.total) * 100);
                return (
                  <div key={themeName}>
                    <div className="flex justify-between text-sm font-medium mb-1">
                      <span className="text-gray-700">{themeName}</span>
                      <span className={`${percent >= 85 ? 'text-green-600' : 'text-orange-600'}`}>{percent}%</span>
                    </div>
                    <div className="w-full bg-gray-100 rounded-full h-2.5">
                      <div 
                        className={`h-2.5 rounded-full ${percent >= 85 ? 'bg-green-500' : percent >= 50 ? 'bg-orange-400' : 'bg-red-500'}`} 
                        style={{ width: `${percent}%` }}
                      ></div>
                    </div>
                  </div>
                );
              })}
              {Object.keys(stats.themeStats).filter(k => k !== 'Examen Blanc').length === 0 && (
                <div className="text-center text-gray-400 py-8">
                  Pas encore de données thématiques (Mode Entraînement).
                </div>
              )}
            </div>
          </div>

          {/* Historique récent */}
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
            <h3 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2">
              <History className="w-5 h-5" />
              Derniers Tests
            </h3>
            <div className="space-y-4">
              {stats.history.map((result, idx) => (
                <div key={idx} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                  <div>
                    <div className="flex items-center gap-2">
                      <p className="font-semibold text-gray-900">{result.theme}</p>
                      {result.theme === 'Examen Blanc' && <span className="text-[10px] bg-red-100 text-red-600 px-1.5 py-0.5 rounded font-bold uppercase">Examen</span>}
                    </div>
                    <p className="text-xs text-gray-500">{new Date(result.date).toLocaleDateString()} à {new Date(result.date).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}</p>
                  </div>
                  <div className={`px-3 py-1 rounded-full text-sm font-bold ${
                    (result.score / result.total) >= 0.85 ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
                  }`}>
                    {result.score}/{result.total}
                  </div>
                </div>
              ))}
              {stats.history.length === 0 && (
                <div className="text-center text-gray-400 py-8">
                  Aucun historique disponible.
                </div>
              )}
            </div>
          </div>
        </div>
        
        {/* Reset Zone */}
        <div className="mt-12 text-center">
            <button 
              onClick={async () => {
                if(window.confirm('Voulez-vous vraiment effacer toute votre progression ?')) {
                    const storageKey = await AuthService.getStatsKey();
                    localStorage.removeItem(storageKey);
                    setStats(null);
                }
              }}
              className="text-red-500 text-sm hover:text-red-700 underline flex items-center justify-center gap-1 mx-auto"
            >
                <AlertCircle className="w-3 h-3" />
                Réinitialiser la progression
            </button>
        </div>
      </div>
    </div>
  );
};