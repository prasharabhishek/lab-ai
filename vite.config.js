import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  base: '/labai',
  server: {
    host: '0.0.0.0',  // Allows access from your network
    port: 5173        // You can set your desired port here
  }
})
