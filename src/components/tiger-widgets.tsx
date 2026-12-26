"use client";

import { useEffect, useRef, useState } from 'react';
import { motion, useMotionValue } from 'framer-motion';
import { ChevronLeft, ChevronRight, Cloud, CloudDrizzle, CloudFog, CloudLightning, CloudRain, CloudSnow, CloudSun, Moon, Music, Pause, Play, RotateCw, SkipBack, SkipForward, Sun, X } from 'lucide-react';
import { calc, CALC_START, type CalcKey } from '@/lib/calculator';
import { cebuClock } from '@/lib/clock';

/* Tiger-style widgets that float on the desktop, below windows, like the Stickies. */
export const WIDGETS = [
  { id: 'calendar', label: 'Calendar', x: 0.56, y: 0.06 },
  { id: 'clock', label: 'World Clock', x: 0.77, y: 0.06 },
  { id: 'calculator', label: 'Calculator', x: 0.79, y: 0.47 },
  { id: 'weather', label: 'Weather', x: 0.56, y: 0.74 },
  { id: 'music', label: 'On Repeat', x: 0.56, y: 0.39 },
] as const;
export type WidgetId = (typeof WIDGETS)[number]['id'];
export type PlacedWidget = { id: WidgetId; x: number; y: number }; // x/y are fractions of the screen so layouts survive resizes
const STORE = 'sephus-widgets';

export const defaultWidget = (id: WidgetId): PlacedWidget => { const w = WIDGETS.find((d) => d.id === id)!; return { id, x: w.x, y: w.y }; };
export function readWidgets(): PlacedWidget[] {
  try {
    const raw = JSON.parse(localStorage.getItem(STORE) ?? 'null');
    if (!Array.isArray(raw)) throw new Error('no layout');
    return raw.filter((w): w is PlacedWidget => WIDGETS.some((d) => d.id === w?.id) && Number.isFinite(w.x) && Number.isFinite(w.y))
      .map((w) => ({ id: w.id, x: Math.min(0.95, Math.max(0, w.x)), y: Math.min(0.9, Math.max(0, w.y)) }));
  } catch { return WIDGETS.map((w) => defaultWidget(w.id)); }
}
export const saveWidgets = (list: PlacedWidget[]) => localStorage.setItem(STORE, JSON.stringify(list));

export function DesktopWidgets({ widgets, onChange }: { widgets: PlacedWidget[]; onChange: (next: PlacedWidget[]) => void }) {
  const layer = useRef<HTMLDivElement>(null);
  const [front, setFront] = useState<WidgetId | null>(null);
  return <div ref={layer} className="tiger-widgets">
    {widgets.map((w) => <Widget key={w.id} placed={w} bounds={layer} front={front === w.id} onFront={() => setFront(w.id)}
      onClose={() => onChange(widgets.filter((item) => item.id !== w.id))}
      onMove={(x, y) => onChange(widgets.map((item) => (item.id === w.id ? { ...item, x, y } : item)))} />)}
  </div>;
}

function Widget({ placed, bounds, front, onFront, onClose, onMove }: {
  placed: PlacedWidget; bounds: React.RefObject<HTMLDivElement | null>; front: boolean; onFront: () => void; onClose: () => void; onMove: (x: number, y: number) => void;
}) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const label = WIDGETS.find((w) => w.id === placed.id)!.label;
  return <motion.section className={`tiger-widget tiger-widget-${placed.id}`} aria-label={`${label} widget`}
    style={{ left: `${placed.x * 100}%`, top: `${placed.y * 100}%`, x, y, zIndex: front ? 2 : 1 }}
    initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} onPointerDownCapture={onFront}
    drag dragMomentum={false} dragElastic={0} dragConstraints={bounds}
    onDragEnd={(_, info) => {
      const el = bounds.current; if (!el) return;
      onMove(placed.x + info.offset.x / el.clientWidth, placed.y + info.offset.y / el.clientHeight);
      x.set(0); y.set(0);
    }}>
    <button className="tiger-widget-close" aria-label={`Close ${label} widget`} onPointerDown={(e) => e.stopPropagation()} onClick={onClose}><X aria-hidden="true" /></button>
    {placed.id === 'calculator' ? <Calculator /> : placed.id === 'calendar' ? <CalendarWidget /> : placed.id === 'weather' ? <Weather /> : placed.id === 'clock' ? <WorldClockWidget /> : <MusicWidget />}
  </motion.section>;
}
const CALC_KEYS: CalcKey[] = ['mc', 'm+', 'm-', 'mr', 'C', '÷', '×', '−', '7', '8', '9', '+', '4', '5', '6', '1', '2', '3', '=', '0', '.'];
const KEY_NAMES: Partial<Record<CalcKey, string>> = { '−': 'minus', '×': 'times', '÷': 'divide', '+': 'plus', '=': 'equals', C: 'clear', mc: 'memory clear', 'm+': 'memory add', 'm-': 'memory subtract', mr: 'memory recall', '.': 'decimal point' };
const KEYMAP: Record<string, CalcKey> = { '+': '+', '-': '−', '*': '×', x: '×', '/': '÷', '=': '=', Enter: '=', '.': '.', ',': '.', c: 'C', Delete: 'C', Backspace: 'C' };
function Calculator() {
  const [state, setState] = useState(CALC_START);
  const press = (key: CalcKey) => setState((s) => calc(s, key));
  return <div className="tiger-calc" onKeyDown={(event) => {
    const key = /^\d$/.test(event.key) ? (event.key as CalcKey) : KEYMAP[event.key];
    if (key) { event.preventDefault(); press(key); }
  }}>
    <output className="tiger-calc-lcd" aria-live="polite" aria-label="Result">{state.memory !== 0 && <small aria-hidden="true">M</small>}{state.display}</output>
    <div className="tiger-calc-keys" onPointerDown={(e) => e.stopPropagation()}>
      {CALC_KEYS.map((key) => <button key={key} aria-label={KEY_NAMES[key]} onClick={() => press(key)}
        className={`${key.startsWith('m') ? 'k-mem' : /\d|\./.test(key) ? 'k-num' : 'k-op'} ${key === '0' ? 'wide' : ''} ${key === '+' || key === '=' ? 'tall' : ''}`}>{key}</button>)}
    </div>
  </div>;
}

/* ---- Calendar ----------------------------------------------------------- */
function CalendarWidget() {
  const [today, setToday] = useState<Date | null>(null);
  const [offset, setOffset] = useState(0);
  useEffect(() => { setToday(new Date()); const t = setInterval(() => setToday(new Date()), 60_000); return () => clearInterval(t); }, []);
  if (!today) return <div className="tiger-cal" />;
  const month = new Date(today.getFullYear(), today.getMonth() + offset, 1);
  const lead = month.getDay();
  const days = new Date(month.getFullYear(), month.getMonth() + 1, 0).getDate();
  const isThisMonth = offset === 0;
  const fmt = (o: Intl.DateTimeFormatOptions, d = today) => d.toLocaleDateString([], o);
  return <div className="tiger-cal">
    <button className="tiger-cal-page" aria-label={`Today is ${fmt({ dateStyle: 'full' })}. Show this month`} onClick={() => setOffset(0)}>
      <span className="tiger-cal-rings" aria-hidden="true" />
      <span className="tiger-cal-day">{fmt({ weekday: 'short' })}</span>
      <span className="tiger-cal-month">{fmt({ month: 'short' }).toUpperCase()}</span>
      <strong className="tiger-cal-date">{today.getDate()}</strong>
    </button>
    <div className="tiger-cal-grid-wrap">
      <div className="tiger-cal-nav">
        <button aria-label="Previous month" onClick={() => setOffset((o) => o - 1)}><ChevronLeft aria-hidden="true" /></button>
        <span aria-live="polite">{fmt({ month: 'long', year: 'numeric' }, month)}</span>
        <button aria-label="Next month" onClick={() => setOffset((o) => o + 1)}><ChevronRight aria-hidden="true" /></button>
      </div>
      <table className="tiger-cal-grid">
        <thead><tr>{['S', 'M', 'T', 'W', 'T', 'F', 'S'].map((d, i) => <th key={i} scope="col" abbr={['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'][i]}>{d}</th>)}</tr></thead>
        <tbody>{Array.from({ length: Math.ceil((lead + days) / 7) }, (_, row) => <tr key={row}>
          {Array.from({ length: 7 }, (_, col) => { const n = row * 7 + col - lead + 1; const valid = n > 0 && n <= days;
            return <td key={col} className={valid && isThisMonth && n === today.getDate() ? 'is-today' : undefined} aria-current={valid && isThisMonth && n === today.getDate() ? 'date' : undefined}>{valid ? n : ''}</td>; })}
        </tr>)}</tbody>
      </table>
    </div>
  </div>;
}

/* ---- Weather (Open-Meteo, no key needed) -------------------------------- */
const PLACE = { name: 'Cebu City', lat: 10.3157, lon: 123.8854 };
type Reading = { temp: number; high: number; low: number; code: number; day: boolean };
function describe(code: number, day: boolean): { text: string; Icon: typeof Sun } {
  if (code === 0) return { text: 'Clear', Icon: day ? Sun : Moon };
  if (code <= 2) return { text: 'Partly cloudy', Icon: day ? CloudSun : Cloud };
  if (code === 3) return { text: 'Cloudy', Icon: Cloud };
  if (code <= 48) return { text: 'Fog', Icon: CloudFog };
  if (code <= 57) return { text: 'Drizzle', Icon: CloudDrizzle };
  if (code <= 67 || (code >= 80 && code <= 82)) return { text: 'Rain', Icon: CloudRain };
  if (code <= 77 || code === 85 || code === 86) return { text: 'Snow', Icon: CloudSnow };
  return { text: 'Thunderstorm', Icon: CloudLightning };
}
function Weather() {
  const [reading, setReading] = useState<Reading | 'loading' | 'error'>('loading');
  const [fahrenheit, setFahrenheit] = useState(false);
  const [attempt, setAttempt] = useState(0);
  useEffect(() => {
    const ctrl = new AbortController();
    setReading('loading');
    fetch(`https://api.open-meteo.com/v1/forecast?latitude=${PLACE.lat}&longitude=${PLACE.lon}&current=temperature_2m,weather_code,is_day&daily=temperature_2m_max,temperature_2m_min&forecast_days=1&timezone=auto`, { signal: ctrl.signal })
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error(String(r.status)))))
      .then((d) => {
        const next = { temp: d.current.temperature_2m, high: d.daily.temperature_2m_max[0], low: d.daily.temperature_2m_min[0], code: d.current.weather_code, day: d.current.is_day === 1 };
        if (![next.temp, next.high, next.low, next.code].every(Number.isFinite)) throw new Error('bad data');
        setReading(next);
      })
      .catch((e) => { if (e?.name !== 'AbortError') setReading('error'); });
    return () => ctrl.abort();
  }, [attempt]);
  const t = (c: number) => `${Math.round(fahrenheit ? c * 9 / 5 + 32 : c)}°`;
  if (reading === 'loading' || reading === 'error') return <div className="tiger-weather">
    <div className="tiger-weather-place"><strong>{PLACE.name}</strong></div>
    <span className="tiger-weather-msg" role="status">{reading === 'loading' ? 'Loading…' : 'Weather unavailable'}</span>
    {reading === 'error' && <button className="tiger-weather-retry" aria-label="Retry loading weather" onClick={() => setAttempt((a) => a + 1)}><RotateCw aria-hidden="true" /></button>}
  </div>;
  const { text, Icon } = describe(reading.code, reading.day);
  return <div className="tiger-weather">
    <div className="tiger-weather-place"><small>H: {t(reading.high)}</small><strong>{PLACE.name}</strong><small>L: {t(reading.low)}</small></div>
    <Icon className={`tiger-weather-icon ${reading.code === 0 && reading.day ? 'is-sun' : ''}`} aria-label={text} role="img" />
    <button className="tiger-weather-temp" aria-label={`${t(reading.temp)} ${fahrenheit ? 'Fahrenheit' : 'Celsius'}, ${text}. Switch to ${fahrenheit ? 'Celsius' : 'Fahrenheit'}`}
      onPointerDown={(e) => e.stopPropagation()} onClick={() => setFahrenheit((f) => !f)}>{t(reading.temp)}</button>
    {/* Open-Meteo data is CC BY 4.0 and needs a visible credit. */}
    <a className="tiger-weather-credit" href="https://open-meteo.com/" target="_blank" rel="noopener noreferrer" onPointerDown={(e) => e.stopPropagation()}>Weather data by Open-Meteo</a>
  </div>;
}

/* ---- World Clock -------------------------------------------------------- */
function WorldClockWidget() {
  const [now, setNow] = useState<Date | null>(null);
  useEffect(() => { setNow(new Date()); const t = setInterval(() => setNow(new Date()), 1000); return () => clearInterval(t); }, []);
  if (!now) return <div className="tiger-clock" />;
  const clock = cebuClock(now);
  const seconds = clock.second;
  const minutes = clock.minute + seconds / 60;
  const hours = (clock.hour % 12) + minutes / 60;
  const time = clock.time;
  const date = clock.date;
  return <div className="tiger-clock">
    <div className="tiger-clock-dial" aria-hidden="true">
      <svg viewBox="0 0 100 100">
        <circle cx="50" cy="50" r="47" className="tiger-clock-face" />
        {Array.from({ length: 12 }, (_, i) => <line key={i} x1="50" y1="6" x2="50" y2={i % 3 === 0 ? 14 : 10} className="tiger-clock-tick" transform={`rotate(${i * 30} 50 50)`} />)}
        <line x1="50" y1="50" x2="50" y2="27" className="tiger-clock-hand is-hour" transform={`rotate(${hours * 30} 50 50)`} />
        <line x1="50" y1="50" x2="50" y2="17" className="tiger-clock-hand is-minute" transform={`rotate(${minutes * 6} 50 50)`} />
        <line x1="50" y1="55" x2="50" y2="14" className="tiger-clock-hand is-second" transform={`rotate(${seconds * 6} 50 50)`} />
        <circle cx="50" cy="50" r="3.5" className="tiger-clock-pin" />
      </svg>
    </div>
    <div className="tiger-clock-info">
      <strong>Cebu</strong>
      <span className="tiger-clock-time">{time}</span>
      <small>{date}</small>
    </div>
  </div>;
}

/* ---- On Repeat (music) -------------------------------------------------- */
const TRACKS = [
  { title: 'Let It Happen', artist: 'Tame Impala' },
  { title: 'Hinahanap-Hanap Kita', artist: 'Rivermaya' },
  { title: 'Ang Huling El Bimbo', artist: 'Eraserheads' },
  { title: 'Best Part', artist: 'Daniel Caesar & H.E.R.' },
  { title: 'Show Me How', artist: 'Men I Trust' },
];
function MusicWidget() {
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const track = TRACKS[index];
  const step = (delta: number) => setIndex((i) => (i + delta + TRACKS.length) % TRACKS.length);
  return <div className="tiger-music">
    <div className="tiger-music-art" aria-hidden="true"><Music /></div>
    <div className="tiger-music-info">
      <small>On Repeat</small>
      <strong>{track.title}</strong>
      <span>{track.artist}</span>
    </div>
    <div className="tiger-music-controls" onPointerDown={(e) => e.stopPropagation()}>
      <button aria-label="Previous track" onClick={() => step(-1)}><SkipBack aria-hidden="true" /></button>
      <button aria-label={playing ? 'Pause' : 'Play'} aria-pressed={playing} onClick={() => setPlaying((p) => !p)}>{playing ? <Pause aria-hidden="true" /> : <Play aria-hidden="true" />}</button>
      <button aria-label="Next track" onClick={() => step(1)}><SkipForward aria-hidden="true" /></button>
    </div>
  </div>;
}