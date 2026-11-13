import { readFile, writeFile } from 'node:fs/promises';
import { createServer } from 'vite';

// Reuse the page components so search engines receive the same content as visitors.
const server = await createServer({ server: { middlewareMode: true, hmr: false, ws: false }, appType: 'custom' });
try {
  const { render } = await server.ssrLoadModule('/src/entry-server.jsx');
  const template = await readFile('dist/index.html', 'utf8');
  const placeholder = '<div id="root"></div>';
  if (!template.includes(placeholder)) throw new Error('Missing root element in the production HTML.');
  await writeFile('dist/index.html', template.replace(placeholder, () => `<div id="root">${render()}</div>`));
  console.log('Prerendered portfolio content into dist/index.html');
} finally {
  await server.close();
}
