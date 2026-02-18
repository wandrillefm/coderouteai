import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Car, GraduationCap, AlertCircle, UserCircle, LogIn } from 'lucide-react';
import { AuthService, User } from '../services/authService';

export const Header: React.FC = () => {
  const location = useLocation();
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    // Vérification initiale
    AuthService.getCurrentUser().then(setUser);

    // Écoute des changements via l'abstraction AuthService
    const unsubscribe = AuthService.onAuthStateChange((updatedUser) => {
      setUser(updatedUser);
    });

    return () => unsubscribe();
  }, []);

  const getLinkClass = (path: string) => {
    const base = "flex items-center space-x-2 px-3 py-2 rounded-md text-sm font-medium transition-colors";
    const active = "bg-blue-100 text-blue-700";
    const inactive = "text-gray-600 hover:bg-gray-100 hover:text-gray-900";
    return location.pathname === path ? `${base} ${active}` : `${base} ${inactive}`;
  };

  return (
    <header className="bg-white shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex">
            <Link to="/" className="flex-shrink-0 flex items-center">
              <Car className="h-8 w-8 text-blue-600" />
              <span className="ml-2 text-xl font-bold text-gray-900">CodeRoute AI</span>
            </Link>
            <div className="hidden sm:ml-6 sm:flex sm:space-x-8 items-center">
              <Link to="/" className={getLinkClass('/')}>
                Accueil
              </Link>
              <Link to="/practice" className={getLinkClass('/practice')}>
                <AlertCircle className="w-4 h-4" />
                <span>Entraînement</span>
              </Link>
              <Link to="/learn" className={getLinkClass('/learn')}>
                <GraduationCap className="w-4 h-4" />
                <span>Cours</span>
              </Link>
            </div>
          </div>
          
          <div className="hidden sm:flex items-center">
            {user ? (
              <Link to="/profile" className={getLinkClass('/profile')}>
                <UserCircle className="w-4 h-4" />
                <span>Mon Profil</span>
              </Link>
            ) : (
              <Link to="/login" className="flex items-center space-x-2 px-4 py-2 rounded-lg bg-blue-600 text-white text-sm font-medium hover:bg-blue-700 transition-colors shadow-md">
                <LogIn className="w-4 h-4" />
                <span>Connexion</span>
              </Link>
            )}
          </div>

          <div className="flex items-center sm:hidden">
             {user ? (
               <Link to="/profile" className="p-2 text-gray-600">
                  <UserCircle className="w-6 h-6" />
               </Link>
             ) : (
               <Link to="/login" className="p-2 text-blue-600">
                  <LogIn className="w-6 h-6" />
               </Link>
             )}
          </div>
        </div>
      </div>
    </header>
  );
};