import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Question, Theme, UserStats, QuizResult } from '../types';
import { generateQuestions } from '../services/geminiService';
import { QuestionCard } from '../components/QuestionCard';
import { AuthService } from '../services/authService';
import { Loader2, AlertTriangle, RefreshCw, BarChart3, Timer } from 'lucide-react';

export const QuizPage: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [questions, setQuestions] = useState<Question[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOptions, setSelectedOptions] = useState<number[]>([]);
  const [isValidated, setIsValidated] = useState(false);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);
  
  // Timer state
  const [timeLeft, setTimeLeft] = useState(30);

  // Extract theme and mode from state
  const state = location.state as { theme: Theme | 'MIX', mode?: 'EXAM' | 'PRACTICE' };
  const theme = state?.theme || 'MIX';
  const mode = state?.mode || 'PRACTICE';
  
  const QUESTION_COUNT = mode === 'EXAM' ? 20 : 5;
  const TIMER_SECONDS = 30;

  useEffect(() => {
    const loadQuiz = async () => {
      setLoading(true);
      const data = await generateQuestions(theme, QUESTION_COUNT);
      setQuestions(data);
      setLoading(false);
    };

    loadQuiz();
  }, [theme, QUESTION_COUNT]);

  // Timer logic for Exam Mode
  useEffect(() => {
    if (mode === 'EXAM' && !isValidated && !loading && !showResult) {
      setTimeLeft(TIMER_SECONDS);
      
      const timer = setInterval(() => {
        setTimeLeft((prev) => {
          if (prev <= 1) {
            clearInterval(timer);
            // On laisse l'effet suivant gérer la validation
            return 0;
          }
          return prev - 1;
        });
      }, 1000);

      return () => clearInterval(timer);
    }
  }, [currentIndex, mode, isValidated, loading, showResult]);

  // Effect to handle time out
  useEffect(() => {
    if (mode === 'EXAM' && timeLeft === 0 && !isValidated && !showResult) {
      handleValidate(); 
    }
  }, [timeLeft, mode, isValidated, showResult]);

  const saveResults = async (finalScore: number, totalQuestions: number) => {
    // Utilisation de la clé spécifique à l'utilisateur
    const storageKey = await AuthService.getStatsKey();
    const statsStr = localStorage.getItem(storageKey);
    
    let stats: UserStats = statsStr ? JSON.parse(statsStr) : {
      totalQuizzes: 0,
      averageScore: 0,
      questionsAnswered: 0,
      themeStats: {},
      history: []
    };

    // Update general stats
    const oldTotalScore = stats.averageScore * stats.totalQuizzes;
    stats.totalQuizzes += 1;
    stats.averageScore = (oldTotalScore + (finalScore / totalQuestions) * 100) / stats.totalQuizzes;
    stats.questionsAnswered += totalQuestions;

    // Determine label for history
    const historyLabel = mode === 'EXAM' ? 'Examen Blanc' : (theme === 'MIX' ? 'Entraînement Aléatoire' : theme);

    // Update history
    const newResult: QuizResult = {
      date: new Date().toISOString(),
      theme: historyLabel,
      score: finalScore,
      total: totalQuestions
    };
    stats.history = [newResult, ...stats.history].slice(0, 20); // Keep last 20

    // Update theme stats
    const themeKey = mode === 'EXAM' ? 'Examen Blanc' : (theme === 'MIX' ? 'Mixte' : theme);
    
    if (!stats.themeStats[themeKey]) {
      stats.themeStats[themeKey] = { correct: 0, total: 0 };
    }
    stats.themeStats[themeKey].correct += finalScore;
    stats.themeStats[themeKey].total += totalQuestions;

    localStorage.setItem(storageKey, JSON.stringify(stats));
  };

  const handleToggleOption = (index: number) => {
    setSelectedOptions(prev => 
      prev.includes(index) 
        ? prev.filter(i => i !== index) 
        : [...prev, index]
    );
  };

  const handleValidate = () => {
    const currentQuestion = questions[currentIndex];
    
    const isCorrect = 
      selectedOptions.length === currentQuestion.correctOptions.length &&
      selectedOptions.every(opt => currentQuestion.correctOptions.includes(opt));
    
    if (isCorrect) {
      setScore(prev => prev + 1);
    }
    setIsValidated(true);
  };

  const handleNext = () => {
    if (currentIndex < questions.length - 1) {
      setCurrentIndex(prev => prev + 1);
      setSelectedOptions([]);
      setIsValidated(false);
      setTimeLeft(TIMER_SECONDS);
    } else {
      setShowResult(true);
      saveResults(score, questions.length);
    }
  };

  if (loading) {
    return (
      <div className="min-h-[80vh] flex flex-col items-center justify-center bg-gray-50 text-center px-4">
        <Loader2 className="w-12 h-12 text-blue-600 animate-spin mb-4" />
        <h2 className="text-xl font-bold text-gray-800">
          {mode === 'EXAM' ? "Préparation de l'Examen..." : "Préparation de la séance..."}
        </h2>
        <p className="text-gray-500 mt-2">
          Chargement des situations officielles
        </p>
      </div>
    );
  }

  if (questions.length === 0) {
    return (
      <div className="min-h-[80vh] flex flex-col items-center justify-center bg-gray-50 text-center px-4">
        <AlertTriangle className="w-16 h-16 text-yellow-500 mb-4" />
        <h2 className="text-xl font-bold text-gray-800">Erreur de chargement</h2>
        <p className="text-gray-500 mt-2 mb-6">Impossible de générer le quiz. Veuillez réessayer.</p>
        <button 
          onClick={() => window.location.reload()} 
          className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
        >
          Réessayer
        </button>
      </div>
    );
  }

  if (showResult) {
    const percentage = Math.round((score / questions.length) * 100);
    const passed = percentage >= 85; 

    return (
      <div className="min-h-[80vh] flex items-center justify-center bg-gray-50 px-4">
        <div className="bg-white p-8 rounded-2xl shadow-xl max-w-lg w-full text-center animate-fade-in">
          <div className={`w-32 h-32 rounded-full mx-auto flex items-center justify-center mb-6 border-4 ${passed ? 'bg-green-50 border-green-200 text-green-600' : 'bg-red-50 border-red-200 text-red-600'}`}>
            <div className="flex flex-col">
              <span className="text-4xl font-extrabold">{score}</span>
              <span className="text-sm font-medium text-gray-400">sur {questions.length}</span>
            </div>
          </div>
          
          <h2 className="text-3xl font-bold text-gray-900 mb-2">
            {passed ? "FÉLICITATIONS !" : "AJOURNÉ"}
          </h2>
          <p className="text-gray-600 mb-8 text-lg">
            {passed 
              ? "Vous avez le niveau pour l'examen officiel." 
              : "Il y a encore quelques fautes éliminatoires. Continuez l'entraînement !"}
          </p>
          
          <div className="space-y-3">
             <button 
              onClick={() => navigate('/profile')} 
              className="w-full py-4 bg-indigo-600 text-white font-bold rounded-xl hover:bg-indigo-700 transition-colors flex items-center justify-center gap-2 shadow-lg shadow-indigo-200"
            >
              <BarChart3 className="w-5 h-5" />
              Voir ma progression détaillée
            </button>
            <div className="grid grid-cols-2 gap-3">
              <button 
                onClick={() => window.location.reload()} 
                className="w-full py-3 bg-white border-2 border-gray-100 text-gray-700 font-bold rounded-xl hover:bg-gray-50 transition-colors flex items-center justify-center gap-2"
              >
                <RefreshCw className="w-4 h-4" />
                Recommencer
              </button>
              <button 
                onClick={() => navigate('/practice')} 
                className="w-full py-3 bg-white border-2 border-gray-100 text-gray-700 font-bold rounded-xl hover:bg-gray-50 transition-colors"
              >
                Changer
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-6 px-4 sm:px-6 lg:px-8">
      {/* Quiz Header Info */}
      <div className="max-w-4xl mx-auto mb-6 flex flex-col sm:flex-row justify-between items-center bg-white px-6 py-4 rounded-xl shadow-sm border border-gray-100 gap-4">
        <div className="flex items-center gap-4">
           <div className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${mode === 'EXAM' ? 'bg-red-100 text-red-700' : 'bg-blue-100 text-blue-700'}`}>
             {mode === 'EXAM' ? 'Mode Examen' : 'Entraînement'}
           </div>
           <span className="font-semibold text-gray-700">Question {currentIndex + 1} / {questions.length}</span>
        </div>
        
        <div className="flex items-center gap-6 w-full sm:w-auto justify-between sm:justify-end">
           {/* Timer Display for Exam */}
           {mode === 'EXAM' && !isValidated && (
             <div className={`flex items-center gap-2 font-mono text-lg font-bold ${timeLeft <= 10 ? 'text-red-600 animate-pulse' : 'text-gray-700'}`}>
               <Timer className="w-5 h-5" />
               {timeLeft}s
             </div>
           )}

           <div className="flex items-center gap-2 bg-gray-50 px-3 py-1 rounded-lg">
             <div className="flex gap-0.5">
                {[...Array(Math.min(5, score))].map((_, i) => (
                  <div key={i} className="w-1.5 h-4 bg-green-500 rounded-sm"></div>
                ))}
             </div>
             <span className="text-sm font-bold text-gray-600 ml-1">{score} pts</span>
           </div>
        </div>
      </div>
      
      <QuestionCard
        question={questions[currentIndex]}
        selectedOptions={selectedOptions}
        onToggleOption={handleToggleOption}
        isValidated={isValidated}
        onValidate={() => handleValidate()}
        onNext={handleNext}
        isLast={currentIndex === questions.length - 1}
      />
    </div>
  );
};