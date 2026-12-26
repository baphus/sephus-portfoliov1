"use client";
// Native-style portfolio apps for the desktop. Content comes from the same data the
// standalone pages use, so the desktop never says anything the site does not.
import Image from 'next/image';
import { createContext, useContext, useEffect, useId, useMemo, useRef, useState, useTransition } from 'react';
import { createPortal } from 'react-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import type * as z from 'zod';
import { motion, useDragControls } from 'framer-motion';
import { Award, Bookmark, Briefcase, ChevronLeft, ChevronRight, Code, Cpu, Database, Download, ExternalLink, FileText, Folder, Globe, GraduationCap, LayoutGrid, Loader2, Monitor, PanelBottom, Palette, Search, Send, Server, Star, Terminal, Wrench } from 'lucide-react';
import { SkillGlyphIcon } from '@/components/skill-glyph';
import { bio, communityRoles, currentRoles, interests, principles } from '@/components/about';
import { roles } from '@/components/experience';
import { education } from '@/components/education';
import { certifications } from '@/components/certifications';
import { channels, formSchema } from '@/components/contact';
import { submitContactForm } from '@/lib/actions';
import { filterSkills, projectsUsingSkill, skillGroups, skills, type Skill } from '@/lib/skills-data';
import { formatNoteDate, noteDateGroup, noteSearchText, notes, type NoteAction, type NoteBlock } from '@/lib/notes-data';
import { projectById, projectShortName, projects, type Project } from '@/lib/projects-data';
import { filterReadingList, readingFavicon, readingHost, readingList } from '@/lib/reading-list';

/* ---- Icons --------------------------------------------------------------
   One place to swap in converted Tiger icons later. Gallery has no supplied
   icon yet, so it shows a project photo styled as a print. */
export const ICON = {
  notes: '/aqua/icons/notes.png',
  safari: '/aqua/icons/safari.png',
  about: '/aqua/icons/about.png',
  projects: '/aqua/icons/projects.png',
  gallery: '/aqua/icons/gallery.png',
  experience: '/aqua/icons/experience.png',
  skills: '/aqua/icons/skills.png',
  education: '/aqua/icons/education.png',
  contact: '/aqua/icons/contact.png',
  resume: '/aqua/icons/resume.png',
  settings: '/aqua/icons/settings.png',
};

/* ---- Window slots: an app can put controls in its window's toolbar and status bar. */
export const ToolbarSlot = createContext<HTMLElement | null>(null);
export const StatusSlot = createContext<HTMLElement | null>(null);
export function WindowToolbar({ children }: { children: React.ReactNode }) {
  const el = useContext(ToolbarSlot);
  return el ? createPortal(children, el) : null;
}
export function WindowStatus({ children }: { children: React.ReactNode }) {
  const el = useContext(StatusSlot);
  return el ? createPortal(children, el) : null;
}

/* ---- Shared controls ---------------------------------------------------- */
type SourceItem = { id: string; label: string; icon?: string; glyph?: React.ReactNode; count?: number };
export function SourceList({ label, groups, value, onChange }: { label: string; groups: { heading?: string; items: SourceItem[] }[]; value: string; onChange: (id: string) => void }) {
  return <nav className="tiger-source" aria-label={label}>
    {groups.map((group, index) => <div key={group.heading ?? index}>
      {group.heading && <h3>{group.heading}</h3>}
      {group.items.map((item) => <button key={item.id} aria-current={value === item.id ? 'true' : undefined} onClick={() => onChange(item.id)}>
        {item.icon && <Image src={item.icon} alt="" width={18} height={18} />}
        {item.glyph}
        <span>{item.label}</span>
        {item.count !== undefined && <small>{item.count}</small>}
      </button>)}
    </div>)}
  </nav>;
}

type Column<T> = { header: string; cell: (row: T) => React.ReactNode; sortKey?: string };
/** A Mac list: click selects, double-click or Enter opens, arrow keys move the selection. */
export function SelectTable<T>({ label, columns, rows, rowId, selected, onSelect, onOpen, sort, onSort }: {
  label: string; columns: Column<T>[]; rows: T[]; rowId: (row: T) => string;
  selected?: string; onSelect: (id: string) => void; onOpen?: (id: string) => void;
  sort?: { key: string; direction: 'asc' | 'desc' }; onSort?: (key: string) => void;
}) {
  const body = useRef<HTMLTableSectionElement>(null);
  function move(delta: number) {
    const at = rows.findIndex((row) => rowId(row) === selected);
    const next = rows[Math.min(rows.length - 1, Math.max(0, at + delta))];
    if (!next) return;
    onSelect(rowId(next));
    requestAnimationFrame(() => body.current?.querySelector<HTMLElement>(`[data-row="${CSS.escape(rowId(next))}"] button`)?.focus());
  }
  return <table className="tiger-table" aria-label={label}>
    <thead><tr>{columns.map((column) => {
      const active = Boolean(column.sortKey && sort?.key === column.sortKey);
      return <th scope="col" key={column.header} aria-sort={active ? (sort!.direction === 'asc' ? 'ascending' : 'descending') : undefined}>
        {column.sortKey && onSort
          ? <button type="button" className="tiger-sort-button" onClick={() => onSort(column.sortKey!)}>
              {column.header}<span aria-hidden="true">{active ? (sort!.direction === 'asc' ? '▲' : '▼') : '↕'}</span>
            </button>
          : column.header}
      </th>;
    })}</tr></thead>
    <tbody ref={body} onKeyDown={(event) => {
      if (event.key === 'ArrowDown' || event.key === 'ArrowUp') { event.preventDefault(); move(event.key === 'ArrowDown' ? 1 : -1); }
      else if (event.key === 'Enter' && selected && onOpen) { event.preventDefault(); onOpen(selected); }
    }}>
      {rows.map((row, index) => {
        const id = rowId(row);
        const isSelected = id === selected;
        return <tr key={id} data-row={id} className={isSelected ? 'selected' : undefined} onClick={() => onSelect(id)} onDoubleClick={() => onOpen?.(id)}>
          {columns.map((column, ci) => <td key={column.header}>
            {ci === 0 ? <button tabIndex={isSelected || (!selected && index === 0) ? 0 : -1} onFocus={() => onSelect(id)}>{column.cell(row)}</button> : column.cell(row)}
          </td>)}
        </tr>;
      })}
    </tbody>
  </table>;
}

function SearchField({ value, onChange, label }: { value: string; onChange: (value: string) => void; label: string }) {
  return <label className="tiger-search"><Search aria-hidden="true" /><span className="sr-only">{label}</span>
    <input type="search" placeholder="Search" value={value} onChange={(event) => onChange(event.target.value)} />
  </label>;
}

type OpenApp = (id: string) => void;

/* ---- Experience (Mail-style viewer) ------------------------------------- */
type Role = (typeof roles)[number];
export const roleId = (role: Role) => `${role.company} · ${role.title}`;
export function ExperienceApp({ selected, onSelect, onOpenApp }: { selected?: string; onSelect: (id: string) => void; onOpenApp: OpenApp }) {
  const [box, setBox] = useState('all');
  const current = roles.filter((role) => role.badge).length;
  const rows = roles.filter((role) => box === 'all' || (box === 'current') === Boolean(role.badge));
  const role = rows.find((item) => roleId(item) === selected) ?? rows[0];
  return <div className="tiger-split tiger-fill">
    <WindowToolbar>
      <button className="tiger-tool-button" onClick={() => onOpenApp('resume')}>Résumé</button>
      <button className="tiger-tool-button" onClick={() => onOpenApp('contact')}>Get in Touch</button>
    </WindowToolbar>
    <SourceList label="Roles" value={box} onChange={setBox} groups={[{ heading: 'Experience', items: [
      { id: 'all', label: 'All Roles', icon: ICON.experience, count: roles.length },
      { id: 'current', label: 'Current', count: current },
      { id: 'previous', label: 'Previous', count: roles.length - current },
    ] }]} />
    <div className="tiger-mail">
      <div className="tiger-mail-list">
        <SelectTable label="Roles" rows={rows} rowId={roleId} selected={role && roleId(role)} onSelect={onSelect} columns={[
          { header: 'Role', cell: (r) => <>{r.badge ? <><span className="tiger-dot" aria-hidden="true" /><span className="sr-only">Current: </span></> : <span className="tiger-dot-space" />}{r.title}</> },
          { header: 'Company', cell: (r) => r.company },
          { header: 'Dates', cell: (r) => r.period },
        ]} />
      </div>
      {role && <article className="tiger-mail-message" tabIndex={0} aria-label={`${role.title} at ${role.company}`}>
        <dl className="tiger-mail-head">
          <dt>Company:</dt><dd><strong>{role.company}</strong></dd>
          <dt>Role:</dt><dd>{role.title}{role.badge ? ' (current)' : ''}</dd>
          <dt>Location:</dt><dd>{role.location}</dd>
          <dt>Dates:</dt><dd>{role.period}</dd>
        </dl>
        <ul>{role.work.map((item) => <li key={item}>{item}</li>)}</ul>
      </article>}
    </div>
    <WindowStatus>{roles.length} roles · {current} current</WindowStatus>
  </div>;
}

/* ---- Skills (Font Book-style columns) ----------------------------------- */
const groupLabel = Object.fromEntries(skillGroups.map((group) => [group.id, group.label]));
function collectionGlyph(icon: React.ReactNode) {
  return <span className="tiger-collection-glyph" aria-hidden="true">{icon}</span>;
}
const skillGroupGlyph: Record<string, React.ReactNode> = {
  featured: collectionGlyph(<Star />),
  all: collectionGlyph(<Folder />),
  practice: collectionGlyph(<Wrench />),
  language: collectionGlyph(<Code />),
  frontend: collectionGlyph(<LayoutGrid />),
  backend: collectionGlyph(<Server />),
  data: collectionGlyph(<Database />),
  tools: collectionGlyph(<Terminal />),
  ai: collectionGlyph(<Cpu />),
};
function skillMonogram(title: string): string {
  const words = title.split(/\s+/).map((word) => word.replace(/[^a-z0-9]/gi, '')).filter(Boolean);
  if (words.length === 1) return words[0].slice(0, 2).toUpperCase();
  return words.slice(0, 2).map((word) => word[0]).join('').toUpperCase();
}
function SkillMark({ skill, large = false }: { skill: Skill; large?: boolean }) {
  const [failed, setFailed] = useState<string | null>(null);
  const slug = skill.slug;
  const showBrand = Boolean(slug) && failed !== slug;
  return <span className={`tiger-skill-mark${large ? ' is-large' : ''}`} aria-hidden="true">
    {showBrand
      ? <img src={`https://cdn.simpleicons.org/${slug}`} alt="" loading="lazy" onError={() => setFailed(slug ?? null)} />
      : skill.icon ? <SkillGlyphIcon glyph={skill.icon} /> : <b>{skillMonogram(skill.title)}</b>}
  </span>;
}
export function SkillsApp({ selected, onSelect, onOpenProject, onOpenRole, onOpenEducation, onOpenNote }: {
  selected?: string;
  onSelect: (id: string) => void;
  onOpenProject: (project: Project) => void;
  onOpenRole: (id: string) => void;
  onOpenEducation: (id: string) => void;
  onOpenNote: (slug: string) => void;
}) {
  const [group, setGroup] = useState('featured');
  const [query, setQuery] = useState('');
  const term = query.trim().toLowerCase();
  const collection = filterSkills(group);
  const list = collection.filter((skill) => !term || [skill.title, skill.description, ...(skill.details ?? [])].join(' ').toLowerCase().includes(term));
  const skill = list.find((item) => item.title === selected) ?? list[0];
  const usedIn = skill ? projectsUsingSkill(skill) : [];
  const skillRoles = skill?.roleCompanies?.flatMap((company) => {
    const role = roles.find((item) => item.company === company);
    return role ? [role] : [];
  }) ?? [];
  const skillEdu = skill?.educationIds?.flatMap((id) => {
    const school = education.find((entry) => entry.institution === id);
    if (school) return [{ id, kind: 'School', title: school.degree, detail: school.institution, logo: school.logo }];
    const cert = certifications.find((entry) => entry.name === id);
    if (cert) return [{ id, kind: 'Certification', title: cert.name, detail: `${cert.issuer} · ${cert.date}`, logo: undefined }];
    return [];
  }) ?? [];
  const skillNotes = skill?.noteSlugs?.flatMap((slug) => {
    const note = notes.find((item) => item.slug === slug);
    return note ? [note] : [];
  }) ?? [];
  const groupNote = skillGroups.find((item) => item.id === group)?.note;
  return <div className="tiger-columns tiger-fill">
    <WindowToolbar><SearchField label="Search skills" value={query} onChange={setQuery} /></WindowToolbar>
    <SourceList label="Collections" value={group} onChange={setGroup} groups={[{ heading: 'Collection', items: skillGroups.map((g) => ({ id: g.id, label: g.label, count: filterSkills(g.id).length, glyph: skillGroupGlyph[g.id] })) }]} />
    <div className="tiger-column-list">
      {list.length ? <SelectTable label="Skills" rows={list} rowId={(s) => s.title} selected={skill?.title} onSelect={onSelect} columns={[{
        header: 'Skill',
        cell: (s) => <span className="tiger-skill-row"><SkillMark skill={s} /><span><strong>{s.title}</strong><small>{s.description}</small></span></span>,
      }]} />
        : <p className="tiger-empty">No skills match “{query.trim()}”.</p>}
    </div>
    <section className="tiger-preview-pane tiger-skill-preview" aria-label="Skill details" aria-live="polite">
      {skill ? <>
        <header className="tiger-skill-head">
          <SkillMark key={skill.title} skill={skill} large />
          <div>
            <p className="tiger-kicker">{groupLabel[skill.category] ?? skill.category}</p>
            <h3 className="tiger-specimen">{skill.title}</h3>
          </div>
        </header>
        <p className="tiger-skill-description">{skill.description}</p>
        {skill.details && skill.details.length > 0 && <>
          <h4>Details</h4>
          <ul className="tiger-skill-details">{skill.details.map((line) => <li key={line}>{line}</li>)}</ul>
        </>}
        {usedIn.length > 0 && <>
          <h4>Used in</h4>
          <ul className="tiger-ref-list">{usedIn.map((project) => <li key={project.id}>
            <button onClick={() => onOpenProject(project)}>
              <span className="tiger-ref-thumb" aria-hidden="true">{project.image ? <Image src={project.image} alt="" fill sizes="48px" /> : <b>{project.monogram}</b>}</span>
              <span><strong>{projectShortName(project)}</strong><small>{project.categoryLabel}</small></span>
            </button>
          </li>)}</ul>
        </>}
        {skillRoles.length > 0 && <>
          <h4>Experience</h4>
          <ul className="tiger-ref-list">{skillRoles.map((role) => <li key={roleId(role)}>
            <button onClick={() => onOpenRole(roleId(role))}>
              <span className="tiger-ref-thumb is-glyph" aria-hidden="true"><Briefcase /></span>
              <span><strong>{role.title}</strong><small>{role.company} · {role.period}</small></span>
            </button>
          </li>)}</ul>
        </>}
        {skillEdu.length > 0 && <>
          <h4>Education &amp; certifications</h4>
          <ul className="tiger-ref-list">{skillEdu.map((item) => <li key={item.id}>
            <button onClick={() => onOpenEducation(item.id)}>
              <span className={`tiger-ref-thumb${item.kind === 'Certification' ? ' is-seal' : ''}`} aria-hidden="true">
                {item.logo ? <Image src={item.logo.url} alt="" width={24} height={24} className="tiger-ref-logo" /> : item.kind === 'Certification' ? <Award /> : <GraduationCap />}
              </span>
              <span><strong>{item.title}</strong><small>{item.detail}</small></span>
            </button>
          </li>)}</ul>
        </>}
        {skillNotes.length > 0 && <>
          <h4>Notes</h4>
          <ul className="tiger-ref-list">{skillNotes.map((note) => <li key={note.slug}>
            <button onClick={() => onOpenNote(note.slug)}>
              <span className="tiger-ref-thumb is-emoji" aria-hidden="true">{note.emoji}</span>
              <span><strong>{note.title}</strong><small>{note.summary}</small></span>
            </button>
          </li>)}</ul>
        </>}
        <p className="tiger-skill-source"><FileText aria-hidden="true" /><span>Full history on the</span> <a href="/resume.pdf" target="_blank" rel="noopener noreferrer">résumé (PDF)</a></p>
      </> : <p className="tiger-empty">Select a skill to see its details.</p>}
      {groupNote && <div className="tiger-collection-note"><h4>{groupLabel[group]} collection</h4><p>{groupNote}</p></div>}
    </section>
    <WindowStatus>{list.length} of {collection.length} skills in {groupLabel[group]}</WindowStatus>
  </div>;
}

/* ---- Education (Address Book-style cards) ------------------------------- */
const cards = [
  ...education.map((entry) => ({
    id: entry.institution, group: 'schools' as const, name: entry.institution, detail: entry.degree,
    search: [entry.institution, entry.degree, entry.location, entry.period, entry.status, entry.description, ...entry.facts.flatMap((fact) => [fact.label, fact.value])].join(' '),
    school: entry, cert: undefined,
  })),
  ...certifications.map((entry) => ({
    id: entry.name, group: 'certifications' as const, name: entry.name, detail: `${entry.issuer} · ${entry.date}`,
    search: [entry.name, entry.issuer, entry.date].join(' '),
    school: undefined, cert: entry,
  })),
];
const eduGroupGlyph: Record<string, React.ReactNode> = {
  all: collectionGlyph(<Folder />),
  schools: collectionGlyph(<GraduationCap />),
  certifications: collectionGlyph(<Award />),
};
function EduThumb({ card }: { card: (typeof cards)[number] }) {
  return <span className={`tiger-edu-thumb${card.cert ? ' is-seal' : ''}`} aria-hidden="true">
    {card.school?.logo ? <Image src={card.school.logo.url} alt="" width={28} height={28} /> : card.cert ? <Award /> : <GraduationCap />}
  </span>;
}
export function EducationApp({ selected, onSelect, onOpenApp }: { selected?: string; onSelect: (id: string) => void; onOpenApp: OpenApp }) {
  const [group, setGroup] = useState('all');
  const [query, setQuery] = useState('');
  const term = query.trim().toLowerCase();
  const rows = cards.filter((card) => (group === 'all' || card.group === group) && (!term || card.search.toLowerCase().includes(term)));
  const card = rows.find((item) => item.id === selected) ?? rows[0];
  const school = card?.school;
  const cert = card?.cert;
  const facts = school
    ? [{ label: 'Location', value: school.location }, { label: 'Dates', value: school.period }, { label: 'Status', value: school.status }, ...school.facts]
    : cert ? [{ label: 'Issuer', value: cert.issuer }, { label: 'Awarded', value: cert.date }] : [];
  return <div className="tiger-columns tiger-fill">
    <WindowToolbar>
      <button className="tiger-tool-button" onClick={() => onOpenApp('resume')}>Résumé</button>
      <SearchField label="Search education" value={query} onChange={setQuery} />
    </WindowToolbar>
    <SourceList label="Groups" value={group} onChange={setGroup} groups={[{ heading: 'Group', items: [
      { id: 'all', label: 'All', glyph: eduGroupGlyph.all, count: cards.length },
      { id: 'schools', label: 'Schools', glyph: eduGroupGlyph.schools, count: education.length },
      { id: 'certifications', label: 'Certifications', glyph: eduGroupGlyph.certifications, count: certifications.length },
    ] }]} />
    <div className="tiger-column-list">
      {rows.length
        ? <SelectTable label="Schools and certifications" rows={rows} rowId={(c) => c.id} selected={card?.id} onSelect={onSelect} columns={[{
            header: 'Name',
            cell: (c) => <span className="tiger-edu-row"><EduThumb card={c} /><span><strong>{c.name}</strong><small>{c.detail}</small></span></span>,
          }]} />
        : <p className="tiger-empty">No schools or certifications match “{query.trim()}”.</p>}
    </div>
    <section className="tiger-card tiger-edu-card" aria-label="Card" aria-live="polite">
      {card && <>
        <header className="tiger-edu-card-head">
          {school
            ? school.logo ? <Image src={school.logo.url} alt={`${school.institution} crest`} width={72} height={72} /> : <span className="tiger-edu-seal is-large" aria-hidden="true"><GraduationCap /></span>
            : <span className="tiger-edu-seal is-large" aria-hidden="true"><Award /></span>}
          <div>
            <p className="tiger-kicker">{school ? 'School' : 'Certification'}</p>
            <h3>{school ? school.degree : cert!.name}</h3>
            <p className="tiger-edu-card-sub">{school ? school.institution : cert!.issuer}</p>
          </div>
        </header>
        <dl className="tiger-facts">
          {facts.map((fact) => <div className="tiger-fact-row" key={fact.label}><dt>{fact.label}</dt><dd>{fact.value}</dd></div>)}
        </dl>
        {school && <p className="tiger-edu-card-note">{school.description}</p>}
      </>}
      {!card && <p className="tiger-empty">Select a school or certification to see its card.</p>}
    </section>
    <WindowStatus>{rows.length} of {cards.length} entries · {education.length} schools · {certifications.length} certifications</WindowStatus>
  </div>;
}

/* ---- Profile (System Profiler-style; opened from About › More Info) ------ */
export function ProfileApp({ onOpenApp }: { onOpenApp: OpenApp }) {
  const [pane, setPane] = useState('overview');
  return <div className="tiger-split tiger-fill">
    <SourceList label="Contents" value={pane} onChange={setPane} groups={[{ heading: 'Contents', items: [
      { id: 'overview', label: 'Overview', icon: ICON.about },
      { id: 'style', label: 'Working Style' },
      { id: 'volunteering', label: 'Volunteering', count: communityRoles.length },
      { id: 'interests', label: 'Interests', count: interests.length },
    ] }]} />
    <div className="tiger-profile">
      {pane === 'overview' && <>
        <div className="tiger-profile-intro">
          <Image src="/about/600x750.png" alt="Portrait of Josephus Kim Sarsonas" width={110} height={138} />
          <div><h3>{bio.headline}</h3><p>I’m <strong>{bio.name}</strong>, {bio.intro}</p><p>{bio.ethn}</p></div>
        </div>
        <h4>Summary</h4>
        <dl className="tiger-kv">
          <dt>Location</dt><dd>Cebu, Philippines</dd>
          <dt>Studying</dt><dd>{education[0].degree}, {education[0].institution} ({education[0].period})</dd>
          <dt>Current work</dt><dd>{currentRoles.map((r) => `${r.role}, ${r.organization.split(' — ')[0]}`).join(' · ')}</dd>
        </dl>
        <p className="tiger-actions-row">
          <button className="tiger-button" onClick={() => onOpenApp('experience')}>Experience…</button>
          <button className="tiger-button" onClick={() => onOpenApp('education')}>Education…</button>
        </p>
      </>}
      {pane === 'style' && <>
        <h4>How I work</h4>
        <ul className="tiger-principles">{principles.map(({ title, detail, icon: Icon }) => <li key={title}><Icon aria-hidden="true" /><div><strong>{title}</strong><p>{detail}</p></div></li>)}</ul>
      </>}
      {pane === 'volunteering' && <>
        <h4>Volunteering</h4>
        <ul className="tiger-volunteer">{communityRoles.map((item) => <li key={item.role}>
          {item.image && <Image src={item.image} alt={item.imageAlt} width={96} height={96} />}
          <div><strong>{item.role}</strong><p className="tiger-kicker">{item.organization} · {item.period}</p><p>{item.description}</p></div>
        </li>)}</ul>
      </>}
      {pane === 'interests' && <>
        <h4>Off the clock</h4>
        <ul className="tiger-principles">{interests.map(({ title, detail, tags, icon: Icon }) => <li key={title}><Icon aria-hidden="true" /><div><strong>{title}</strong><p>{detail}</p>{tags.length > 0 && <p>{tags.join(' · ')}</p>}</div></li>)}</ul>
      </>}
    </div>
  </div>;
}

/* ---- Contact (Mail compose window) -------------------------------------- */
type Message = z.infer<typeof formSchema>;
export function MailApp({ onDirtyChange }: { onDirtyChange: (dirty: boolean) => void }) {
  const form = useForm<Message>({ resolver: zodResolver(formSchema), defaultValues: { name: '', email: '', subject: '', message: '' } });
  const { errors, isDirty } = form.formState;
  const [pending, startTransition] = useTransition();
  const [result, setResult] = useState<{ ok: boolean; message: string } | null>(null);
  const id = useId();
  useEffect(() => onDirtyChange(isDirty), [isDirty, onDirtyChange]);
  const submit = form.handleSubmit((values) => startTransition(async () => {
    const response = await submitContactForm(values);
    if (response.success) { form.reset(); setResult({ ok: true, message: "It's in my inbox. I'll reply as soon as I can." }); }
    else setResult({ ok: false, message: response.message || 'Please try again, or email me directly.' });
  }));
  const field = (name: keyof Message, label: string, props: React.InputHTMLAttributes<HTMLInputElement>) => <div className="tiger-mail-field">
    <label htmlFor={`${id}-${name}`}>{label}</label>
    <div>
      <input id={`${id}-${name}`} {...form.register(name)} {...props} aria-invalid={Boolean(errors[name])} aria-describedby={errors[name] ? `${id}-${name}-error` : undefined} />
      {errors[name] && <span id={`${id}-${name}-error`} className="tiger-field-error">{errors[name]?.message}</span>}
    </div>
  </div>;
  return <div className="tiger-compose">
    <WindowToolbar>
      <button type="submit" form={id} className="tiger-tool-button tiger-tool-primary" disabled={pending}>
        {pending ? <Loader2 className="animate-spin" aria-hidden="true" /> : <Send aria-hidden="true" />} {pending ? 'Sending…' : 'Send'}
      </button>
    </WindowToolbar>
    <form id={id} onSubmit={submit} noValidate>
      <div className="tiger-mail-field"><span className="tiger-mail-label">To:</span><div><span className="tiger-token">Josephus Kim Sarsonas</span></div></div>
      {field('name', 'Your name:', { autoComplete: 'name', placeholder: 'Your name' })}
      {field('email', 'Reply to:', { type: 'email', autoComplete: 'email', placeholder: 'you@example.com' })}
      {field('subject', 'Subject:', { placeholder: "What it's about" })}
      <label className="sr-only" htmlFor={`${id}-message`}>Message</label>
      <textarea id={`${id}-message`} {...form.register('message')} placeholder="Tell me what you need." aria-invalid={Boolean(errors.message)} aria-describedby={errors.message ? `${id}-message-error` : undefined} />
      {errors.message && <span id={`${id}-message-error`} className="tiger-field-error tiger-field-error-body">{errors.message.message}</span>}
    </form>
    <div className="tiger-compose-foot">
      <p>Or reach me directly: {channels.map((channel, index) => <span key={channel.label}>{index > 0 && ' · '}<a href={channel.href} {...(channel.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>{channel.label}</a></span>)}</p>
      <p>Your name, email address and message are sent to my email inbox and used only to reply to you. They are not stored on this site and not shared with anyone else.</p>
    </div>
    {result && <div className="tiger-sheet-layer tiger-sheet-local">
      <div className="tiger-sheet" role="alertdialog" aria-modal="true" aria-labelledby={`${id}-result`} onKeyDown={(event) => { if (event.key === 'Escape') { event.stopPropagation(); setResult(null); } }}>
        <Image src={ICON.contact} alt="" width={48} height={48} />
        <div>
          <strong id={`${id}-result`}>{result.ok ? 'Message sent' : "That didn't go through"}</strong>
          <p>{result.message}</p>
          <div className="tiger-sheet-actions"><button className="tiger-button default" autoFocus onClick={() => setResult(null)}>OK</button></div>
        </div>
      </div>
    </div>}
    <WindowStatus>{pending ? 'Sending…' : isDirty ? 'Draft, not sent yet' : 'Replies go to sarsonasjosephuskim@gmail.com'}</WindowStatus>
  </div>;
}

/* ---- Gallery (iPhoto-style) --------------------------------------------- */
type Shot = { src: string; caption?: string; kind: string; project: Project };
const shots: Shot[] = projects.flatMap((project) => project.detail ? [
  ...project.detail.shots.desktop.map((shot) => ({ ...shot, kind: 'Desktop', project })),
  ...project.detail.shots.fullPage.map((shot) => ({ ...shot, kind: 'Full page', project })),
  ...project.detail.shots.mobile.map((shot) => ({ ...shot, kind: 'Mobile', project })),
] : []);
export function GalleryApp({ onOpenProject }: { onOpenProject: (project: Project) => void }) {
  const [album, setAlbum] = useState('library');
  const [size, setSize] = useState(150);
  const [selected, setSelected] = useState<string | null>(null);
  const [viewing, setViewing] = useState<number | null>(null);
  const viewer = useRef<HTMLDivElement>(null);
  const list = album === 'library' ? shots : shots.filter((shot) => shot.project.id === album);
  const albums = projects.filter((project) => shots.some((shot) => shot.project.id === project.id));
  useEffect(() => { if (viewing !== null) viewer.current?.focus(); }, [viewing]);
  const shot = viewing !== null ? list[viewing] : undefined;
  const step = (delta: number) => setViewing((at) => (at === null ? at : (at + delta + list.length) % list.length));
  return <div className="tiger-split tiger-fill">
    <WindowToolbar>
      {shot ? <>
        <button className="tiger-tool-button" onClick={() => setViewing(null)}>Back to Album</button>
        <div className="tiger-segmented" role="group" aria-label="Photo">
          <button aria-label="Previous photo" onClick={() => step(-1)}><ChevronLeft aria-hidden="true" /></button>
          <button aria-label="Next photo" onClick={() => step(1)}><ChevronRight aria-hidden="true" /></button>
        </div>
        <button className="tiger-tool-button" onClick={() => onOpenProject(shot.project)}>Open Case Study</button>
      </> : <label className="tiger-size">Size <input type="range" min={96} max={260} value={size} onChange={(event) => setSize(Number(event.target.value))} /></label>}
    </WindowToolbar>
    <SourceList label="Albums" value={album} onChange={(id) => { setAlbum(id); setViewing(null); setSelected(null); }} groups={[
      { heading: 'Library', items: [{ id: 'library', label: 'All Screenshots', icon: ICON.gallery, count: shots.length }] },
      { heading: 'Projects', items: albums.map((project) => ({ id: project.id, label: project.title.split(' — ')[0], count: shots.filter((s) => s.project.id === project.id).length })) },
    ]} />
    {shot ? <div ref={viewer} className="tiger-viewer" tabIndex={-1} aria-label={shot.caption ?? `${shot.project.title} screenshot`}
      onKeyDown={(event) => {
        if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') { event.preventDefault(); step(event.key === 'ArrowRight' ? 1 : -1); }
        if (event.key === 'Escape') { event.stopPropagation(); setViewing(null); }
      }}>
      <div className="tiger-viewer-image"><Image src={shot.src} alt={shot.caption ?? `${shot.project.title} screenshot`} fill sizes="800px" /></div>
      <p>{shot.caption ?? shot.project.title} · {shot.kind}</p>
    </div> : <ul className="tiger-photo-grid" style={{ '--thumb': `${size}px` } as React.CSSProperties}>
      {list.map((item, index) => <li key={item.src}>
        <button className={selected === item.src ? 'selected' : undefined} aria-label={`${item.caption ?? item.project.title}, ${item.kind}. Double-click or press Enter to view.`}
          onClick={() => setSelected(item.src)} onFocus={() => setSelected(item.src)} onDoubleClick={() => setViewing(index)}
          onKeyDown={(event) => { if (event.key === 'Enter') { event.preventDefault(); setViewing(index); } }}>
          <span><Image src={item.src} alt="" fill sizes="260px" /></span>
        </button>
      </li>)}
    </ul>}
    <WindowStatus>{shot ? `${(viewing ?? 0) + 1} of ${list.length}` : `${list.length} screenshots`}</WindowStatus>
  </div>;
}

/* ---- Notes (mini-blog) -------------------------------------------------- */
export function NotesApp({ selected, onSelect, onOpenApp, onOpenProject }: {
  selected?: string;
  onSelect: (slug: string) => void;
  onOpenApp: OpenApp;
  onOpenProject: (project: Project) => void;
}) {
  const [query, setQuery] = useState('');
  const listRef = useRef<HTMLElement>(null);
  const paneRef = useRef<HTMLDivElement>(null);
  const titleId = useId();
  const term = query.trim().toLowerCase();
  const matches = useMemo(() => [...notes].sort((a, b) => b.date.localeCompare(a.date)).filter((note) => !term || noteSearchText(note).includes(term)), [term]);
  const visible = useMemo(() => [...matches.filter((note) => note.pinned), ...matches.filter((note) => !note.pinned)], [matches]);
  const current = visible.find((note) => note.slug === selected) ?? visible[0];
  const groups = useMemo(() => {
    const pinned = visible.filter((note) => note.pinned);
    const rest = visible.filter((note) => !note.pinned);
    const dated = ['Today', 'Yesterday', 'Previous 7 Days', 'Previous 30 Days', 'Older']
      .map((heading) => ({ heading, items: rest.filter((note) => noteDateGroup(note.date) === heading) }))
      .filter((group) => group.items.length > 0);
    return [...(pinned.length ? [{ heading: 'Pinned', items: pinned }] : []), ...dated];
  }, [visible]);
  const currentGroup = groups.find((group) => group.items.some((note) => note.slug === current?.slug))?.heading;

  useEffect(() => { paneRef.current?.scrollTo({ top: 0 }); }, [current?.slug]);

  function follow(action: NoteAction) {
    if (action.kind === 'app') onOpenApp(action.id);
    else if (action.kind === 'note') onSelect(action.id);
    else {
      const project = projectById(action.id);
      if (project) onOpenProject(project);
    }
  }
  function step(delta: number) {
    const at = visible.findIndex((note) => note.slug === current?.slug);
    const next = visible[Math.min(visible.length - 1, Math.max(0, at + delta))];
    if (!next) return;
    onSelect(next.slug);
    requestAnimationFrame(() => listRef.current?.querySelector<HTMLElement>(`[data-note="${CSS.escape(next.slug)}"]`)?.focus());
  }
  function renderBlock(block: NoteBlock, index: number) {
    if (block.kind === 'paragraph') return <p key={index}>{block.text}</p>;
    if (block.kind === 'heading') return <h4 key={index}>{block.text}</h4>;
    if (block.kind === 'quote') return <blockquote key={index}>{block.text}</blockquote>;
    if (block.kind === 'image') return <figure key={index} className="tiger-notes-figure">
      <div className={`tiger-notes-figure-frame${block.portrait ? ' is-portrait' : ''}`}>
        <Image src={block.src} alt={block.alt} fill sizes="(max-width: 1024px) 100vw, 720px" style={block.position ? { objectPosition: block.position } : undefined} />
      </div>
      {block.caption && <figcaption>{block.caption}</figcaption>}
    </figure>;
    if (block.kind === 'list') return <ul key={index}>{block.items.map((item) => <li key={item}>{item}</li>)}</ul>;
    return <ul className="tiger-notes-links" key={index}>{block.items.map((link) => {
      const external = link.href;
      const action = link.action;
      const newTab = external?.startsWith('http');
      return <li key={link.label}>
        {external
          ? <a href={external} target={newTab ? '_blank' : undefined} rel={newTab ? 'noopener noreferrer' : undefined}>{link.label}<ExternalLink aria-hidden="true" /></a>
          : action && <button type="button" onClick={() => follow(action)}>{link.label}</button>}
        {link.detail && <span>{link.detail}</span>}
      </li>;
    })}</ul>;
  }

  return <div className="tiger-notes tiger-fill">
    <div className="tiger-notes-sidebar">
      <div className="tiger-notes-search"><SearchField label="Search notes" value={query} onChange={setQuery} /></div>
      <nav ref={listRef} className="tiger-notes-list" aria-label="Notes" onKeyDown={(event) => {
        if (event.key === 'ArrowDown' || event.key === 'ArrowUp') { event.preventDefault(); step(event.key === 'ArrowDown' ? 1 : -1); }
      }}>
        {groups.map((group) => <div key={group.heading} className="tiger-notes-group">
          <h3>{group.heading}</h3>
          {group.items.map((note) => {
            const active = current?.slug === note.slug;
            return <button key={note.slug} type="button" data-note={note.slug} aria-current={active ? 'true' : undefined} onClick={() => onSelect(note.slug)}>
              <span className="tiger-notes-emoji" aria-hidden="true">{note.emoji}</span>
              <span className="tiger-notes-copy">
                <strong>{note.title}</strong>
                <small>{formatNoteDate(note.date)} · {note.summary}</small>
              </span>
            </button>;
          })}
        </div>)}
        {visible.length === 0 && <p className="tiger-empty">No notes match “{query.trim()}”.</p>}
      </nav>
    </div>
    <div ref={paneRef} className="tiger-notes-pane">
      {current ? <article key={current.slug} aria-labelledby={titleId}>
        <header className="tiger-notes-head">
          <time dateTime={current.date}>{formatNoteDate(current.date)}</time>
          <h3 id={titleId}><span aria-hidden="true">{current.emoji}</span> {current.title}</h3>
        </header>
        <div className="tiger-notes-body">{current.blocks.map(renderBlock)}</div>
      </article> : <p className="tiger-empty">Nothing here matches “{query.trim()}”. Clear the search to read again.</p>}
    </div>
    <WindowStatus>{current ? `${currentGroup ?? 'Note'} · ` : ''}{visible.length} of {notes.length} notes{term ? ` matching “${query.trim()}”` : ''}</WindowStatus>
  </div>;
}

/* ---- Safari (Reading List collected from Notes) ------------------------- */
function SiteIcon({ href }: { href: string }) {
  const [failed, setFailed] = useState(false);
  if (failed) return <Globe aria-hidden="true" />;
  return <img
    src={readingFavicon(href)}
    alt=""
    width={16}
    height={16}
    loading="lazy"
    referrerPolicy="no-referrer"
    onError={() => setFailed(true)}
  />;
}

export function SafariApp() {
  const items = useMemo(() => readingList(), []);
  const sources = useMemo(() => {
    const counts = new Map<string, number>();
    for (const item of items) for (const title of item.from) counts.set(title, (counts.get(title) ?? 0) + 1);
    return [...counts].map(([title, count]) => ({ title, count }));
  }, [items]);
  const [history, setHistory] = useState<string[]>(['all']);
  const [position, setPosition] = useState(0);
  const [query, setQuery] = useState('');
  const [sidebar, setSidebar] = useState(false);
  const source = history[position];
  const visible = useMemo(() => filterReadingList(items, source, query), [items, source, query]);
  const scopedTotal = source === 'all' ? items.length : items.filter((item) => item.from.includes(source)).length;
  const term = query.trim();
  const address = `https://sephus.tech/notes${source === 'all' ? '' : `?from=${encodeURIComponent(source)}`}#reading-list`;
  function go(next: string) {
    setQuery('');
    if (next === source) return;
    const trail = [...history.slice(0, position + 1), next];
    setHistory(trail);
    setPosition(trail.length - 1);
  }
  function step(delta: number) {
    const next = position + delta;
    if (next < 0 || next >= history.length) return;
    setPosition(next);
    setQuery('');
  }
  return <div className="tiger-safari tiger-fill">
    <WindowToolbar>
      <div className="tiger-safari-nav" role="group" aria-label="History">
        <button type="button" aria-label="Back" disabled={position === 0} onClick={() => step(-1)}><ChevronLeft aria-hidden="true" /></button>
        <button type="button" aria-label="Forward" disabled={position === history.length - 1} onClick={() => step(1)}><ChevronRight aria-hidden="true" /></button>
      </div>
      <label className="tiger-address tiger-safari-url">
        <Image src={ICON.safari} alt="" width={14} height={14} />
        <span className="sr-only">Address</span>
        <input readOnly value={address} onFocus={(event) => event.currentTarget.select()} />
      </label>
      <label className="tiger-search tiger-safari-search">
        <Search aria-hidden="true" />
        <span className="sr-only">Search Reading List</span>
        <input type="search" placeholder="Search" value={query} onChange={(event) => setQuery(event.target.value)} />
      </label>
    </WindowToolbar>
    <div className="tiger-safari-bar" role="toolbar" aria-label="Bookmarks bar">
      <button type="button" className="tiger-safari-bookmarks-toggle" aria-pressed={sidebar} onClick={() => setSidebar((open) => !open)}><Bookmark aria-hidden="true" /><span>Bookmarks</span></button>
      <span className="tiger-safari-bar-sep" aria-hidden="true" />
      <button type="button" aria-current={source === 'all' ? 'true' : undefined} onClick={() => go('all')}><Image src={ICON.safari} alt="" width={14} height={14} /><span>Reading List</span><small>{items.length}</small></button>
      {sources.map((item) => <button key={item.title} type="button" aria-current={source === item.title ? 'true' : undefined} onClick={() => go(item.title)}><Folder aria-hidden="true" /><span>{item.title}</span><small>{item.count}</small></button>)}
    </div>
    <div className="tiger-safari-view">
      {sidebar && <aside className="tiger-safari-sidebar" aria-label="Bookmarks">
        <h4>Reading List</h4>
        <button type="button" aria-current={source === 'all' ? 'true' : undefined} onClick={() => go('all')}><Image src={ICON.safari} alt="" width={14} height={14} /><span>All Saved Links</span><small>{items.length}</small></button>
        {sources.map((item) => <button key={item.title} type="button" aria-current={source === item.title ? 'true' : undefined} onClick={() => go(item.title)}><Folder aria-hidden="true" /><span>{item.title}</span><small>{item.count}</small></button>)}
        <h4>Saved Links</h4>
        {visible.map((item) => <a key={item.href} href={item.href} target="_blank" rel="noopener noreferrer"><SiteIcon href={item.href} /><span>{item.label}</span></a>)}
      </aside>}
      <main className="tiger-safari-page">
        <header className="tiger-safari-page-head">
          <p className="tiger-safari-kicker">Reading List</p>
          <h3>{source === 'all' ? 'Saved Links' : `Saved from “${source}”`}</h3>
          <p>{term ? `${visible.length} of ${scopedTotal} saved link${scopedTotal === 1 ? '' : 's'} matching “${term}”` : `${visible.length} site${visible.length === 1 ? '' : 's'} collected from Notes · opens in a new tab`}</p>
        </header>
        {visible.length > 0 ? <ul className="tiger-safari-list">
          {visible.map((item) => <li key={item.href}>
            <a href={item.href} target="_blank" rel="noopener noreferrer">
              <span className="tiger-safari-site-icon" aria-hidden="true"><SiteIcon href={item.href} /></span>
              <span className="tiger-safari-copy">
                <span className="tiger-safari-title">{item.label}<ExternalLink aria-hidden="true" /></span>
                <span className="tiger-safari-host">{readingHost(item.href)}</span>
                {item.detail && <p className="tiger-safari-detail">{item.detail}</p>}
                <small className="tiger-safari-from">Saved from {item.from.join(', ')}</small>
              </span>
            </a>
          </li>)}
        </ul> : <div className="tiger-safari-empty">
          <Globe aria-hidden="true" />
          <p>No saved links match “{term}”.</p>
          <button type="button" className="tiger-tool-button" onClick={() => setQuery('')}>Clear Search</button>
        </div>}
      </main>
    </div>
    <WindowStatus>{visible.length} of {items.length} saved links{term ? ` matching “${term}”` : ''}</WindowStatus>
  </div>;
}

/* ---- Spotlight ---------------------------------------------------------- */
export type SpotlightTarget = { kind: 'app' | 'project' | 'skill' | 'role' | 'edu' | 'note'; id: string };
type Hit = { group: string; label: string; detail?: string; text: string; target: SpotlightTarget };
export function Spotlight({ apps, onPick, onClose }: { apps: { id: string; title: string }[]; onPick: (target: SpotlightTarget) => void; onClose: () => void }) {
  const [query, setQuery] = useState('');
  const [active, setActive] = useState(0);
  const id = useId();
  const index = useMemo<Hit[]>(() => [
    ...apps.map((app) => ({ group: 'Applications', label: app.title, text: app.title, target: { kind: 'app' as const, id: app.id } })),
    ...notes.map((note) => ({ group: 'Notes', label: note.title, detail: formatNoteDate(note.date), text: noteSearchText(note), target: { kind: 'note' as const, id: note.slug } })),
    ...projects.map((p) => ({ group: 'Projects', label: p.title, detail: p.categoryLabel, text: `${p.title} ${p.description} ${p.tech.join(' ')}`, target: { kind: 'project' as const, id: p.id } })),
    ...skills.map((s) => ({ group: 'Skills', label: s.title, detail: groupLabel[s.category], text: `${s.title} ${s.description}`, target: { kind: 'skill' as const, id: s.title } })),
    ...roles.map((r) => ({ group: 'Experience', label: `${r.title}, ${r.company}`, detail: r.period, text: `${r.title} ${r.company} ${r.work.join(' ')}`, target: { kind: 'role' as const, id: roleId(r) } })),
    ...cards.map((c) => ({ group: 'Education', label: c.name, text: c.name, target: { kind: 'edu' as const, id: c.id } })),
  ], [apps]);
  const term = query.trim().toLowerCase();
  const score = (hit: Hit) => (hit.label.toLowerCase().startsWith(term) ? 3 : hit.label.toLowerCase().includes(term) ? 2 : hit.text.toLowerCase().includes(term) ? 1 : 0);
  const ranked = term ? index.map((hit) => ({ hit, s: score(hit) })).filter((x) => x.s > 0) : [];
  const top = ranked.reduce<{ hit: Hit; s: number } | null>((best, x) => (!best || x.s > best.s ? x : best), null)?.hit;
  const groups = ['Applications', 'Notes', 'Projects', 'Skills', 'Experience', 'Education']
    .map((group) => ({ group, hits: ranked.filter((x) => x.hit.group === group && x.hit !== top).sort((a, b) => b.s - a.s).slice(0, 5).map((x) => x.hit) }))
    .filter((g) => g.hits.length);
  const flat = [...(top ? [top] : []), ...groups.flatMap((g) => g.hits)];
  const pick = (hit?: Hit) => { if (hit) { onPick(hit.target); onClose(); } };
  const option = (hit: Hit) => { const n = flat.indexOf(hit); return <div key={`${hit.group}-${hit.label}`} id={`${id}-${n}`} role="option" aria-selected={n === active} className={n === active ? 'active' : undefined}
    onMouseEnter={() => setActive(n)} onClick={() => pick(hit)}><span>{hit.label}</span>{hit.detail && <small>{hit.detail}</small>}</div>; };
  return <div className="tiger-spotlight" role="dialog" aria-label="Spotlight">
    <div className="tiger-spotlight-head">
      <span aria-hidden="true">Spotlight</span>
      <input autoFocus role="combobox" aria-label="Search the portfolio" aria-expanded={flat.length > 0} aria-controls={flat.length ? `${id}-list` : undefined} aria-activedescendant={flat.length ? `${id}-${active}` : undefined}
        value={query} placeholder="Projects, skills, notes…" onChange={(event) => { setQuery(event.target.value); setActive(0); }}
        onKeyDown={(event) => {
          if (event.key === 'ArrowDown' || event.key === 'ArrowUp') { event.preventDefault(); setActive((n) => (n + (event.key === 'ArrowDown' ? 1 : -1) + flat.length) % Math.max(flat.length, 1)); }
          else if (event.key === 'Enter') { event.preventDefault(); pick(flat[active]); }
          else if (event.key === 'Escape') { event.preventDefault(); event.stopPropagation(); onClose(); }
        }} />
    </div>
    {flat.length > 0 && <div id={`${id}-list`} role="listbox" aria-label="Results">
      {top && <div role="group" aria-label="Top Hit"><span className="tiger-spotlight-group" aria-hidden="true">Top Hit</span>{option(top)}</div>}
      {groups.map((g) => <div key={g.group} role="group" aria-label={g.group}><span className="tiger-spotlight-group" aria-hidden="true">{g.group}</span>{g.hits.map(option)}</div>)}
    </div>}
    <p className="tiger-spotlight-hint">{!term ? 'Type to search projects, skills, experience, education and notes.' : flat.length ? `${ranked.length} found · ↑↓ to choose, Enter to open` : 'No results.'}</p>
  </div>;
}

/* ---- Stickies ----------------------------------------------------------- */
export const stickyNotes = [
  { id: 'now', color: 'yellow', title: 'Right now', lines: currentRoles.map((r) => `${r.role}, ${r.organization.split(' — ')[0]}`), left: 34, top: 64 },
  { id: 'study', color: 'green', title: 'Studying', lines: [`${education[0].degree}, ${education[0].institution}`, education[0].facts.map((f) => `${f.label}: ${f.value}`).join(' · ')], left: 52, top: 238 },
  { id: 'tips', color: 'blue', title: 'Getting around', lines: ['Double-click a project in Projects to open its case study.', 'Press ⌘/Ctrl + Space to search everything.', 'Drag windows by the title bar; resize from the corner.'], left: 40, top: 404 },
];
export function Sticky({ note, onClose }: { note: (typeof stickyNotes)[number]; onClose: () => void }) {
  const controls = useDragControls();
  const [front, setFront] = useState(false);
  return <motion.aside className={`tiger-sticky tiger-sticky-${note.color}`} aria-label={`Note: ${note.title}`} style={{ left: note.left, top: note.top, zIndex: front ? 4 : 3 }}
    drag dragControls={controls} dragListener={false} dragMomentum={false} dragElastic={0}
    initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onPointerDown={() => setFront(true)} onBlur={() => setFront(false)}>
    <header onPointerDown={(event) => controls.start(event)}><button aria-label={`Close note ${note.title}`} onPointerDown={(e) => e.stopPropagation()} onClick={onClose} /></header>
    <strong>{note.title}</strong>
    {note.lines.map((line) => <p key={line}>{line}</p>)}
  </motion.aside>;
}

/* ---- Settings (System Preferences-style) -------------------------------- */
// Files live at /aqua/wallpapers/tiger/<collection-slug>/<name-slug>.jpg, e.g. black-white/sea-mist.jpg.
const slug = (text: string) => text.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const pictures = (folder: string, names: string[]) => names.map((name) => ({
  label: name,
  src: `/aqua/wallpapers/tiger/${slug(folder || 'aqua')}/${slug(name)}.jpg`,
}));
export const wallpaperCollections = [
  { id: 'portfolio', label: 'Portfolio Picks', items: [
    { label: 'Aqua Blue', src: '/aqua/wallpapers/aqua-blue.jpg' },
    { label: 'Blue Flow', src: '/aqua/wallpapers/flow-blue.jpg' },
    { label: 'Purple Fabric', src: '/aqua/wallpapers/purple-fabric.jpg' },
  ] },
  { id: 'aqua', label: 'Aqua', items: pictures('', ['Aqua Graphite', 'Flow 1', 'Flow 2', 'Flow 3', 'Lines Blue', 'Lines Graphite', 'Lines Moss', 'Lines Plum', 'Ripples Blue', 'Ripples Moss', 'Ripples Purple', 'Tiles Blue', 'Tiles Pine', 'Tiles Warm Grey', 'Panther Aqua Blue', 'Panther Aqua Graphite', 'Jaguar Aqua Blue', 'Jaguar Aqua Graphite', 'Classic Aqua Blue', 'Classic Aqua Graphite']) },
  { id: 'nature', label: 'Nature', items: pictures('Nature', ['Clown Fish', 'Dew Drop', 'Evening Reflections', 'Faux Fur', 'Flowing Rock', 'Gentle Rapids', 'Ladybug', 'Snowy Hills', 'Stones', 'Sweeping Current', 'Tiger', 'Tranquil Surface', 'Water', 'Zen Garden']) },
  { id: 'plants', label: 'Plants', items: pictures('Plants', ['Agave', 'Daisies', 'Dandelion Seeds', 'Dandelion', 'Leaf Curl', 'Lotus', 'Maple', 'Peony', 'Petals', 'Purple Frond']) },
  { id: 'abstract', label: 'Abstract', items: pictures('Abstract', ['Abstract 1', 'Abstract 2', 'Abstract 3', 'Abstract 4', 'Abstract 5', 'Abstract 6', 'Abstract 7', 'Abstract 8']) },
  { id: 'bw', label: 'Black & White', items: pictures('Black & White', ['Lightning', 'Mojave', 'Pier', 'Sea Mist', 'Wave']) },
];
export const allWallpapers = wallpaperCollections.flatMap((c) => c.items);

export type Prefs = {
  wallpaper: string; appearance: 'blue' | 'graphite'; dockSize: number; doubleClickMinimize: boolean;
  animationsEnabled: boolean; dockMagnificationEnabled: boolean; stickies: boolean; theme: 'light' | 'dark';
};
export function SettingsApp({ prefs, setPref, resetLayout, closedStickies, restoreStickies }: {
  prefs: Prefs; setPref: <K extends keyof Prefs>(key: K, value: Prefs[K]) => void; resetLayout: () => void; closedStickies: number; restoreStickies: () => void;
}) {
  const [pane, setPane] = useState<'desktop' | 'dock' | 'appearance'>('desktop');
  const [collection, setCollection] = useState(() => wallpaperCollections.find((c) => c.items.some((i) => i.src === prefs.wallpaper))?.id ?? 'portfolio');
  const current = allWallpapers.find((item) => item.src === prefs.wallpaper);
  const items = wallpaperCollections.find((c) => c.id === collection)?.items ?? [];
  return <div className="tiger-prefs">
    <WindowToolbar>
      <div className="tiger-pref-tabs" role="group" aria-label="Preference panes">
        {([['desktop', 'Desktop', Monitor], ['dock', 'Dock', PanelBottom], ['appearance', 'Appearance', Palette]] as const).map(([key, label, Icon]) =>
          <button key={key} aria-pressed={pane === key} onClick={() => setPane(key)}><Icon aria-hidden="true" /><span>{label}</span></button>)}
      </div>
    </WindowToolbar>
    {pane === 'desktop' && <div className="tiger-pref-desktop">
      <div className="tiger-pref-current">
        {current && <Image src={current.src} alt="" width={168} height={112} />}
        <span>{current?.label ?? 'Wallpaper'}</span>
      </div>
      <div className="tiger-split tiger-pref-pictures">
        <SourceList label="Picture collections" value={collection} onChange={setCollection} groups={[{ items: wallpaperCollections.map((c) => ({ id: c.id, label: c.label, count: c.items.length })) }]} />
        <div className="tiger-wallpapers" role="radiogroup" aria-label="Wallpaper">
          {items.map((item) => <label key={item.src} className={item.src === prefs.wallpaper ? 'selected' : undefined} title={item.label}>
            <input className="sr-only" type="radio" name="tiger-wallpaper" checked={item.src === prefs.wallpaper} onChange={() => setPref('wallpaper', item.src)} />
            <Image src={item.src} alt="" width={96} height={64} /><span>{item.label}</span>
          </label>)}
        </div>
      </div>
    </div>}
    {pane === 'dock' && <div className="tiger-pref-form">
      <label className="tiger-pref-row"><span>Dock size:</span><input type="range" min={40} max={68} value={prefs.dockSize} onChange={(e) => setPref('dockSize', Number(e.target.value))} /><small>Small – Large</small></label>
      <label className="tiger-pref-row"><span>Magnification:</span><input type="checkbox" checked={prefs.dockMagnificationEnabled} onChange={(e) => setPref('dockMagnificationEnabled', e.target.checked)} /><small>Enlarge icons under the pointer</small></label>
    </div>}
    {pane === 'appearance' && <div className="tiger-pref-form">
      <label className="tiger-pref-row"><span>Mode:</span>
        <select value={prefs.theme} onChange={(e) => setPref('theme', e.target.value as Prefs['theme'])}><option value="light">Light</option><option value="dark">Dark</option></select>
        <small>Also applies to the rest of the site</small></label>
      <label className="tiger-pref-row"><span>Appearance:</span>
        <select value={prefs.appearance} onChange={(e) => setPref('appearance', e.target.value as Prefs['appearance'])}><option value="blue">Blue</option><option value="graphite">Graphite</option></select>
        <small>For the overall look of buttons, menus and windows</small></label>
      <hr />
      <label className="tiger-pref-row"><span /><input type="checkbox" checked={prefs.doubleClickMinimize} onChange={(e) => setPref('doubleClickMinimize', e.target.checked)} /><small>Minimize when double-clicking a window title bar</small></label>
      <label className="tiger-pref-row"><span /><input type="checkbox" checked={prefs.animationsEnabled} onChange={(e) => setPref('animationsEnabled', e.target.checked)} /><small>Animate opening, minimizing and menus</small></label>
      <label className="tiger-pref-row"><span /><input type="checkbox" checked={prefs.stickies} onChange={(e) => setPref('stickies', e.target.checked)} /><small>Show Stickies on the desktop</small></label>
      <div className="tiger-pref-row"><span /><button className="tiger-button" disabled={closedStickies === 0} onClick={restoreStickies}>Restore Closed Stickies</button>
        <small>{closedStickies ? `${closedStickies} note${closedStickies === 1 ? '' : 's'} closed` : 'All notes are showing'}</small></div>
    </div>}
    <div className="tiger-pref-foot"><button className="tiger-button" onClick={resetLayout}>Reset Desktop Layout</button><span>Closes all windows and returns them to their starting places.</span></div>
  </div>;
}

/* ---- Résumé (Preview) --------------------------------------------------- */
export function ResumeApp() {
  return <div className="tiger-preview">
    <WindowToolbar>
      <a className="tiger-tool-button" href="/resume.pdf" target="_blank" rel="noopener noreferrer"><ExternalLink aria-hidden="true" /> Open PDF</a>
      <a className="tiger-tool-button" href="/resume.pdf" download><Download aria-hidden="true" /> Download</a>
    </WindowToolbar>
    <a href="/resume.pdf" target="_blank" rel="noopener noreferrer" aria-label="Open the full résumé PDF in a new tab">
      <Image src="/resume-preview.png" alt="Résumé, page one" width={460} height={595} />
    </a>
    <WindowStatus>resume.pdf · page 1</WindowStatus>
  </div>;
}
