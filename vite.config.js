import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react-swc' // Sende bu satır zaten vardır, silme.
import tailwindcss from '@tailwindcss/vite' // <-- Bunu ekle

export default defineConfig({
  plugins: [
    react(),      // <-- Sende zaten var
    tailwindcss(), // <-- Bunu ekle
  ],
})