// Pure state machine for the Dashboard Calculator widget (immediate-execution, like the Tiger widget).
export type CalcOp = '+' | '−' | '×' | '÷';
export type CalcKey = CalcOp | '=' | '.' | 'C' | 'mc' | 'm+' | 'm-' | 'mr' | `${0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9}`;
export type CalcState = { display: string; acc: number | null; op: CalcOp | null; fresh: boolean; memory: number };

export const CALC_START: CalcState = { display: '0', acc: null, op: null, fresh: true, memory: 0 };
const MAX_DIGITS = 12;

function format(value: number) {
  if (!Number.isFinite(value)) return 'Error';
  const text = String(Number(value.toPrecision(MAX_DIGITS)));
  return text.replace('-', '').replace('.', '').length > MAX_DIGITS ? value.toExponential(6) : text;
}
function apply(a: number, op: CalcOp, b: number) {
  if (op === '+') return a + b;
  if (op === '−') return a - b;
  if (op === '×') return a * b;
  return a / b; // ÷ 0 gives Infinity, which format() shows as Error
}

export function calc(state: CalcState, key: CalcKey): CalcState {
  const error = state.display === 'Error';
  if (key === 'C') return { ...CALC_START, memory: state.memory };
  if (error) return state; // only Clear recovers from an error
  const current = Number(state.display);
  if (/^\d$/.test(key)) {
    if (state.fresh || state.display === '0') return { ...state, display: key, fresh: false };
    if (state.display.replace(/[-.]/g, '').length >= MAX_DIGITS) return state;
    return { ...state, display: state.display + key };
  }
  if (key === '.') {
    if (state.fresh) return { ...state, display: '0.', fresh: false };
    return state.display.includes('.') ? state : { ...state, display: state.display + '.' };
  }
  if (key === 'mc') return { ...state, memory: 0 };
  if (key === 'm+') return { ...state, memory: state.memory + current, fresh: true };
  if (key === 'm-') return { ...state, memory: state.memory - current, fresh: true };
  if (key === 'mr') return { ...state, display: format(state.memory), fresh: true };
  const result = state.acc !== null && state.op && !state.fresh ? apply(state.acc, state.op, current) : current;
  const display = format(result);
  if (key === '=') return { ...state, display, acc: null, op: null, fresh: true };
  // An operator pressed twice in a row just replaces the pending one.
  return { ...state, display, acc: display === 'Error' ? null : result, op: key as CalcOp, fresh: true };
}
