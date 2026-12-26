import type { NoteAction } from './notes-data';
import { projectById, projectPath } from './projects-data';

const APP_HREFS: Record<string, string> = {
  notes: '/notes',
  about: '/about',
  profile: '/about',
  projects: '/portfolio',
  gallery: '/portfolio',
  experience: '/about',
  skills: '/skills',
  education: '/education',
  contact: '/contact',
  resume: '/resume.pdf',
  settings: '/',
};

/** Where a note action goes on the standalone site. */
export function noteHref(action: NoteAction): string {
  if (action.kind === 'note') return `/notes/${action.id}`;
  if (action.kind === 'project') {
    const project = projectById(action.id);
    return project ? projectPath(project) : '/portfolio';
  }
  return APP_HREFS[action.id] ?? '/';
}
