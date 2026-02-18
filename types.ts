
export enum QuizMode {
  PRACTICE = 'PRACTICE', // Entraînement par thème
  EXAM = 'EXAM',         // Mode examen (40 questions)
  LESSON = 'LESSON'      // Mode apprentissage
}

export enum Theme {
  CIRCULATION = 'La Circulation routière',
  CONDUCTEUR = 'Le Conducteur',
  ROUTE = 'La Route',
  USAGERS = 'Les Autres usagers',
  DIVERS = 'Réglementation et Notions diverses',
  PREMIERS_SECOURS = 'Premiers secours',
  VEHICULE_INSTALLATION = 'Prendre et quitter son véhicule',
  MECANIQUE = 'Mécanique et Équipements',
  SECURITE = 'Sécurité des passagers et du véhicule',
  ENVIRONNEMENT = 'L\'Environnement (Éco-conduite)'
}

export interface Question {
  id: string;
  theme: string;
  scenario: string; // Description de la situation visuelle imaginée
  imageUrl: string; // URL directe de l'image pour garantir la pertinence
  questionText: string;
  options: string[]; // 4 options
  correctOptions: number[]; // Indices des bonnes réponses (peut être multiple)
  explanation: string;
  difficulty: 'facile' | 'moyen' | 'difficile';
}

export interface QuizState {
  currentQuestionIndex: number;
  score: number;
  answers: Record<string, number[]>; // map questionId -> selected indices
  isFinished: boolean;
  questions: Question[];
  loading: boolean;
}

export interface LessonContent {
  title: string;
  content: string; // Markdown supported
  keyPoints: string[];
}

export interface QuizResult {
  date: string;
  theme: string;
  score: number;
  total: number;
}

export interface UserStats {
  totalQuizzes: number;
  averageScore: number;
  questionsAnswered: number;
  themeStats: Record<string, { correct: number; total: number }>;
  history: QuizResult[];
}
