// Run: node --import tsx --test src/lib/skills-data.test.ts
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { notes } from './notes-data';
import { projectById, projects } from './projects-data';
import { projectsUsingSkill, skills, type Skill } from './skills-data';

const byTitle = (title: string) => {
  const skill = skills.find((item) => item.title === title);
  assert.ok(skill, `missing skill: ${title}`);
  return skill;
};

test('projectsUsingSkill matches the listed stack case-insensitively', () => {
  const react = projectsUsingSkill(byTitle('React'));
  assert.ok(react.length > 0);
  assert.ok(react.every((project) => project.tech.some((tech) => tech.toLowerCase() === 'react')));
  assert.deepEqual(
    projectsUsingSkill({ ...byTitle('React'), title: '  react ' }).map((project) => project.id),
    react.map((project) => project.id),
  );
});

test('projectsUsingSkill includes explicit project links without duplicates', () => {
  const system = projectsUsingSkill(byTitle('System Analysis & Design'));
  assert.ok(system.some((project) => project.id === 'owbap'));
  assert.ok(system.some((project) => project.id === 'ethn-courts'));
  assert.equal(new Set(system.map((project) => project.id)).size, system.length);

  const empty: Skill = { title: '', category: 'practice', description: '', icon: 'workflow' };
  assert.equal(projectsUsingSkill(empty).length, 0);
});

test('every skill has an icon, description and unique title', () => {
  const titles = new Set<string>();
  for (const skill of skills) {
    assert.ok(!titles.has(skill.title), `duplicate skill: ${skill.title}`);
    titles.add(skill.title);
    assert.ok(skill.slug || skill.icon, `${skill.title} needs a brand slug or glyph icon`);
    assert.ok(skill.description.trim().length > 0, `${skill.title} needs a description`);
    for (const line of skill.details ?? []) assert.ok(line.trim().length > 0, `${skill.title} has an empty detail`);
  }
});

test('skill references resolve to real projects and notes', () => {
  for (const skill of skills) {
    for (const id of skill.projectIds ?? []) {
      assert.ok(projectById(id), `${skill.title} references missing project ${id}`);
    }
    for (const slug of skill.noteSlugs ?? []) {
      assert.ok(notes.some((note) => note.slug === slug), `${skill.title} references missing note ${slug}`);
    }
  }
});

test('every project is referenced by at least one skill', () => {
  const referenced = new Set(skills.flatMap((skill) => projectsUsingSkill(skill).map((project) => project.id)));
  for (const project of projects) {
    assert.ok(referenced.has(project.id), `${project.id} is not referenced by any skill`);
  }
});
