/** com.formdev.flatlaf.ui.FlatUIUtils — rounding helper subset. */
export const FlatUIUtils = {
  round(value) { return Math.round(value); },
  round2(value) { return Math.round(value); },
  getInsets(component) { return { top: 0, left: 0, bottom: 0, right: 0 }; },
  isOpaque(component) { return true; },
  runWithoutPacking() {},
};
export default FlatUIUtils;
