/** com.formdev.flatlaf.ui.FlatStylingSupport — style parsing subset. */
export const FlatStylingSupport = {
  parseStyle(styleString) {
    const out = {};
    for (const part of String(styleString || '').split(';')) {
      const i = part.indexOf('=');
      if (i > 0) out[part.slice(0, i).trim()] = part.slice(i + 1).trim();
    }
    return out;
  },
  parseStyleOld() { return {}; },
};
export default FlatStylingSupport;
