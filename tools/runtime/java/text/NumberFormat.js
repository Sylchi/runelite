/** java.text.NumberFormat — minimal: format/parse integers and decimals. */
export class NumberFormat {
  constructor(opts = {}) {
    this.decimals = opts.decimals ?? 0;
    this.grouping = !!opts.grouping;
  }
  static getInstance(locale, opts) { return new NumberFormat(opts || {}); }
  static getIntegerInstance(locale) { return new NumberFormat({ grouping: true }); }
  format(n) {
    let s;
    if (this.decimals > 0) s = Number(n).toFixed(this.decimals);
    else s = String(Math.trunc(Number(n)));
    if (this.grouping) {
      const [i, f] = s.split('.');
      const g = i.replace(/\B(?=(\d{3})+(?!\d))/g, ',');
      s = f ? g + '.' + f : g;
    }
    return s;
  }
  parse(s) { return parseFloat(String(s).replace(/,/g, '')); }
}
export default NumberFormat;
