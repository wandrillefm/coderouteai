import { createClient } from '@supabase/supabase-js';

// Configuration Supabase avec vos clés de projet
const SUPABASE_URL: string = 'https://oxzmgnormcofcvasluha.supabase.co';
const SUPABASE_ANON_KEY: string = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im94em1nbm9ybWNvZmN2YXNsdWhhIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzEzOTg1MjIsImV4cCI6MjA4Njk3NDUyMn0.yDovvFpUdHu-n_NvbBW5-uMmf5JvUNrdfZMHZqNMmaA';

export const isSupabaseConfigured = () => {
  // Vérifie simplement que l'URL n'est pas celle par défaut
  return SUPABASE_URL !== 'https://votre-projet.supabase.co';
};

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);