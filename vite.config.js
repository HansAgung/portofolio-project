import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import fs from 'node:fs';
import path from 'node:path';

const ALLOWED_FILES = new Set([
  'projectData.js',
  'certificates.js',
  'reviewsData.js',
  'achievementsData.js',
  'aiKnowledge.js',
  'cardData.js',
  'forumData.js',
]);

function localDataSaverPlugin() {
  return {
    name: 'local-data-saver',
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        if (req.method === 'POST' && req.url?.endsWith('/__save-data')) {
          let body = '';
          req.on('data', (chunk) => {
            body += chunk;
          });
          req.on('end', () => {
            try {
              const { fileName, exportName, data } = JSON.parse(body);
              if (!ALLOWED_FILES.has(fileName)) {
                res.statusCode = 400;
                res.end(JSON.stringify({ error: 'Invalid file name' }));
                return;
              }
              const targetPath = path.resolve(process.cwd(), 'src', 'data', fileName);
              const content = `export const ${exportName} = ${JSON.stringify(data, null, 2)};\n`;
              fs.writeFileSync(targetPath, content, 'utf-8');
              res.setHeader('Content-Type', 'application/json');
              res.end(JSON.stringify({ ok: true }));
            } catch (err) {
              res.statusCode = 500;
              res.end(JSON.stringify({ error: err.message }));
            }
          });
          return;
        }
        next();
      });
    },
  };
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), localDataSaverPlugin()],
  base: '/portofolio-project/',
});
