import { defineConfig } from 'astro/config';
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
    build: {
      // 모든 번들 스크립트·에셋을 외부 파일로 추출해 엄격한 script-src 'self' CSP 100% 보장
      assetsInlineLimit: 0,
    },
  },
});
