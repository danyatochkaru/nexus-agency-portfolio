import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    // Слушать все интерфейсы, иначе сервер может занять только IPv6-лупбэк
    // ([::1]) и отклонять подключения по 127.0.0.1
    host: true,
  },
})
