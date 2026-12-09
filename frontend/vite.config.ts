import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import { fileURLToPath } from 'url';
import { defineConfig, loadEnv, type Connect } from 'vite';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const frontendRoot = path.resolve(__dirname, 'src');
const normalizePagePath: Connect.NextHandleFunction = (request, _response, next) => {
  request.url = request.url?.replace(/^\/(admin|gallery|events|mandatory-public-disclosure)(?=\?|$)/, '/$1/');
  next();
};

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, __dirname, 'PSS_');
  const backendOrigin = env.PSS_BACKEND_ORIGIN || 'http://127.0.0.1:3001';
  const proxy = Object.fromEntries(['/api', '/school-media'].map((route) => [route, backendOrigin]));
  return {
    root: frontendRoot,
    envDir: __dirname,
    publicDir: path.resolve(__dirname, 'public'),
    plugins: [
      react(),
      tailwindcss(),
      {
        name: 'frontend-page-paths',
        configureServer(server) { server.middlewares.use(normalizePagePath); },
        configurePreviewServer(server) { server.middlewares.use(normalizePagePath); },
      },
    ],
    build: {
      outDir: path.resolve(__dirname, '../dist'),
      emptyOutDir: true,
      rolldownOptions: {
        input: [
          path.resolve(frontendRoot, 'index.html'),
          path.resolve(frontendRoot, 'gallery/index.html'),
          path.resolve(frontendRoot, 'events/index.html'),
          path.resolve(frontendRoot, 'mandatory-public-disclosure/index.html'),
          path.resolve(frontendRoot, 'admin/index.html'),
        ],
      },
    },
    resolve: {
      alias: {
        '@': frontendRoot,
      },
    },
    preview: { proxy: {} },
    server: {
      proxy,
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
