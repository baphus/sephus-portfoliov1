// Run after npm run build: node scripts/check-case-study-navigation.cjs
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const ts = require('typescript');

const source = fs.readFileSync('src/lib/projects-data.ts', 'utf8');
const compiled = ts.transpileModule(source, {
  compilerOptions: { module: ts.ModuleKind.CommonJS, esModuleInterop: true },
}).outputText;
const data = { exports: {} };
new Function('require', 'exports', 'module', compiled)(
  () => require('../src/app/lib/placeholder-images.json'), data.exports, data,
);
const { projects, projectPath, projectSlug } = data.exports;
const studies = projects.filter(project => project.detail);
assert(studies.length > 1);
for (const [index, project] of studies.entries()) {
  const html = fs.readFileSync(path.join('.next/server/app/portfolio', `${projectSlug(project)}.html`), 'utf8');
  const nav = html.match(/<nav aria-label="Case studies"[\s\S]*?<\/nav>/)?.[0];
  assert(nav, `${project.id}: navigation missing`);
  const links = [...nav.matchAll(/<a\b([^>]+)>/g)].map(match => match[1]);
  for (const [rel, destination] of [['prev', studies[index - 1]], ['next', studies[index + 1]]]) {
    const link = links.find(attributes => attributes.includes(`rel="${rel}"`));
    assert.equal(Boolean(link), Boolean(destination), `${project.id}: ${rel} boundary`);
    if (destination) assert(link.includes(`href="${projectPath(destination)}"`), `${project.id}: ${rel} target`);
  }
  assert(links.some(attributes => attributes.includes('href="/portfolio"')));
}
console.log(`PASS: all ${studies.length} case studies follow detail-only order, stop at ends, and link to portfolio`);
