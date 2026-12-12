import { defineConfig } from 'vite';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  // 상대 경로로 빌드해 GitHub Pages 하위 경로에서도 동작하도록 설정
  base: './',
  plugins: [tailwindcss()],
});
