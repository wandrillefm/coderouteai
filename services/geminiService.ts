import { Question, Theme, LessonContent } from "../types";
import { STATIC_QUESTIONS } from "./staticQuestions";

// On garde l'import pour la compatibilité, mais on ne l'utilise plus pour les questions
// import { GoogleGenAI } from "@google/genai";
// const apiKey = process.env.API_KEY || "";
// const ai = new GoogleGenAI({ apiKey });

export const generateQuestions = async (theme: Theme | 'MIX', count: number = 5): Promise<Question[]> => {
  // Simulation d'un délai réseau ultra-court pour la fluidité de l'UI (optionnel)
  await new Promise(resolve => setTimeout(resolve, 300));

  let availableQuestions = [...STATIC_QUESTIONS];

  // 1. Filtrage par thème
  if (theme !== 'MIX') {
    availableQuestions = availableQuestions.filter(q => q.theme === theme);
  }

  // 2. Mélange (Shuffle) de Fisher-Yates
  for (let i = availableQuestions.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [availableQuestions[i], availableQuestions[j]] = [availableQuestions[j], availableQuestions[i]];
  }

  // 3. Sélection du nombre demandé
  // Si on n'a pas assez de questions pour ce thème, on renvoie tout ce qu'on a
  return availableQuestions.slice(0, count);
};

export const generateScenarioImage = async (scenario: string): Promise<string | null> => {
  // Cette fonction reste dispo pour les cas dynamiques, 
  // mais QuestionCard privilégiera désormais les imgKeywords statiques.
  // Fallback simple si jamais utilisé :
  return `https://loremflickr.com/800/450/road,driving?lock=${Date.now()}`;
};

export const generateLesson = async (theme: Theme): Promise<LessonContent> => {
  return { 
    title: "Erreur", 
    content: "Utilisez le contenu statique via staticLessons.ts", 
    keyPoints: [] 
  };
};