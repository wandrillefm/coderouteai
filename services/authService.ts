import { supabase, isSupabaseConfigured } from '../lib/supabase';

export interface User {
  id: string;
  email: string;
  name?: string;
}

// Mock state management
const MOCK_USER_KEY = 'codeRoute_user';
const listeners: ((user: User | null) => void)[] = [];

const notifyListeners = (user: User | null) => {
  listeners.forEach(l => l(user));
};

export const AuthService = {
  isConfigured: isSupabaseConfigured,

  // Fonction pour forcer le mode démo (utile dans les environnements sandbox comme AI Studio)
  loginAsDemo: async () => {
    const demoUser: User = {
      id: 'demo-user-' + Date.now(),
      email: 'visiteur@demo.com',
      name: 'Visiteur Démo'
    };
    localStorage.setItem(MOCK_USER_KEY, JSON.stringify(demoUser));
    notifyListeners(demoUser);
    return demoUser;
  },

  // Envoi du code OTP ou Magic Link
  signInWithEmail: async (email: string) => {
    if (isSupabaseConfigured()) {
      const { error } = await supabase.auth.signInWithOtp({
        email,
        options: { 
          shouldCreateUser: true,
          // Force la redirection vers l'URL actuelle et non localhost
          emailRedirectTo: window.location.origin 
        }
      });
      if (error) throw error;
    } else {
      // MODE MOCK
      await new Promise(resolve => setTimeout(resolve, 800));
      // Simulation d'envoi d'email
      alert(`[MODE DÉMO - SUPABASE NON CONFIGURÉ]\n\nPour tester la connexion, utilisez le code : 123456`);
    }
  },

  // Vérification du code manuel (si l'utilisateur a reçu un code)
  verifyOtp: async (email: string, token: string) => {
    if (isSupabaseConfigured()) {
      const { data, error } = await supabase.auth.verifyOtp({
        email,
        token,
        type: 'email',
      });
      if (error) throw error;
      return data.user;
    } else {
      // MODE MOCK
      await new Promise(resolve => setTimeout(resolve, 800));
      if (token !== '123456') {
        throw new Error('Code incorrect (Code démo : 123456)');
      }
      const mockUser: User = {
        id: 'mock-user-id-' + Date.now(),
        email,
        name: email.split('@')[0]
      };
      localStorage.setItem(MOCK_USER_KEY, JSON.stringify(mockUser));
      notifyListeners(mockUser);
      return mockUser;
    }
  },

  logout: async () => {
    if (isSupabaseConfigured()) {
      const { error } = await supabase.auth.signOut();
      if (error) console.error('Erreur déconnexion:', error);
    } 
    // On nettoie toujours le local storage au cas où on était en mode démo
    localStorage.removeItem(MOCK_USER_KEY);
    notifyListeners(null);
    window.location.href = '/';
  },

  // Récupère l'utilisateur actuel
  getCurrentUser: async (): Promise<User | null> => {
    // D'abord vérifier si on a un utilisateur mock (prioritaire pour le mode démo)
    const stored = localStorage.getItem(MOCK_USER_KEY);
    if (stored) return JSON.parse(stored);

    if (isSupabaseConfigured()) {
      const { data: { session } } = await supabase.auth.getSession();
      if (!session?.user) return null;
      return {
        id: session.user.id,
        email: session.user.email!,
        name: session.user.email!.split('@')[0]
      };
    }
    return null;
  },

  // Abonnement aux changements d'état
  onAuthStateChange: (callback: (user: User | null) => void) => {
    // On écoute les changements mock
    listeners.push(callback);

    let supabaseUnsubscribe: (() => void) | null = null;

    if (isSupabaseConfigured()) {
      const { data: { subscription } } = supabase.auth.onAuthStateChange((event, session) => {
        // Si on a une session Supabase, on l'utilise
        if (session?.user) {
           const user = {
            id: session.user.id,
            email: session.user.email!,
            name: session.user.email!.split('@')[0]
          };
          callback(user);
        } else {
          // Sinon, on vérifie s'il y a un user démo en local
          const stored = localStorage.getItem(MOCK_USER_KEY);
          callback(stored ? JSON.parse(stored) : null);
        }
      });
      supabaseUnsubscribe = () => subscription.unsubscribe();
    } else {
       // Appel immédiat initial
       AuthService.getCurrentUser().then(user => callback(user));
    }

    return () => {
      const index = listeners.indexOf(callback);
      if (index > -1) listeners.splice(index, 1);
      if (supabaseUnsubscribe) supabaseUnsubscribe();
    };
  },

  // Clé de stockage des stats
  getStatsKey: async (): Promise<string> => {
    const user = await AuthService.getCurrentUser();
    return user ? `codeRoute_stats_${user.id}` : 'codeRoute_stats_guest';
  }
};