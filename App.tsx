import React from 'react';
import { HashRouter as Router, Routes, Route } from 'react-router-dom';
import { Header } from './components/Header';
import { Home } from './pages/Home';
import { PracticeSetup } from './pages/PracticeSetup';
import { QuizPage } from './pages/QuizPage';
import { LearnPage } from './pages/LearnPage';
import { ProfilePage } from './pages/ProfilePage';
import { LoginPage } from './pages/LoginPage';

function App() {
  return (
    <Router>
      <div className="min-h-screen flex flex-col font-sans text-gray-900">
        <Header />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/practice" element={<PracticeSetup />} />
            <Route path="/quiz" element={<QuizPage />} />
            <Route path="/learn" element={<LearnPage />} />
            <Route path="/profile" element={<ProfilePage />} />
            <Route path="/login" element={<LoginPage />} />
          </Routes>
        </main>
        <footer className="bg-white border-t border-gray-200 mt-auto py-8">
          <div className="max-w-7xl mx-auto px-4 text-center text-sm text-gray-500">
            <p>
              © 2026 CodeRoute AI - <a href="https://instagram.com/wandrille.fm" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:text-blue-800 font-semibold transition-colors">wandrillefm</a>
            </p>
            <p className="mt-2 text-xs">Cette application est un outil d'entraînement et ne remplace pas une formation officielle.</p>
          </div>
        </footer>
      </div>
    </Router>
  );
}

export default App;