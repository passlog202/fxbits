// Generates registry.json (shadcn GitHub registry) from effects/*/meta.json
import { readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const root = new URL('..', import.meta.url).pathname;
const effectsDir = join(root, 'effects');
const items = readdirSync(effectsDir).sort().map((slug) => {
  const m = JSON.parse(readFileSync(join(effectsDir, slug, 'meta.json'), 'utf8'));
  return {
    name: slug,
    type: 'registry:component',
    title: `${m.nameZh} ${m.nameEn}`,
    description: `${m.descriptionEn} ${m.descriptionZh}`,
    categories: [m.category, m.style],
    files: [{ path: `effects/${slug}/react.tsx`, type: 'registry:component' }],
  };
});
const registry = {
  $schema: 'https://ui.shadcn.com/schema/registry.json',
  name: 'fxbits',
  homepage: 'https://github.com/passlog202/fxbits',
  items,
};
writeFileSync(join(root, 'registry.json'), JSON.stringify(registry, null, 2) + '\n');
console.log(`Wrote registry.json with ${items.length} items`);
