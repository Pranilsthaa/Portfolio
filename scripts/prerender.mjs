import { readFile, writeFile } from 'node:fs/promises';
import { createServer } from 'vite';

// Reuse the page components so search engines receive the same content as visitors.
const server = await createServer({ server: { middlewareMode: true, hmr: false, ws: false }, appType: 'custom' });
try {
  const { render } = await server.ssrLoadModule('/src/entry-server.jsx');
  const placeholder = '<div id="root"></div>';
  for (const route of ['/', '/react-native/']) {
    const file = `dist${route}index.html`;
    const template = await readFile(file, 'utf8');
    if (!template.includes(placeholder)) throw new Error(`Missing root element in ${file}`);
    await writeFile(file, template.replace(placeholder, () => `<div id="root">${render(route)}</div>`));
    console.log('Prerendered', file);
  }
} finally {
  await server.close();
}
