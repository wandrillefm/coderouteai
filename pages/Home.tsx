import React from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, BookOpen, Clock, PlayCircle } from 'lucide-react';

export const Home: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-50 pb-12">
      {/* Hero Section */}
      <div className="bg-blue-700 text-white py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight mb-6">
            Révisez votre Code de la Route avec l'IA
          </h1>
          <p className="max-w-2xl mx-auto text-xl text-blue-100 mb-10">
            Générez des questions illimitées, obtenez des explications claires et apprenez à votre rythme grâce à notre moteur intelligent Gemini.
          </p>
          <div className="flex justify-center gap-4 flex-col sm:flex-row">
            <Link to="/practice" className="px-8 py-4 bg-white text-blue-700 font-bold rounded-lg shadow-lg hover:bg-blue-50 transition-all flex items-center justify-center gap-2">
              <PlayCircle className="w-5 h-5" />
              Commencer l'entraînement
            </Link>
            <Link to="/learn" className="px-8 py-4 bg-blue-800 text-white font-bold rounded-lg shadow-lg hover:bg-blue-900 transition-all flex items-center justify-center gap-2">
              <BookOpen className="w-5 h-5" />
              Réviser les cours
            </Link>
          </div>
        </div>
      </div>

      {/* Features Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <FeatureCard 
            icon={<ShieldCheck className="w-8 h-8 text-green-500" />}
            title="Questions Illimitées"
            description="L'IA génère de nouvelles situations à chaque session. Ne tombez jamais sur la même série."
          />
          <FeatureCard 
            icon={<BookOpen className="w-8 h-8 text-blue-500" />}
            title="Explications Détaillées"
            description="Comprenez vos erreurs grâce à des analyses précises basées sur le code officiel."
          />
          <FeatureCard 
            icon={<Clock className="w-8 h-8 text-purple-500" />}
            title="Mode Examen"
            description="Entraînez-vous dans les conditions réelles : 40 questions, temps limité (bientôt disponible)."
          />
        </div>
      </div>
    </div>
  );
};

const FeatureCard: React.FC<{ icon: React.ReactNode, title: string, description: string }> = ({ icon, title, description }) => (
  <div className="bg-white p-8 rounded-xl shadow-md hover:shadow-lg transition-shadow">
    <div className="bg-gray-50 w-16 h-16 rounded-full flex items-center justify-center mb-6">
      {icon}
    </div>
    <h3 className="text-xl font-bold text-gray-900 mb-3">{title}</h3>
    <p className="text-gray-600 leading-relaxed">
      {description}
    </p>
  </div>
);
