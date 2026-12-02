import { defineConfig, loadEnv } from 'vite';
import { checkSupabaseConfig } from './scripts/check-supabase-config.mjs';
import react from '@vitejs/plugin-react';
import { fileURLToPath, URL } from 'node:url';

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => {
  // Refuse une configuration distante incomplète ou une clé serveur exposée
  // AVANT de générer le bundle. Charge les mêmes fichiers .env que Vite.
  const config = checkSupabaseConfig(loadEnv(mode, process.cwd(), ''));
  if (config.errors.length) throw new Error(config.errors.join('\n'));
  return {
    plugins: [react()],
    resolve: {
      alias: {
        '@': fileURLToPath(new URL('./src', import.meta.url)),
      },
    },
    optimizeDeps: {
      exclude: ['lucide-react'],
    },
    server: {
      // Autorise les hosts de preview de l'environnement de développement.
      allowedHosts: true,
    },
  };
});
