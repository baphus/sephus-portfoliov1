// Run: node --import tsx --test src/lib/projects-data.test.ts
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { previewProject, projectHighlights, projectShortName, projects, sortProjects } from './projects-data';

test('projectShortName drops em-dash subtitles', () => {
  assert.equal(projectShortName(projects.find((project) => project.id === 'ethn-courts')!), 'ETHN Courts');
  assert.equal(projectShortName(projects.find((project) => project.id === 'letreview')!), 'LETReview');
  assert.equal(projectShortName(projects.find((project) => project.id === 'worksphase')!), 'WorksPhase');
});

test('every project has verified preview highlights', () => {
  for (const project of projects) {
    assert.ok(project.highlights && project.highlights.length >= 2, `${project.id} needs at least two highlights`);
    assert.deepEqual(projectHighlights(project), project.highlights);
  }
});

test('projectHighlights falls back to existing detail facts', () => {
  const project = { ...projects[0], highlights: undefined };
  assert.deepEqual(projectHighlights(project), project.detail!.facts!.slice(0, 3).map((fact) => `${fact.label}: ${fact.value}`));
  assert.deepEqual(projectHighlights({ ...project, detail: undefined }), []);
});

test('sortProjects sorts a copy by title, kind and stack', () => {
  const titleAsc = sortProjects(projects, 'project', 'asc');
  assert.notEqual(titleAsc, projects, 'does not mutate the source array');
  assert.deepEqual(titleAsc.map(projectShortName), [...titleAsc.map(projectShortName)].sort((a, b) => a.localeCompare(b, 'en', { sensitivity: 'base', numeric: true })));

  const titleDesc = sortProjects(projects, 'project', 'desc');
  assert.deepEqual(titleDesc.map((project) => project.id), [...titleAsc].reverse().map((project) => project.id));

  const kindAsc = sortProjects(projects, 'kind', 'asc');
  const kinds = kindAsc.map((project) => project.categoryLabel);
  assert.deepEqual(kinds, [...kinds].sort((a, b) => a.localeCompare(b, 'en', { sensitivity: 'base' })));

  const stackAsc = sortProjects(projects, 'builtWith', 'asc');
  const stacks = stackAsc.map((project) => project.tech.join(', '));
  assert.deepEqual(stacks, [...stacks].sort((a, b) => a.localeCompare(b, 'en', { sensitivity: 'base', numeric: true })));
});

test('previewProject keeps the selection when visible and falls back to the first row', () => {
  const visible = projects.slice(0, 3);
  assert.equal(previewProject(visible, visible[1].id)?.id, visible[1].id);
  assert.equal(previewProject(visible, 'not-in-list')?.id, visible[0].id);
  assert.equal(previewProject(visible, null)?.id, visible[0].id);
  assert.equal(previewProject([], visible[0].id), undefined);
});
