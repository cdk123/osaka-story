import { defineConfig, fontProviders } from 'astro/config';

// https://astro.build/config
export default defineConfig({
  output: 'static',
  site: 'https://osaka-story.sonagicreative.workers.dev',
  trailingSlash: 'always',
  prefetch: {
    prefetchAll: true,
    defaultStrategy: 'tap'
  },
  build: {
    inlineStylesheets: 'always'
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
      display: 'swap'
    }
  ]
});
