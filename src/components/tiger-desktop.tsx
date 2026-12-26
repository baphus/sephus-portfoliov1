"use client";

import Image from 'next/image';
import { useCallback, useEffect, useId, useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import { AnimatePresence, motion, useDragControls, useMotionValue } from 'framer-motion';
import { BookOpen, Briefcase, LayoutGrid, List, Minus, Moon, Plus, Search, Star, Sun, User, Volume1, Volume2, VolumeX, X, Zap } from 'lucide-react';
import { useTheme } from 'next-themes';
import { useSitePreferences } from '@/components/site-preferences';
import { currentRoles } from '@/components/about';
import { ProjectDetailContent } from '@/components/project-detail-dialog';
import {
  previewProject, projectById, projectFilters, projectHighlights, projectShortName, projects, shotCount, sortProjects,
  type Project, type ProjectSortKey, type SortDirection,
} from '@/lib/projects-data';
import {
  allWallpapers, EducationApp, ExperienceApp, GalleryApp, ICON, MailApp, NotesApp, ProfileApp, ResumeApp, SafariApp, SelectTable, SettingsApp,
  SkillsApp, Spotlight, StatusSlot, Sticky, stickyNotes, ToolbarSlot, type Prefs, type SpotlightTarget,
} from '@/components/tiger-apps';
import { defaultWidget, DesktopWidgets, readWidgets, saveWidgets, WIDGETS, type PlacedWidget } from '@/components/tiger-widgets';
import { notes } from '@/lib/notes-data';

const DESKTOP_QUERY = '(min-width: 1024px) and (pointer: fine)';
const apps = [
  { id: 'notes', title: 'Notes', icon: ICON.notes, width: 860, dock: true },
  { id: 'safari', title: 'Safari', icon: ICON.safari, width: 860, dock: true },
  { id: 'about', title: 'About Josephus', icon: ICON.about, width: 340, dock: true },
  { id: 'projects', title: 'Projects', icon: ICON.projects, width: 820, dock: true },
  { id: 'gallery', title: 'Gallery', icon: ICON.gallery, width: 860, dock: true },
  { id: 'experience', title: 'Experience', icon: ICON.experience, width: 820, dock: true },
  { id: 'skills', title: 'Skills', icon: ICON.skills, width: 860, dock: true },
  { id: 'education', title: 'Education', icon: ICON.education, width: 820, dock: true },
  { id: 'contact', title: 'Contact', icon: ICON.contact, width: 640, dock: true },
  { id: 'resume', title: 'Résumé', icon: ICON.resume, width: 560, dock: true },
  { id: 'profile', title: 'Profile', icon: ICON.about, width: 760, dock: false },
  { id: 'settings', title: 'Settings', icon: ICON.settings, width: 660, dock: true },
] as const;
type AppId = (typeof apps)[number]['id'];
type WinId = AppId | `project:${string}`;
type Pos = { left: number; top: number; width?: number; height?: number; prev?: Pos };
type MenuId = 'josephus' | 'file' | 'view' | 'go' | 'window' | 'help';
type ExtraId = 'volume';
type MenuEntry = { label: string; shortcut?: string; checked?: boolean; disabled?: boolean; action?: () => void; href?: string } | 'separator';
type Finder = { filter: string; query: string; view: 'icon' | 'list'; selected: string | null; sort: { key: ProjectSortKey; direction: SortDirection } };
const desktopIcons: AppId[] = ['notes', 'about', 'projects', 'resume', 'contact'];
const OLD_WALLPAPERS: Record<string, string> = { 'aqua-blue': '/aqua/wallpapers/aqua-blue.jpg', 'flow-blue': '/aqua/wallpapers/flow-blue.jpg', 'purple-fabric': '/aqua/wallpapers/purple-fabric.jpg' };
const DEFAULT_PREFS = { wallpaper: '/aqua/wallpapers/aqua-blue.jpg', appearance: 'blue' as Prefs['appearance'], dockSize: 52, doubleClickMinimize: true, stickies: true };
type StoredPrefs = typeof DEFAULT_PREFS;

function info(id: WinId): { title: string; icon?: string; width: number; project?: Project } {
  if (id.startsWith('project:')) {
    const project = projectById(id.slice(8))!;
    return { title: project.title, icon: project.image, width: 880, project };
  }
  const app = apps.find((item) => item.id === id)!;
  return { title: id === 'profile' ? 'Profile — Josephus Kim Sarsonas' : app.title, icon: app.icon, width: app.width };
}
function place(id: WinId, cascade: number): Pos {
  const width = Math.min(info(id).width, innerWidth - 48);
  if (id === 'about') return { left: Math.round((innerWidth - width) / 2) - 120, top: 70 };
  const step = (cascade % 6) * 26;
  return { left: Math.max(24, Math.round((innerWidth - width) / 2) - 40 + step), top: 42 + step };
}
type QuickLookItem = { title: string; kind: string; description: string; image: string; portrait?: boolean; wide?: boolean; details?: string[] };
function quickLookFor(id: AppId): QuickLookItem {
  const meta = info(id);
  if (id === 'notes') {
    const pinned = notes.filter((note) => note.pinned);
    return {
      title: 'Notes', kind: 'Application — mini-blog', image: ICON.notes,
      description: `${notes.length} notes: pinned pages and dated writing on work, films, music and life in Cebu.`,
      details: pinned.map((note) => `${note.emoji} ${note.title}`),
    };
  }
  if (id === 'about') {
    const roles = currentRoles.map((role) => `${role.role} at ${role.organization.split(' — ')[0]}`).join(' · ');
    return { title: 'About Josephus', kind: 'Application', image: '/about/600x750.png', portrait: true, description: `Full-Stack Software Engineer based in Cebu, Philippines. Currently ${roles}.` };
  }
  if (id === 'projects') {
    return {
      title: 'Projects', kind: 'Application — Finder', image: ICON.projects,
      description: `${projects.length} case studies across client work, personal projects, hackathons and coursework.`,
      details: projects.filter((project) => project.featured).map((project) => project.title.split(' — ')[0]),
    };
  }
  if (id === 'resume') return { title: 'Résumé', kind: 'PDF document', image: '/resume-preview.png', wide: true, description: 'One-page résumé PDF. Open it to view the full document or download a copy.' };
  if (id === 'contact') return { title: 'Contact', kind: 'Application — Mail', image: ICON.contact, description: 'Send a message from the desktop Mail app, or email sarsonasjosephuskim@gmail.com directly.' };
  return { title: meta.title, kind: 'Application', image: meta.icon ?? ICON.notes, description: 'Open this app from the desktop.' };
}
function searchProjects(finder: Finder) {
  const term = finder.query.trim().toLowerCase();
  const match = projectFilters.find((item) => item.id === finder.filter)?.match ?? (() => true);
  return projects.filter(match).filter((p) => !term || [p.title, p.description, p.categoryLabel, ...p.tech].join(' ').toLowerCase().includes(term));
}
function readPrefs(): StoredPrefs {
  try {
    const stored = { ...DEFAULT_PREFS, ...JSON.parse(localStorage.getItem('sephus-desktop-prefs') ?? '{}') } as StoredPrefs;
    const legacy = localStorage.getItem('sephus-wallpaper');
    if (legacy && OLD_WALLPAPERS[legacy] && !localStorage.getItem('sephus-desktop-prefs')) stored.wallpaper = OLD_WALLPAPERS[legacy];
    // Stored values come from the visitor's own browser, but still only accept known options.
    if (!allWallpapers.some((w) => w.src === stored.wallpaper)) stored.wallpaper = DEFAULT_PREFS.wallpaper;
    if (stored.appearance !== 'graphite') stored.appearance = 'blue';
    stored.dockSize = Math.min(68, Math.max(40, Number(stored.dockSize) || DEFAULT_PREFS.dockSize));
    stored.doubleClickMinimize = stored.doubleClickMinimize !== false;
    stored.stickies = stored.stickies !== false;
    return stored;
  } catch { return DEFAULT_PREFS; }
}

export default function TigerDesktop() {
  const [mounted, setMounted] = useState(false);
  const [boot, setBoot] = useState<'boot' | null>('boot'); // startup screen, once per session
  const [now, setNow] = useState<Date | null>(null);
  const [wins, setWins] = useState<WinId[]>(['about']); // stacking order, topmost last
  const [minimized, setMinimized] = useState<WinId[]>([]);
  const [positions, setPositions] = useState<Record<string, Pos>>({});
  const [stored, setStored] = useState<StoredPrefs>(DEFAULT_PREFS);
  const [closedNotes, setClosedNotes] = useState<string[]>([]);
  const [menu, setMenu] = useState<MenuId | null>(null);
  const [spotlight, setSpotlight] = useState(false);
  const [widgets, setWidgets] = useState<PlacedWidget[]>([]);
  const [selectedIcon, setSelectedIcon] = useState<AppId | null>(null);
  const [expose, setExpose] = useState(false);
  const [quickLook, setQuickLook] = useState<AppId | null>(null);
  const [extra, setExtra] = useState<ExtraId | null>(null);
  const [volume, setVolume] = useState(60);
  const [muted, setMuted] = useState(false);
  const [finder, setFinder] = useState<Finder>({ filter: 'all', query: '', view: 'icon', selected: null, sort: { key: 'project', direction: 'asc' } });
  const [picks, setPicks] = useState<{ role?: string; skill?: string; edu?: string; note?: string }>({});
  const [contactDirty, setContactDirty] = useState(false);
  const [pendingDiscard, setPendingDiscard] = useState<'close' | 'reset' | null>(null);
  const restored = useRef(new Set<WinId>());
  const focusItem = useRef<'first' | 'last' | null>(null);
  const menubar = useRef<HTMLDivElement>(null);
  const { animationsEnabled, setAnimationsEnabled, dockMagnificationEnabled, setDockMagnificationEnabled } = useSitePreferences();
  const { resolvedTheme, setTheme } = useTheme(); // shared with the standalone pages' theme toggle
  const dark = mounted && resolvedTheme === 'dark';

  const shown = wins.filter((id) => !minimized.includes(id));
  const active = shown[shown.length - 1] ?? null;
  const prefs: Prefs = { ...stored, animationsEnabled, dockMagnificationEnabled, theme: dark ? 'dark' : 'light' };
  function setPref<K extends keyof Prefs>(key: K, value: Prefs[K]) {
    if (key === 'animationsEnabled') setAnimationsEnabled(value as boolean);
    else if (key === 'dockMagnificationEnabled') setDockMagnificationEnabled(value as boolean);
    else if (key === 'theme') setTheme(value as string);
    else setStored((all) => ({ ...all, [key]: value }));
  }

  useEffect(() => {
    setMounted(true);
    setNow(new Date());
    setStored(readPrefs());
    setWidgets(readWidgets());
    try { const closed = JSON.parse(localStorage.getItem('sephus-stickies-closed') ?? '[]'); if (Array.isArray(closed)) setClosedNotes(closed.filter((x) => typeof x === 'string')); } catch { /* ignore a corrupt value */ }
    const clock = window.setInterval(() => setNow(new Date()), 30_000);
    if (sessionStorage.getItem('sephus-booted')) setBoot(null);
    return () => window.clearInterval(clock);
  }, []);
  useEffect(() => {
    if (!boot) return;
    const timer = window.setTimeout(finishBoot, 1100);
    return () => window.clearTimeout(timer);
  }, [boot]);
  function finishBoot() { setBoot(null); sessionStorage.setItem('sephus-booted', 'true'); }
  useEffect(() => { if (mounted) localStorage.setItem('sephus-desktop-prefs', JSON.stringify(stored)); }, [mounted, stored]);
  useEffect(() => { if (mounted) localStorage.setItem('sephus-stickies-closed', JSON.stringify(closedNotes)); }, [mounted, closedNotes]);
  useEffect(() => { if (mounted) saveWidgets(widgets); }, [mounted, widgets]);

  const launch = useCallback((id: WinId) => {
    setMinimized((all) => { if (all.includes(id)) restored.current.add(id); return all.filter((item) => item !== id); });
    setWins((all) => (all[all.length - 1] === id ? all : [...all.filter((item) => item !== id), id]));
    setPositions((all) => (all[id] ? all : { ...all, [id]: place(id, Object.keys(all).length) }));
  }, []);
  const openApp = useCallback((id: string) => launch(id as AppId), [launch]);
  const openProject = useCallback((project: Project) => launch(`project:${project.id}`), [launch]);
  function forceClose(id: WinId) {
    setWins((all) => all.filter((item) => item !== id));
    setMinimized((all) => all.filter((item) => item !== id));
    restored.current.delete(id);
    if (id === 'contact') setContactDirty(false);
  }
  function close(id: WinId) {
    if (id === 'contact' && contactDirty) { launch('contact'); setPendingDiscard('close'); return; }
    forceClose(id);
  }
  function minimize(id: WinId) { setMinimized((all) => (all.includes(id) ? all : [...all, id])); }
  function zoom(id: WinId) {
    setPositions((all) => {
      const pos = all[id] ?? place(id, 0);
      if (pos.prev) return { ...all, [id]: pos.prev };
      return { ...all, [id]: { left: 16, top: 34, width: innerWidth - 32, height: innerHeight - 34 - stored.dockSize - 30, prev: pos } };
    });
  }
  function doReset() { setWins(['about']); setMinimized([]); setPositions({}); restored.current.clear(); setContactDirty(false); setExpose(false); setQuickLook(null); setExtra(null); }
  function resetLayout() {
    if (contactDirty && wins.includes('contact')) { launch('contact'); setPendingDiscard('reset'); return; }
    doReset();
  }
  function discard() {
    const action = pendingDiscard;
    setPendingDiscard(null);
    if (action === 'reset') doReset(); else forceClose('contact');
  }
  function pickSearch(target: SpotlightTarget) {
    if (target.kind === 'app') launch(target.id as AppId);
    else if (target.kind === 'project') { const project = projectById(target.id); if (project) openProject(project); }
    else if (target.kind === 'note') { setPicks((all) => ({ ...all, note: target.id })); launch('notes'); }
    else {
      const app = target.kind === 'skill' ? 'skills' : target.kind === 'role' ? 'experience' : 'education';
      setPicks((all) => ({ ...all, [target.kind]: target.id }));
      launch(app);
    }
  }
  function restoreStickies() { setClosedNotes([]); setPref('stickies', true); }
  function showProjects(view?: Finder['view']) { if (view) setFinder((f) => ({ ...f, view })); launch('projects'); }
  function openQuickLook(id: AppId) { setMenu(null); setSpotlight(false); setExpose(false); setExtra(null); setQuickLook(id); }
  function toggleExpose(next?: boolean) {
    setMenu(null); setSpotlight(false); setQuickLook(null); setExtra(null);
    setExpose((open) => next ?? !open);
  }

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (!matchMedia(DESKTOP_QUERY).matches) return;
      if (boot) { if (['Enter', 'Escape', ' '].includes(event.key)) { event.preventDefault(); finishBoot(); } return; }
      if (pendingDiscard) { if (event.key === 'Escape') setPendingDiscard(null); return; }
      const key = event.key.toLowerCase();
      const mod = event.metaKey || event.ctrlKey;
      const target = event.target as HTMLElement | null;
      const typing = Boolean(target?.closest?.('input, textarea, select, [contenteditable="true"]'));
      if (quickLook) {
        if (event.key === 'Escape' || event.key === ' ') { event.preventDefault(); setQuickLook(null); }
        return;
      }
      if (expose) {
        if (event.key === 'Escape' || event.key === 'F3' || event.key === 'F9') { event.preventDefault(); setExpose(false); }
        return;
      }
      if (mod && (key === ' ' || key === 'k')) {
        event.preventDefault(); setMenu(null); setExtra(null); setExpose(false); setQuickLook(null);
        setSpotlight((open) => !open); return;
      }
      if (event.key === 'F3' || event.key === 'F9') {
        if (shown.length > 0) { event.preventDefault(); toggleExpose(true); }
        return;
      }
      if (extra && event.key === 'Escape') { event.preventDefault(); setExtra(null); return; }
      if (event.key === ' ' && !typing && !spotlight && !menu) {
        const onIcon = target?.closest?.('.tiger-desktop-icon');
        if (selectedIcon && (onIcon || !active)) { event.preventDefault(); openQuickLook(selectedIcon); return; }
      }
      if (!active) return;
      if (mod && key === 'w') { event.preventDefault(); close(active); }
      else if (mod && key === 'm') { event.preventDefault(); minimize(active); }
      else if (event.key === 'Escape' && !menu && !spotlight) {
        // Escape inside a field or a nested modal belongs to that control.
        if (!target?.closest?.('input, textarea, select, [aria-modal="true"], .tiger-widget')) close(active);
      }
    };
    addEventListener('keydown', onKey);
    return () => removeEventListener('keydown', onKey);
  });

  const menus: { id: MenuId; label: string; items: MenuEntry[] }[] = [
    { id: 'josephus', label: 'Josephus', items: [
      { label: 'About Josephus', action: () => launch('about') },
      'separator',
      { label: 'Settings…', action: () => launch('settings') },
      { label: 'Reset Desktop Layout', action: resetLayout },
    ] },
    { id: 'file', label: 'File', items: [
      { label: 'Open Notes', action: () => launch('notes') },
      { label: 'Open Projects', action: () => launch('projects') },
      { label: 'New Message', action: () => launch('contact') },
      { label: 'Open Résumé', action: () => launch('resume') },
      { label: selectedIcon ? `Quick Look “${info(selectedIcon).title}”` : 'Quick Look', shortcut: 'Space', disabled: !selectedIcon, action: () => selectedIcon && openQuickLook(selectedIcon) },
      { label: 'Find in Portfolio…', shortcut: '⌘Space', action: () => { setExtra(null); setSpotlight(true); } },
      'separator',
      { label: 'Close Window', shortcut: '⌘W', disabled: !active, action: () => active && close(active) },
    ] },
    { id: 'view', label: 'View', items: [
      { label: 'Projects as Icons', checked: finder.view === 'icon', action: () => showProjects('icon') },
      { label: 'Projects as List', checked: finder.view === 'list', action: () => showProjects('list') },
      'separator',
      ...WIDGETS.map((w) => { const on = widgets.some((p) => p.id === w.id); return { label: `${w.label} Widget`, checked: on,
        action: () => setWidgets((all) => (on ? all.filter((p) => p.id !== w.id) : [...all, defaultWidget(w.id)])) }; }),
      'separator' as const,
      { label: 'Stickies', checked: stored.stickies, action: () => setPref('stickies', !stored.stickies) },
      { label: 'Restore Closed Stickies', disabled: closedNotes.length === 0, action: restoreStickies },
      { label: 'Dark Mode', checked: dark, action: () => setTheme(dark ? 'light' : 'dark') },
      { label: 'Animations', checked: animationsEnabled, action: () => setAnimationsEnabled(!animationsEnabled) },
      { label: 'Dock Magnification', checked: dockMagnificationEnabled, action: () => setDockMagnificationEnabled(!dockMagnificationEnabled) },
      'separator',
      { label: 'Change Wallpaper…', action: () => launch('settings') },
    ] },
    { id: 'go', label: 'Go', items: apps.filter((app) => app.id !== 'settings').map((app) => ({ label: app.title, action: () => launch(app.id) })) },
    { id: 'window', label: 'Window', items: [
      { label: 'Minimize', shortcut: '⌘M', disabled: !active, action: () => active && minimize(active) },
      { label: 'Zoom', disabled: !active, action: () => active && zoom(active) },
      { label: 'Exposé All Windows', shortcut: 'F3', disabled: shown.length === 0, action: () => toggleExpose(true) },
      { label: 'Restore Minimized Windows', disabled: minimized.length === 0, action: () => minimized.forEach(launch) },
      'separator',
      ...(wins.length
        ? wins.map((id) => ({ label: `${minimized.includes(id) ? '◆ ' : ''}${info(id).title}`, checked: id === active, action: () => launch(id) }))
        : [{ label: 'No open windows', disabled: true }]),
    ] },
    { id: 'help', label: 'Help', items: [
      { label: 'Search the Portfolio…', shortcut: '⌘Space', action: () => setSpotlight(true) },
      'separator',
      { label: 'Email Josephus…', href: 'mailto:sarsonasjosephuskim@gmail.com' },
      { label: 'Download Résumé (PDF)', href: '/resume.pdf' },
    ] },
  ];

  useEffect(() => {
    if (!menu || !focusItem.current) return;
    const items = menuItems();
    (focusItem.current === 'last' ? items[items.length - 1] : items[0])?.focus();
    focusItem.current = null;
  }, [menu]);
  function menuItems() { return [...(menubar.current?.querySelectorAll<HTMLElement>('[role="menu"] [role^="menuitem"]:not([aria-disabled="true"])') ?? [])]; }
  function onMenuKey(event: React.KeyboardEvent) {
    const tops = [...(menubar.current?.querySelectorAll<HTMLElement>('[data-menu-top]') ?? [])];
    const current = menus.findIndex((m) => m.id === (menu ?? (event.target as HTMLElement).dataset.menuTop));
    if (current < 0) return;
    const step = (from: number, delta: number, length: number) => (from + delta + length) % length;
    if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
      event.preventDefault();
      const next = step(current, event.key === 'ArrowRight' ? 1 : -1, menus.length);
      tops[next]?.focus();
      if (menu) { focusItem.current = 'first'; setMenu(menus[next].id); }
    } else if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault();
      if (!menu) { focusItem.current = event.key === 'ArrowUp' ? 'last' : 'first'; setMenu(menus[current].id); return; }
      const items = menuItems();
      items[step(items.indexOf(document.activeElement as HTMLElement), event.key === 'ArrowDown' ? 1 : -1, items.length)]?.focus();
    } else if (menu && (event.key === 'Home' || event.key === 'End')) {
      event.preventDefault();
      const items = menuItems();
      (event.key === 'Home' ? items[0] : items[items.length - 1])?.focus();
    } else if (menu && event.key === 'Escape') {
      event.preventDefault(); event.stopPropagation();
      setMenu(null); tops[current]?.focus();
    } else if (event.key === 'Tab') setMenu(null);
  }

  const finderResults = sortProjects(searchProjects(finder), finder.sort.key, finder.sort.direction);
  const finderActive = previewProject(finderResults, finder.selected);
  const filterLabel = projectFilters.find((f) => f.id === finder.filter)?.label ?? 'All';

  function windowBody(id: WinId) {
    const project = info(id).project;
    if (project) return <ProjectCase project={project} />;
    switch (id as AppId) {
      case 'notes': return <NotesApp selected={picks.note} onSelect={(note) => setPicks((p) => ({ ...p, note }))} onOpenApp={openApp} onOpenProject={openProject} />;
      case 'safari': return <SafariApp />;
      case 'about': return <AboutPanel launch={launch} />;
      case 'projects': return <ProjectsFinder finder={finder} setFinder={setFinder} results={finderResults} onOpen={openProject} />;
      case 'gallery': return <GalleryApp onOpenProject={openProject} />;
      case 'experience': return <ExperienceApp selected={picks.role} onSelect={(role) => setPicks((p) => ({ ...p, role }))} onOpenApp={openApp} />;
      case 'skills': return <SkillsApp selected={picks.skill} onSelect={(skill) => setPicks((p) => ({ ...p, skill }))} onOpenProject={openProject}
        onOpenRole={(role) => { setPicks((p) => ({ ...p, role })); launch('experience'); }}
        onOpenEducation={(edu) => { setPicks((p) => ({ ...p, edu })); launch('education'); }}
        onOpenNote={(note) => { setPicks((p) => ({ ...p, note })); launch('notes'); }} />;
      case 'education': return <EducationApp selected={picks.edu} onSelect={(edu) => setPicks((p) => ({ ...p, edu }))} onOpenApp={openApp} />;
      case 'contact': return <MailApp onDirtyChange={setContactDirty} />;
      case 'resume': return <ResumeApp />;
      case 'profile': return <ProfileApp onOpenApp={openApp} />;
      case 'settings': return <SettingsApp prefs={prefs} setPref={setPref} resetLayout={resetLayout} closedStickies={closedNotes.length} restoreStickies={restoreStickies} />;
    }
  }
  function windowToolbar(id: WinId) {
    if (id !== 'projects') return null;
    const selected = finderActive;
    return <>
      <div className="tiger-segmented" role="group" aria-label="View">
        <button aria-pressed={finder.view === 'icon'} aria-label="View as icons" onClick={() => setFinder((f) => ({ ...f, view: 'icon' }))}><LayoutGrid aria-hidden="true" /></button>
        <button aria-pressed={finder.view === 'list'} aria-label="View as list" onClick={() => setFinder((f) => ({ ...f, view: 'list' }))}><List aria-hidden="true" /></button>
      </div>
      <button className="tiger-tool-button" disabled={!selected} onClick={() => selected && openProject(selected)}>Open</button>
      <label className="tiger-search"><Search aria-hidden="true" /><span className="sr-only">Search projects</span><input type="search" placeholder="Search" value={finder.query} onChange={(e) => setFinder((f) => ({ ...f, query: e.target.value, selected: null }))} /></label>
    </>;
  }
  function windowStatus(id: WinId) {
    const project = info(id).project;
    if (project) { const shots = project.detail ? shotCount(project.detail) : 0; return `${project.categoryLabel}${shots ? ` · ${shots} screenshot${shots === 1 ? '' : 's'}` : ''} · ${project.tech.length} technologies`; }
    if (id === 'projects') return `${finderResults.length} item${finderResults.length === 1 ? '' : 's'} in ${filterLabel === 'All' ? 'All Projects' : filterLabel}${finderActive ? ' · double-click to open' : ''}`;
    return undefined;
  }

  return <section className="tiger-desktop" data-appearance={stored.appearance} aria-label="Josephus portfolio desktop"
    style={{ backgroundImage: `url('${stored.wallpaper}')`, '--dock-size': `${stored.dockSize}px` } as React.CSSProperties}
    onPointerDown={(event) => { setMenu(null); setExtra(null); if (event.target === event.currentTarget) setSelectedIcon(null); }}>
    <header className="tiger-menu" onPointerDown={(event) => event.stopPropagation()}>
      <div ref={menubar} className="tiger-menubar" role="menubar" aria-label="Desktop menu" onKeyDown={onMenuKey}>
        {menus.map((m) => <div className="tiger-menu-item" role="none" key={m.id}>
          <button data-menu-top={m.id} role="menuitem" aria-haspopup="menu" aria-expanded={menu === m.id} aria-label={m.id === 'josephus' ? 'Josephus menu' : undefined}
            className={m.id === 'josephus' ? 'tiger-menu-logo' : undefined}
            onPointerEnter={() => { if (menu && menu !== m.id) setMenu(m.id); }}
            onClick={(event) => { if (event.detail === 0) focusItem.current = 'first'; setSpotlight(false); setExtra(null); setMenu(menu === m.id ? null : m.id); }}>
            {m.id === 'josephus' ? <Image src="/logo.svg" alt="" width={16} height={16} /> : m.label}
          </button>
          {m.id === 'josephus' && <strong className="tiger-menu-app" aria-hidden="true">{active ? info(active).title.split(' — ')[0] : 'Desktop'}</strong>}
          {menu === m.id && <div className="tiger-menu-popup" role="menu" aria-label={m.label}>
            {m.items.map((item, index) => item === 'separator' ? <div key={index} role="separator" /> : item.href
              ? <a key={item.label} role="menuitem" href={item.href} target={item.href.startsWith('/') ? '_blank' : undefined} rel="noopener noreferrer" onClick={() => setMenu(null)}><span className="tick" aria-hidden="true" />{item.label}</a>
              : <button key={item.label} role={item.checked === undefined ? 'menuitem' : 'menuitemcheckbox'} aria-checked={item.checked} aria-disabled={item.disabled || undefined}
                  onClick={() => { if (item.disabled) return; setMenu(null); item.action?.(); }}>
                  <span className="tick" aria-hidden="true">{item.checked ? '✓' : ''}</span>{item.label}{item.shortcut && <kbd>{item.shortcut}</kbd>}
                </button>)}
          </div>}
        </div>)}
      </div>
      <span className="tiger-menu-spacer" />
      <button className="tiger-menu-extra" aria-label="Exposé all windows" aria-pressed={expose} disabled={shown.length === 0} onClick={() => { setMenu(null); toggleExpose(); }}>
        <LayoutGrid aria-hidden="true" />
      </button>
      <div className="tiger-menu-extra-wrap">
        <button className="tiger-menu-extra" aria-label={`Volume: ${muted ? 'muted' : `${volume}%`}`} aria-haspopup="dialog" aria-expanded={extra === 'volume'}
          onClick={() => { setMenu(null); setSpotlight(false); setExpose(false); setQuickLook(null); setExtra(extra === 'volume' ? null : 'volume'); }}>
          {muted || volume === 0 ? <VolumeX aria-hidden="true" /> : volume < 50 ? <Volume1 aria-hidden="true" /> : <Volume2 aria-hidden="true" />}
        </button>
        {extra === 'volume' && <div className="tiger-extra-popup" role="dialog" aria-label="Volume">
          <label>Volume <output>{muted ? 'Muted' : `${volume}%`}</output></label>
          <input type="range" min={0} max={100} value={muted ? 0 : volume} aria-label="Volume"
            onChange={(event) => { setMuted(false); setVolume(Number(event.target.value)); }} />
          <button className="tiger-tool-button tiger-extra-mute" aria-pressed={muted} onClick={() => setMuted((value) => !value)}>{muted ? 'Unmute' : 'Mute'}</button>
        </div>}
      </div>
      <button className="tiger-menu-extra" aria-label={dark ? 'Switch to light mode' : 'Switch to dark mode'} onClick={() => { setMenu(null); setExtra(null); setTheme(dark ? 'light' : 'dark'); }}>
        {dark ? <Sun aria-hidden="true" /> : <Moon aria-hidden="true" />}
      </button>
      <time dateTime={now?.toISOString()}>{now ? now.toLocaleString([], { weekday: 'short', hour: 'numeric', minute: '2-digit' }) : ''}</time>
      <button className="tiger-spotlight-button" aria-label="Spotlight search" aria-expanded={spotlight} onClick={() => { setMenu(null); setExtra(null); setExpose(false); setQuickLook(null); setSpotlight((open) => !open); }}><Search aria-hidden="true" /></button>
      {spotlight && <Spotlight apps={apps.map(({ id, title }) => ({ id, title }))} onPick={pickSearch} onClose={() => setSpotlight(false)} />}
    </header>

    {mounted && stored.stickies && <AnimatePresence>
      {stickyNotes.filter((note) => !closedNotes.includes(note.id)).map((note) => <Sticky key={note.id} note={note} onClose={() => setClosedNotes((all) => [...all, note.id])} />)}
    </AnimatePresence>}

    {mounted && <DesktopWidgets widgets={widgets} onChange={setWidgets} />}

    <div className="tiger-icons" role="group" aria-label="Desktop icons">
      {desktopIcons.map((id) => { const app = info(id); return <button key={id} className={`tiger-desktop-icon ${selectedIcon === id ? 'selected' : ''}`}
        onClick={(event) => { setSelectedIcon(id); if (event.detail > 1) launch(id); }}
        onFocus={() => setSelectedIcon(id)}
        onKeyDown={(event) => { if (event.key === 'Enter') { event.preventDefault(); launch(id); } }}
        aria-label={`${app.title}, double-click or press Enter to open, Space for Quick Look`}>
        <Image src={app.icon!} alt="" width={64} height={64} /><span>{app.title}</span>
      </button>; })}
    </div>

    {mounted && <AnimatePresence custom={{ minimized }}>
      {shown.map((id) => {
        const meta = info(id);
        const pos = positions[id] ?? place(id, 0);
        const width = Math.min(pos.width ?? meta.width, innerWidth - 32);
        return <DesktopWindow key={id} id={id} title={meta.title} icon={meta.icon} kind={meta.project ? 'project' : id} active={active === id} z={10 + wins.indexOf(id)}
          pos={pos} width={width} fromDock={restored.current.has(id)} doubleClickMinimize={stored.doubleClickMinimize}
          toolbar={windowToolbar(id)} status={windowStatus(id)}
          onFocus={() => launch(id)} onClose={() => close(id)} onMinimize={() => minimize(id)} onZoom={() => zoom(id)}
          onMove={(next) => setPositions((all) => ({ ...all, [id]: { ...pos, ...next, prev: undefined } }))}
          sheet={id === 'contact' && pendingDiscard ? <DiscardSheet onCancel={() => setPendingDiscard(null)} onDiscard={discard} /> : null}>
          {windowBody(id)}
        </DesktopWindow>;
      })}
    </AnimatePresence>}

    <nav className={`tiger-dock ${dockMagnificationEnabled ? 'magnify' : ''}`} aria-label="Dock">
      <ul>
        {apps.filter((app) => app.dock).map((app) => { const running = wins.includes(app.id); return <li key={app.id}>
          <button className="tiger-dock-item" aria-label={`${app.title}${running ? ', open' : ''}`} onClick={() => launch(app.id)}>
            <Image src={app.icon} alt="" width={96} height={96} />
            <span className="tiger-dock-label" aria-hidden="true">{app.title}</span>
            {running && <i className="tiger-dock-running" aria-hidden="true" />}
          </button>
        </li>; })}
        {minimized.length > 0 && <li className="tiger-dock-divider" aria-hidden="true" />}
        {minimized.map((id) => { const meta = info(id); return <li key={id}>
          <button className="tiger-dock-item tiger-dock-minimized" aria-label={`Restore ${meta.title}`} onClick={() => launch(id)}>
            <span className="tiger-dock-mini">
              <span className="tiger-dock-mini-bar" />
              {meta.icon && <Image src={meta.icon} alt="" width={64} height={48} />}
            </span>
            <span className="tiger-dock-label" aria-hidden="true">{meta.title}</span>
          </button>
        </li>; })}
      </ul>
    </nav>

    <AnimatePresence>
      {expose && shown.length > 0 && <Expose key="expose" windows={shown} onPick={(id) => { launch(id); setExpose(false); }} onClose={() => setExpose(false)} />}
    </AnimatePresence>
    <AnimatePresence>
      {quickLook && <QuickLook key="quicklook" id={quickLook} onClose={() => setQuickLook(null)} onOpen={() => { launch(quickLook!); setQuickLook(null); }} />}
    </AnimatePresence>

    <AnimatePresence>
      {boot === 'boot' && <motion.div key="boot" className="tiger-boot" onPointerDown={finishBoot} initial={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.25 }}>
        <Image src="/logo.svg" alt="Josephus logo" width={96} height={96} priority />
        <strong>Josephus Portfolio</strong>
        <span className="tiger-boot-bar"><motion.span initial={{ width: '6%' }} animate={{ width: '100%' }} transition={{ duration: 0.95, ease: 'easeInOut' }} /></span>
        <p>Starting up…</p>
      </motion.div>}
    </AnimatePresence>
  </section>;
}

function Expose({ windows, onPick, onClose }: { windows: WinId[]; onPick: (id: WinId) => void; onClose: () => void }) {
  const ordered = [...windows].reverse();
  return <motion.div className="tiger-expose" role="dialog" aria-modal="true" aria-label="Exposé — all open windows"
    initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.16 }}
    onPointerDown={(event) => { if (event.target === event.currentTarget) onClose(); }}>
    <div className="tiger-expose-head"><strong>Exposé</strong><span>Click a window to bring it forward · Esc to exit</span></div>
    <div className="tiger-expose-grid">
      {ordered.map((id, index) => {
        const meta = info(id);
        return <motion.button key={id} type="button" className="tiger-expose-card" onClick={() => onPick(id)} autoFocus={index === 0}
          initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: index * 0.025, duration: 0.18, ease: [0.2, 0.8, 0.2, 1] }}>
          <span className="tiger-expose-thumb">
            <span className="tiger-expose-bar" aria-hidden="true"><i /><i /><i /></span>
            {meta.project
              ? (meta.icon ? <Image src={meta.icon} alt="" fill sizes="220px" className="tiger-expose-shot" /> : <b>{meta.project.monogram}</b>)
              : meta.icon && <Image src={meta.icon} alt="" width={64} height={64} />}
          </span>
          <span className="tiger-expose-title">{meta.title}</span>
          <span className="tiger-expose-kind">{meta.project ? 'Project case study' : 'Application'}</span>
        </motion.button>;
      })}
    </div>
  </motion.div>;
}

function QuickLook({ id, onClose, onOpen }: { id: AppId; onClose: () => void; onOpen: () => void }) {
  const item = quickLookFor(id);
  return <motion.div className="tiger-quicklook-layer" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.14 }}
    onPointerDown={(event) => { if (event.target === event.currentTarget) onClose(); }}>
    <motion.div className="tiger-quicklook" role="dialog" aria-modal="true" aria-label={`Quick Look: ${item.title}`} tabIndex={-1} autoFocus
      initial={{ scale: 0.94, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.96, opacity: 0 }} transition={{ duration: 0.16, ease: [0.2, 0.8, 0.2, 1] }}>
      <header className="tiger-quicklook-head">
        <span>{item.kind}</span>
        <button type="button" className="tiger-quicklook-close" aria-label="Close Quick Look" onClick={onClose}><X aria-hidden="true" /></button>
      </header>
      <div className="tiger-quicklook-body">
        <div className={`tiger-quicklook-media ${item.wide ? 'is-wide' : item.portrait ? 'is-portrait' : ''}`}>
          <Image src={item.image} alt="" width={item.wide ? 460 : item.portrait ? 300 : 128} height={item.wide ? 595 : item.portrait ? 400 : 128} />
        </div>
        <div className="tiger-quicklook-info">
          <h3>{item.title}</h3>
          <p>{item.description}</p>
          {item.details && item.details.length > 0 && <ul>{item.details.map((detail) => <li key={detail}>{detail}</li>)}</ul>}
        </div>
      </div>
      <footer className="tiger-quicklook-foot">
        <button type="button" className="tiger-button default" onClick={onOpen}>Open</button>
        <span>Space or Esc to close</span>
      </footer>
    </motion.div>
  </motion.div>;
}

type WindowProps = {
  id: WinId; title: string; icon?: string; kind: string; active: boolean; z: number; pos: Pos; width: number;
  fromDock: boolean; doubleClickMinimize: boolean; toolbar: React.ReactNode; status?: string; sheet: React.ReactNode; children: React.ReactNode;
  onFocus: () => void; onClose: () => void; onMinimize: () => void; onZoom: () => void; onMove: (pos: Partial<Pos>) => void;
};
function DesktopWindow({ id, title, icon, kind, active, z, pos, width, fromDock, doubleClickMinimize, toolbar, status, sheet, children, onFocus, onClose, onMinimize, onZoom, onMove }: WindowProps) {
  const controls = useDragControls();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const ref = useRef<HTMLDivElement>(null);
  const [toolbarSlot, setToolbarSlot] = useState<HTMLElement | null>(null);
  const [statusSlot, setStatusSlot] = useState<HTMLElement | null>(null);
  const titleId = useId();
  useEffect(() => { ref.current?.focus({ preventScroll: true }); }, []);
  // Vector from the window's bottom-centre to the Dock, for minimize and restore.
  const toDock = () => ({ opacity: 0, scale: 0.08, x: innerWidth / 2 - (pos.left + width / 2), y: innerHeight - 40 - (pos.top + (ref.current?.offsetHeight ?? 400)) });
  const stop = (event: React.PointerEvent) => event.stopPropagation();
  // Keep the title bar reachable: never under the menu bar, never fully off-screen.
  const bounds = { top: 24 - pos.top, left: 80 - width - pos.left, right: innerWidth - 80 - pos.left, bottom: innerHeight - 90 - pos.top };
  function startResize(event: React.PointerEvent) {
    event.preventDefault(); event.stopPropagation();
    const el = ref.current!;
    const start = { x: event.clientX, y: event.clientY, w: el.offsetWidth, h: el.offsetHeight };
    const move = (ev: PointerEvent) => onMove({
      width: Math.round(Math.min(innerWidth - pos.left - 8, Math.max(320, start.w + ev.clientX - start.x))),
      height: Math.round(Math.min(innerHeight - pos.top - 8, Math.max(220, start.h + ev.clientY - start.y))),
    });
    const up = () => { removeEventListener('pointermove', move); removeEventListener('pointerup', up); };
    addEventListener('pointermove', move); addEventListener('pointerup', up);
  }
  return <motion.div ref={ref} role="dialog" aria-labelledby={titleId} tabIndex={-1}
    className={`tiger-window tiger-window-${kind} ${active ? 'is-active' : ''} ${pos.height ? 'is-sized' : ''}`}
    style={{ left: pos.left, top: pos.top, width, height: pos.height, zIndex: z, x, y, transformOrigin: '50% 100%' }}
    custom={{ fromDock, minimized: [] as WinId[] }}
    variants={{
      hidden: (c: { fromDock?: boolean }) => (c?.fromDock ? toDock() : { opacity: 0, scale: 0.97 }),
      shown: { opacity: 1, scale: 1, x: 0, y: 0, transition: { duration: 0.22, ease: [0.2, 0.8, 0.2, 1] } },
      exit: (c: { minimized?: WinId[] }) => (c?.minimized?.includes(id) ? { ...toDock(), transition: { duration: 0.3, ease: [0.55, 0, 0.9, 0.45] } } : { opacity: 0, scale: 0.97, transition: { duration: 0.14 } }),
    }}
    initial="hidden" animate="shown" exit="exit"
    drag dragControls={controls} dragListener={false} dragMomentum={false} dragElastic={0} dragConstraints={bounds}
    onDragEnd={() => { flushSync(() => onMove({ left: pos.left + x.get(), top: pos.top + y.get() })); x.set(0); y.set(0); }}
    onPointerDownCapture={() => { if (!active) onFocus(); }} onFocus={() => { if (!active) onFocus(); }}>
    <header className="tiger-titlebar" onPointerDown={(event) => { if (event.button === 0) controls.start(event); }} onDoubleClick={() => doubleClickMinimize && onMinimize()}>
      <div className="tiger-lights" onDoubleClick={(e) => e.stopPropagation()}>
        <button className="tiger-light close" aria-label={`Close ${title}`} onPointerDown={stop} onClick={onClose}><X aria-hidden="true" /></button>
        <button className="tiger-light min" aria-label={`Minimize ${title}`} onPointerDown={stop} onClick={onMinimize}><Minus aria-hidden="true" /></button>
        <button className="tiger-light zoom" aria-label={`Zoom ${title}`} aria-pressed={Boolean(pos.prev)} onPointerDown={stop} onClick={onZoom}><Plus aria-hidden="true" /></button>
      </div>
      <h2 id={titleId} className="tiger-title">{icon && <Image src={icon} alt="" width={16} height={16} />}<span>{title}</span></h2>
    </header>
    <div ref={setToolbarSlot} className="tiger-toolbar" onPointerDown={(event) => { if (event.button === 0 && event.target === event.currentTarget) controls.start(event); }}>{toolbar}</div>
    <div className="tiger-window-body">
      <ToolbarSlot.Provider value={toolbarSlot}><StatusSlot.Provider value={statusSlot}>{children}</StatusSlot.Provider></ToolbarSlot.Provider>
    </div>
    <footer className="tiger-status"><span className="tiger-status-text">{status}<span ref={setStatusSlot} /></span><span className="tiger-grip" aria-hidden="true" onPointerDown={startResize} /></footer>
    <AnimatePresence>{sheet}</AnimatePresence>
  </motion.div>;
}

function DiscardSheet({ onCancel, onDiscard }: { onCancel: () => void; onDiscard: () => void }) {
  const id = useId();
  return <motion.div key="sheet" className="tiger-sheet-layer" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
    <motion.div className="tiger-sheet" role="alertdialog" aria-modal="true" aria-labelledby={`${id}-t`} aria-describedby={`${id}-d`}
      initial={{ y: '-100%' }} animate={{ y: 0 }} exit={{ y: '-100%' }} transition={{ duration: 0.2, ease: [0.2, 0.8, 0.2, 1] }}
      onKeyDown={(event) => { if (event.key === 'Escape') { event.stopPropagation(); onCancel(); } }}>
      <Image src={ICON.contact} alt="" width={48} height={48} />
      <div>
        <strong id={`${id}-t`}>Discard your unsent message?</strong>
        <p id={`${id}-d`}>Closing the window clears what you typed. Nothing has been sent yet.</p>
        <div className="tiger-sheet-actions">
          <button className="tiger-button" onClick={onDiscard}>Discard</button>
          <button className="tiger-button default" autoFocus onClick={onCancel}>Keep Editing</button>
        </div>
      </div>
    </motion.div>
  </motion.div>;
}

const sourceGlyphs: Record<string, React.ReactNode> = {
  all: <LayoutGrid />,
  featured: <Star />,
  'built-for': <Briefcase />,
  personal: <User />,
  hackathon: <Zap />,
  coursework: <BookOpen />,
};
function ProjectSourceIcon({ id }: { id: string }) {
  return <span className={`tiger-folder-icon${id === 'featured' ? ' is-featured' : ''}`} aria-hidden="true">
    <svg className="tiger-folder-shape" viewBox="0 0 22 18">
      <path className="tiger-folder-back" d="M1 3.2c0-.7.5-1.2 1.2-1.2h5.1c.4 0 .8.2 1 .5l1.1 1.4h9.4c.7 0 1.2.5 1.2 1.2v9.7c0 .7-.5 1.2-1.2 1.2H2.2c-.7 0-1.2-.5-1.2-1.2V3.2Z" />
      <path className="tiger-folder-front" d="M1 5.6h20v8.2c0 .7-.5 1.2-1.2 1.2H2.2c-.7 0-1.2-.5-1.2-1.2V5.6Z" />
    </svg>
    <span className="tiger-folder-badge">{sourceGlyphs[id] ?? <LayoutGrid />}</span>
  </span>;
}
function ProjectIcon({ project }: { project: Project }) {
  return <span className="tiger-project-icon" aria-hidden="true">
    <span className="tiger-project-frame">
      <span className="tiger-project-bar"><i /><i /><i /></span>
      <span className="tiger-project-shot">{project.image ? <Image src={project.image} alt="" fill sizes="128px" /> : <b>{project.monogram}</b>}</span>
    </span>
    <span className="tiger-project-badge">{project.monogram}</span>
  </span>;
}
function ProjectsFinder({ finder, setFinder, results, onOpen }: { finder: Finder; setFinder: React.Dispatch<React.SetStateAction<Finder>>; results: Project[]; onOpen: (project: Project) => void }) {
  const select = (id: string) => setFinder((f) => ({ ...f, selected: id }));
  const open = (id: string) => { const project = projectById(id); if (project) onOpen(project); };
  const active = previewProject(results, finder.selected);
  const highlights = active ? projectHighlights(active) : [];
  const toggleSort = (key: ProjectSortKey) => setFinder((f) => ({
    ...f,
    sort: { key, direction: f.sort.key === key && f.sort.direction === 'asc' ? 'desc' : 'asc' },
  }));
  const groups = [
    { heading: 'Portfolio', ids: ['all', 'featured'] },
    { heading: 'Kinds of work', ids: ['built-for', 'personal', 'hackathon', 'coursework'] },
  ];
  return <div className="tiger-projects tiger-fill">
    <nav className="tiger-source" aria-label="Project categories">
      {groups.map((group) => <div key={group.heading}>
        <h3>{group.heading}</h3>
        {group.ids.map((fid) => { const filter = projectFilters.find((f) => f.id === fid)!; return <button key={fid} aria-current={finder.filter === fid ? 'true' : undefined} onClick={() => setFinder((f) => ({ ...f, filter: fid, selected: null }))}>
          <ProjectSourceIcon id={fid} />
          <span>{fid === 'all' ? 'All Projects' : filter.label}</span>
          <small>{projects.filter(filter.match).length}</small>
        </button>; })}
      </div>)}
    </nav>
    <div className="tiger-pane tiger-projects-main">
      {results.length === 0 ? <p className="tiger-empty">No projects match “{finder.query.trim()}”.</p>
        : finder.view === 'icon'
          ? <ul className="tiger-project-grid">{results.map((p) => <li key={p.id}>
              <button className={`tiger-project${active?.id === p.id ? ' selected' : ''}`} title={p.title} onClick={() => select(p.id)} onFocus={() => select(p.id)} onDoubleClick={() => onOpen(p)}
                onKeyDown={(event) => { if (event.key === 'Enter') { event.preventDefault(); onOpen(p); } }}>
                <ProjectIcon project={p} />
                <span className="tiger-project-name">{projectShortName(p)}</span>
              </button>
            </li>)}</ul>
          : <SelectTable label="Projects" rows={results} rowId={(p) => p.id} selected={active?.id} onSelect={select} onOpen={open} sort={finder.sort} onSort={(key) => toggleSort(key as ProjectSortKey)} columns={[
              { header: 'Project', sortKey: 'project', cell: (p) => <span className="tiger-table-name">{p.image ? <Image src={p.image} alt="" width={20} height={15} /> : <b>{p.monogram}</b>}{projectShortName(p)}</span> },
              { header: 'Kind', sortKey: 'kind', cell: (p) => p.categoryLabel },
              { header: 'Built with', sortKey: 'builtWith', cell: (p) => `${p.tech.slice(0, 3).join(', ')}${p.tech.length > 3 ? '…' : ''}` },
            ]} />}
    </div>
    <aside className="tiger-project-preview" aria-label="Project preview" aria-live="polite">
      {active ? <>
        <div className={`tiger-preview-shot${active.image ? '' : ' is-fallback'}`}>
          {active.image ? <Image src={active.image} alt={`${projectShortName(active)} screenshot`} fill sizes="240px" /> : <b>{active.monogram}</b>}
        </div>
        <p className="tiger-kicker">{active.categoryLabel}{active.featured ? ' · Featured' : ''}</p>
        <h3>{active.title}</h3>
        <p className="tiger-project-pitch">{active.description}</p>
        <h4>Built with</h4>
        <ul className="tiger-tech-chips" aria-label="Technologies">{active.tech.map((tech) => <li key={tech}>{tech}</li>)}</ul>
        {highlights.length > 0 && <>
          <h4>At a glance</h4>
          <ul className="tiger-project-facts">{highlights.map((item) => <li key={item}>{item}</li>)}</ul>
        </>}
        <div className="tiger-project-actions">
          <button className="tiger-button default" onClick={() => onOpen(active)}>Open Case Study</button>
          {active.link && <a className="tiger-button" href={active.link} target="_blank" rel="noopener noreferrer">
            {active.linkKind === 'github' ? 'View on GitHub' : active.link.startsWith('http') ? 'Visit Site' : 'View Demo'}
          </a>}
        </div>
      </> : <p className="tiger-empty">Select a project to preview it.</p>}
    </aside>
  </div>;
}

function ProjectCase({ project }: { project: Project }) {
  return <div className="tiger-case">
    <div className="tiger-case-head">
      <div className="tiger-case-thumb">{project.image ? <Image src={project.image} alt={`${project.title} screenshot`} fill sizes="220px" /> : <b>{project.monogram}</b>}</div>
      <div>
        <p className="tiger-case-kind">{project.categoryLabel}{project.featured ? ' · Featured' : ''}</p>
        <h3>{project.title}</h3>
        <p>{project.description}</p>
        <ul aria-label="Technologies">{project.tech.map((tech) => <li key={tech}>{tech}</li>)}</ul>
        {!project.detail && (project.link
          ? <a className="tiger-button default" href={project.link} target="_blank" rel="noopener noreferrer">{project.linkKind === 'github' ? 'View on GitHub' : 'View demo'}</a>
          : <p className="tiger-case-kind">No public demo</p>)}
      </div>
    </div>
    <ProjectDetailContent project={project} headingLevel="h3" />
  </div>;
}

function AboutPanel({ launch }: { launch: (id: WinId) => void }) {
  return <div className="tiger-about">
    <Image src="/about/600x750.png" alt="Portrait of Josephus Kim Sarsonas" width={96} height={120} priority />
    <h1>Josephus Kim Sarsonas</h1>
    <p className="tiger-about-role">Full-Stack Software Engineer</p>
    <button className="tiger-button" onClick={() => launch('projects')}>View Projects…</button>
    <dl>
      <dt>Based in</dt><dd>Cebu, Philippines</dd>
      <dt>Currently</dt><dd>Technical officer, {currentRoles.map((r) => r.organization.split(' — ')[0]).join(' & ')}</dd>
      <dt>Studying</dt><dd>BS Information Systems, CTU</dd>
    </dl>
    <div className="tiger-about-actions">
      <button className="tiger-button" onClick={() => launch('profile')}>More Info…</button>
      <button className="tiger-button" onClick={() => launch('contact')}>Contact…</button>
    </div>
    <small>© {new Date().getFullYear()} Josephus Kim Sarsonas</small>
  </div>;
}
