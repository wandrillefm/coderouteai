import React, { useState, useEffect } from 'react';
import { Question } from '../types';
import { CheckCircle2, XCircle, HelpCircle, Loader2, Image as ImageIcon } from 'lucide-react';

interface QuestionCardProps {
  question: Question;
  selectedOptions: number[];
  onToggleOption: (index: number) => void;
  isValidated: boolean;
  onValidate: () => void;
  onNext: () => void;
  isLast: boolean;
}

export const QuestionCard: React.FC<QuestionCardProps> = ({
  question,
  selectedOptions,
  onToggleOption,
  isValidated,
  onValidate,
  onNext,
  isLast
}) => {
  const [imageLoaded, setImageLoaded] = useState(false);
  
  // Reset load state when question changes
  useEffect(() => {
    setImageLoaded(false);
    const img = new Image();
    img.src = question.imageUrl;
    img.onload = () => setImageLoaded(true);
  }, [question.id, question.imageUrl]);

  const isCorrect = (index: number) => question.correctOptions.includes(index);
  const isSelected = (index: number) => selectedOptions.includes(index);

  const getOptionStyle = (index: number) => {
    const base = "w-full p-4 text-left border rounded-lg transition-all flex items-center justify-between group";
    
    if (isValidated) {
      if (isCorrect(index)) {
        return `${base} bg-green-50 border-green-500 text-green-800`;
      }
      if (isSelected(index) && !isCorrect(index)) {
        return `${base} bg-red-50 border-red-500 text-red-800`;
      }
      return `${base} opacity-50 border-gray-200`;
    }

    if (isSelected(index)) {
      return `${base} bg-blue-50 border-blue-500 text-blue-800 ring-1 ring-blue-500`;
    }

    return `${base} border-gray-200 hover:border-blue-300 hover:bg-gray-50`;
  };

  return (
    <div className="bg-white rounded-xl shadow-lg overflow-hidden max-w-4xl mx-auto">
      {/* Zone Image */}
      <div className="relative aspect-video bg-gray-900 flex items-center justify-center overflow-hidden">
        {/* Placeholder Loader */}
        <div className={`absolute inset-0 flex items-center justify-center bg-gray-800 transition-opacity duration-500 ${imageLoaded ? 'opacity-0 z-0' : 'opacity-100 z-10'}`}>
          <div className="flex flex-col items-center text-white space-y-3">
            <Loader2 className="w-10 h-10 animate-spin text-blue-400" />
            <span className="text-sm font-medium bg-black/30 px-3 py-1 rounded-full backdrop-blur-sm">
              Chargement...
            </span>
          </div>
        </div>

        {/* Real Image */}
        <img 
          src={question.imageUrl} 
          alt="Situation de conduite" 
          className={`w-full h-full object-cover transition-opacity duration-700 ${imageLoaded ? 'opacity-100' : 'opacity-0'}`}
        />
        
        {/* Badge Thème */}
        <div className="absolute top-4 left-4 z-20">
          <span className="px-3 py-1 bg-blue-600/90 backdrop-blur-md text-white text-xs font-bold uppercase tracking-wider rounded-md shadow-sm">
            {question.theme}
          </span>
        </div>
      </div>

      <div className="p-6 sm:p-8">
        {/* Scénario (Texte sous l'image) */}
        <div className="mb-6 p-4 bg-gray-50 border-l-4 border-blue-500 rounded-r-lg">
          <p className="text-gray-700 italic text-lg leading-relaxed">
            "{question.scenario}"
          </p>
        </div>

        {/* Question */}
        <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mb-8">
          {question.questionText}
        </h2>

        {/* Options */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {question.options.map((option, idx) => (
            <button
              key={idx}
              onClick={() => !isValidated && onToggleOption(idx)}
              disabled={isValidated}
              className={getOptionStyle(idx)}
            >
              <div className="flex items-center space-x-3">
                <span className={`flex-shrink-0 w-8 h-8 flex items-center justify-center rounded-full border-2 font-bold ${
                  isSelected(idx) || (isValidated && isCorrect(idx)) 
                    ? 'border-current' 
                    : 'border-gray-300 text-gray-400 group-hover:border-gray-400'
                }`}>
                  {String.fromCharCode(65 + idx)}
                </span>
                <span className="font-medium">{option}</span>
              </div>
              {isValidated && isCorrect(idx) && <CheckCircle2 className="w-6 h-6 text-green-600" />}
              {isValidated && isSelected(idx) && !isCorrect(idx) && <XCircle className="w-6 h-6 text-red-600" />}
            </button>
          ))}
        </div>

        {/* Explication */}
        {isValidated && (
          <div className="mt-8 p-5 bg-blue-50 rounded-xl border border-blue-100 animate-fade-in">
            <div className="flex items-start space-x-3">
              <HelpCircle className="w-6 h-6 text-blue-600 flex-shrink-0 mt-0.5" />
              <div>
                <h4 className="font-bold text-blue-900 mb-2">L'explication du moniteur</h4>
                <p className="text-blue-800 leading-relaxed">{question.explanation}</p>
              </div>
            </div>
          </div>
        )}

        {/* Boutons d'action */}
        <div className="mt-8 flex justify-end pt-4 border-t border-gray-100">
          {!isValidated ? (
            <button
              onClick={onValidate}
              disabled={selectedOptions.length === 0}
              className="px-8 py-3 bg-blue-600 text-white font-bold rounded-lg shadow-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all transform hover:scale-105"
            >
              Valider
            </button>
          ) : (
            <button
              onClick={onNext}
              className="px-8 py-3 bg-gray-900 text-white font-bold rounded-lg shadow-lg hover:bg-gray-800 transition-all transform hover:scale-105 flex items-center"
            >
              {isLast ? "Voir les résultats" : "Question suivante"}
            </button>
          )}
        </div>
      </div>
    </div>
  );
};