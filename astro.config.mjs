import { defineConfig, fontProviders } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  output: 'static',
  site: 'https://osaka-story.sonagicreative.workers.dev',
  trailingSlash: 'always',
  devToolbar: { enabled: false },
  prefetch: {
    prefetchAll: true,
    defaultStrategy: 'tap',
  },
  build: {
    inlineStylesheets: 'never',
  },
  vite: {
    plugins: [tailwindcss()],
  },
  // 한국어 제목 명조 1종만 빌드 시 내려받아 자체 도메인에서 제공 (한글 분할 파일은 unicode-range로 필요한 것만 로드)
  fonts: [
    {
      provider: fontProviders.google(),
      name: 'Noto Serif KR',
      cssVariable: '--font-noto-serif-kr',
      weights: [600],
      styles: ['normal'],
      subsets: ['latin'],
      fallbacks: ['AppleMyungjo', 'Batang', 'serif'],
      display: 'swap',
    },
  ],
});
