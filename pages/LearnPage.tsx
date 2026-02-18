import React, { useState } from 'react';
import { Theme, LessonContent } from '../types';
import { getStaticLesson } from '../services/staticLessons';
import { Book, ChevronRight, Bookmark } from 'lucide-react';

export const LearnPage: React.FC = () => {
  const [selectedTheme, setSelectedTheme] = useState<string | null>(null);
  const [lesson, setLesson] = useState<LessonContent | null>(null);

  const handleThemeSelect = (themeName: string) => {
    setSelectedTheme(themeName);
    const data = getStaticLesson(themeName);
    setLesson(data);
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col md:flex-row">
      {/* Sidebar for themes */}
      <div className="w-full md:w-80 bg-white border-r border-gray-200 p-6 shadow-sm z-10">
        <h2 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2">
          <Book className="w-6 h-6 text-blue-600" />
          Sommaire Officiel
        </h2>
        <nav className="space-y-1">
          {Object.values(Theme).map((theme) => (
            <button
              key={theme}
              onClick={() => handleThemeSelect(theme)}
              className={`w-full text-left px-4 py-3 rounded-lg text-sm font-medium transition-all duration-200 flex items-center justify-between group ${
                selectedTheme === theme 
                  ? 'bg-blue-50 text-blue-700 shadow-sm ring-1 ring-blue-100' 
                  : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
              }`}
            >
              <span>{theme}</span>
              <ChevronRight className={`w-4 h-4 transition-all duration-200 ${selectedTheme === theme ? 'opacity-100 translate-x-1' : 'opacity-0 -translate-x-2 group-hover:opacity-50'}`} />
            </button>
          ))}
        </nav>
      </div>

      {/* Content Area */}
      <div className="flex-1 p-6 md:p-12 overflow-y-auto">
        {!selectedTheme ? (
          <div className="h-full flex flex-col items-center justify-center text-gray-400 animate-fade-in">
            <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mb-6">
               <Book className="w-10 h-10 text-gray-300" />
            </div>
            <h3 className="text-xl font-semibold text-gray-700 mb-2">Centre de Révision</h3>
            <p className="text-lg max-w-md text-center text-gray-500">Sélectionnez un chapitre dans le sommaire pour accéder aux fiches de révision officielles.</p>
          </div>
        ) : lesson ? (
          <div className="max-w-4xl mx-auto animate-fade-in pb-10">
            <div className="mb-8 border-b border-gray-200 pb-6">
              <span className="text-sm font-bold text-blue-600 uppercase tracking-wider mb-2 block">Fiche de Cours</span>
              <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-900">{lesson.title}</h1>
            </div>
            
            <div className="prose prose-lg prose-blue max-w-none text-gray-700 leading-relaxed whitespace-pre-line mb-10">
              {lesson.content}
            </div>

            <div className="bg-yellow-50 border-l-4 border-yellow-400 p-8 rounded-r-xl shadow-sm">
              <h3 className="text-xl font-bold text-yellow-900 mb-6 flex items-center gap-2">
                <Bookmark className="w-6 h-6 fill-current" />
                L'Essentiel pour l'Examen
              </h3>
              <ul className="space-y-4">
                {lesson.keyPoints.map((point, idx) => (
                  <li key={idx} className="flex items-start text-yellow-800 font-medium text-lg">
                    <span className="mr-3 text-yellow-500">•</span>
                    {point}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ) : (
           <div className="h-full flex flex-col items-center justify-center text-gray-400">
             <p>Contenu en cours de rédaction.</p>
           </div>
        )}
      </div>
    </div>
  );
};