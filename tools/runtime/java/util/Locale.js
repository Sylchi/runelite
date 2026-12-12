/** java.util.Locale — language/country tag stand-in. */
export class Locale {
  constructor(lang = '', country = '') {
    this.lang = lang; this.country = country;
  }
  static forLanguageTag(tag) {
    const [lang, country] = String(tag).split(/[-_]/);
    return new Locale(lang, country || '');
  }
  getLanguage() { return this.lang; }
  getCountry() { return this.country; }
  toString() { return this.country ? `${this.lang}_${this.country}` : this.lang; }
}
Locale.ENGLISH = new Locale('en', '');
Locale.US = new Locale('en', 'US');
Locale.UK = new Locale('en', 'GB');
Locale.ROOT = new Locale('', '');
Locale.setDefault = (l) => { Locale.__default = l; };
Locale.getDefault = () => Locale.__default || Locale.US;
export default Locale;
