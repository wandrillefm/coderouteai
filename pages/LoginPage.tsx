import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { AuthService } from '../services/authService';
import { isSupabaseConfigured } from '../lib/supabase';
import { Mail, Lock, ArrowRight, CheckCircle2, Loader2, AlertTriangle, Globe, Zap, LogIn } from 'lucide-react';

export const LoginPage: React.FC = () => {
  const navigate = useNavigate();
  const [step, setStep] = useState<'EMAIL' | 'CODE'>('EMAIL');
  const [email, setEmail] = useState('');
  const [code, setCode] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [currentUrl, setCurrentUrl] = useState('');

  const isSupabaseActive = isSupabaseConfigured();

  useEffect(() => {
    setCurrentUrl(window.location.origin);
    const unsubscribe = AuthService.onAuthStateChange((user) => {
      if (user) {
        navigate('/profile');
      }
    });
    return () => unsubscribe();
  }, [navigate]);

  const handleSendCode = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.includes('@')) {
      setError("Veuillez entrer une adresse email valide.");
      return;
    }
    
    setLoading(true);
    setError('');
    
    try {
      await AuthService.signInWithEmail(email);
      setStep('CODE');
    } catch (err: any) {
      console.error(err);
      setError(err.message || "Erreur lors de l'envoi.");
    } finally {
      setLoading(false);
    }
  };

  const handleVerifyCode = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      await AuthService.verifyOtp(email, code);
    } catch (err: any) {
      console.error(err);
      setError("Code incorrect ou expiré.");
    } finally {
      setLoading(false);
    }
  };

  const handleDemoLogin = async () => {
    setLoading(true);
    await AuthService.loginAsDemo();
    // La redirection sera gérée par le useEffect
  };

  return (
    <div className="min-h-[80vh] flex flex-col items-center justify-center bg-gray-50 px-4 py-8">
      <div className="bg-white p-8 rounded-2xl shadow-xl max-w-md w-full animate-fade-in border border-gray-100">
        <div className="text-center mb-6">
          <div className="w-16 h-16 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
            {step === 'EMAIL' ? <Mail className="w-8 h-8" /> : <Lock className="w-8 h-8" />}
          </div>
          <h1 className="text-2xl font-bold text-gray-900">
            {step === 'EMAIL' ? 'Connexion' : 'Vérification'}
          </h1>
          <p className="text-gray-500 mt-2 text-sm">
            Connectez-vous pour sauvegarder votre progression et vos statistiques d'examen.
          </p>
        </div>

        {error && (
          <div className="mb-6 p-3 bg-red-50 text-red-600 text-sm rounded-lg flex items-center gap-2 border border-red-100">
            <AlertTriangle className="w-4 h-4 flex-shrink-0" />
            {error}
          </div>
        )}

        {/* Formulaire Principal */}
        {step === 'EMAIL' ? (
          <form onSubmit={handleSendCode} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Adresse Email</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="exemple@email.com"
                className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
                required
              />
            </div>
            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 bg-blue-600 text-white font-bold rounded-lg hover:bg-blue-700 transition-all flex items-center justify-center gap-2 disabled:opacity-70 shadow-md shadow-blue-200"
            >
              {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : <>Recevoir mon code <ArrowRight className="w-5 h-5" /></>}
            </button>
          </form>
        ) : (
          <form onSubmit={handleVerifyCode} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Code de confirmation</label>
              <input
                type="text"
                value={code}
                onChange={(e) => setCode(e.target.value)}
                placeholder="******"
                className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all text-center text-2xl tracking-widest font-mono"
                required
              />
            </div>
            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 bg-green-600 text-white font-bold rounded-lg hover:bg-green-700 transition-all flex items-center justify-center gap-2 disabled:opacity-70 shadow-md shadow-green-200"
            >
              {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : <>Valider <CheckCircle2 className="w-5 h-5" /></>}
            </button>
            <button
              type="button"
              onClick={() => { setStep('EMAIL'); setError(''); }}
              className="w-full py-2 text-gray-500 text-sm hover:text-gray-700"
            >
              Changer d'email
            </button>
          </form>
        )}

        {/* Séparateur */}
        <div className="relative my-8">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-gray-200"></div>
          </div>
          <div className="relative flex justify-center text-sm">
            <span className="px-2 bg-white text-gray-500">Ou</span>
          </div>
        </div>

        {/* Bouton Mode Démo */}
        <button
          onClick={handleDemoLogin}
          className="w-full py-3 bg-indigo-50 text-indigo-700 font-bold rounded-lg hover:bg-indigo-100 border border-indigo-200 transition-all flex items-center justify-center gap-2 mb-4 group"
        >
          <Zap className="w-5 h-5 text-indigo-500 group-hover:scale-110 transition-transform" />
          Mode Démo (Pas d'email requis)
        </button>

        {/* Aide technique URL */}
        <div className="mt-6 pt-4 border-t border-gray-100">
           <div className="flex items-start gap-2 text-[10px] text-gray-400">
             <Globe className="w-3 h-3 mt-0.5 flex-shrink-0" />
             <div className="break-all">
               <span>URL de l'application (pour config Supabase) :</span>
               <code className="block bg-gray-50 p-1 mt-1 rounded border border-gray-100 font-mono select-all">
                 {currentUrl}
               </code>
             </div>
           </div>
        </div>

      </div>
    </div>
  );
};