import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import mkcert from 'vite-plugin-mkcert';
import uhuu from 'vite-plugin-uhuu';
import path from 'path';

export default ({ mode }) => {
  // Load environment variables
  process.env = { ...process.env, ...loadEnv(mode, process.cwd()) };
  const event = process.env.npm_lifecycle_event;

  const config = {
    base: '',
    resolve: {
      alias: { '@': path.resolve(__dirname, './src') },
    },
    plugins: [
      react(),
      // `vite build` writes dist/uhuu.zip; the dev server is left alone.
      uhuu(),
      // HTTPS dev server, since the Uhuu Editor only connects to https:// URLs.
      // Applies to `vite` only, never to `vite build`.
      mkcert({ savePath: process.env.LERNA_PACKAGE_NAME ? './../../.cert' : '.cert' }),
    ],
  };

  // Output to public folder when building all with lerna
  if (event === 'build:all') config.build = { outDir: `./../../public/${process.env.npm_package_name}`, emptyOutDir: true };

  return defineConfig(config);
};
