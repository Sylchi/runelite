/** java.lang.Math — hand-written; delegates to the JS global Math and adds the
 *  methods JS lacks (toRadians, toDegrees, log10, log1p, expm1, ...). */
const M = globalThis.Math;
const arith = () => Object.assign(new Error('overflow'), { name: 'ArithmeticException' });
export const Math = Object.assign(Object.create(M), {
  toRadians(a) { return a * (M.PI / 180); },
  toDegrees(a) { return a * (180 / M.PI); },
  log10(a) { return M.log(a) / M.LN10; },
  log1p(a) { return M.log(1 + a); },
  expm1(a) { return M.expm1 ? M.expm1(a) : M.exp(a) - 1; },
  signum(a) { return M.sign ? M.sign(a) : (a > 0 ? 1 : a < 0 ? -1 : a === 0 ? a : NaN); },
  nextAfter(a, b) { return b; },
  copySign(a, b) { return M.sign(b) < 0 ? -M.abs(a) : M.abs(a); },
  getExponent(a) { return a === 0 ? -1023 : Math.floor(M.log2(M.abs(a))); },
  hypot(a, b) { return M.hypot ? M.hypot(a, b) : M.sqrt(a * a + b * b); },
  round(a) { return M.round(a); },
  ceil(a) { return M.ceil(a); },
  floor(a) { return M.floor(a); },
  sqrt(a) { return M.sqrt(a); },
  floorMod(a, b) { return ((a % b) + b) % b; },
  floorDiv(a, b) { return M.floor(a / b); },
  abs(a) { return M.abs(a); },
  min(...args) { return args.length === 2 ? M.min(args[0], args[1]) : M.min(...args); },
  max(...args) { return args.length === 2 ? M.max(args[0], args[1]) : M.max(...args); },
  pow(a, b) { return M.pow(a, b); },
  addExact(a, b) { const r = a + b; if (!M.isFinite(r)) throw arith(); return r; },
  subtractExact(a, b) { const r = a - b; if (!M.isFinite(r)) throw arith(); return r; },
  multiplyExact(a, b) { const r = a * b; if (!M.isFinite(r)) throw arith(); return r; },
  negateExact(a) { return -a; },
  incrementExact(a) { return a + 1; },
  decrementExact(a) { return a - 1; },
});
export default Math;

export const floorMod = Math.floorMod;
export const floorDiv = Math.floorDiv;
export const min = Math.min;
