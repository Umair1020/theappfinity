import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { services } from './src/data/serviceData.js';

const caseStudies = JSON.parse(readFileSync(new URL('./src/data/caseStudies.json', import.meta.url), 'utf8'));

function staticRouteEntries() {
  const routes = [
    'about',
    'contact',
    'services',
    'privacy-policy',
    'terms-of-use',
    'case-studies',
    'portfolio',
    ...services.map((service) => `services/${service.slug}`),
    ...caseStudies.map((study) => `case-studies/${study.slug}`),
  ];
  return {
    name: 'appfinity-static-route-entries',
    apply: 'build',
    writeBundle({ dir }) {
      const document = readFileSync(resolve(dir, 'index.html'));
      for (const route of routes) {
        const directory = resolve(dir, route);
        mkdirSync(directory, { recursive: true });
        writeFileSync(resolve(directory, 'index.html'), document);
      }
    },
  };
}

export default defineConfig({
  plugins: [react(), staticRouteEntries()],
  build: {
    outDir: 'dist',
    assetsDir: 'assets'
  }
});
