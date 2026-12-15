import { defineConfig } from 'vite';

export default defineConfig({
  base: './',
  server: {
    host: '0.0.0.0',
    // 3001 — основной порт приложения: на нём открывается весь сайт,
    // а запросы /api уходят на отдельный сервер обратной связи (3002).
    port: 3001,
    strictPort: true,
    allowedHosts: true,
    // Запросы /api проксируем в собственный сервер обратной связи,
    // чтобы в браузере не было CORS и разных портов.
    proxy: {
      '/api': {
        target: 'http://127.0.0.1:3002',
        changeOrigin: true,
        // Передаём реальный IP браузера, иначе сервер видит все запросы
        // как 127.0.0.1 и может ошибочно сработать антиспам.
        xfwd: true,
      },
    },
  },
  preview: {
    host: '0.0.0.0',
    port: 3001,
    strictPort: true,
    allowedHosts: true,
  },
});
