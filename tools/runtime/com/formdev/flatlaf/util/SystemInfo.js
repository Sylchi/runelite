/** com.formdev.flatlaf.util.SystemInfo — OS detection subset. */
const os = (globalThis.process && globalThis.process.env && globalThis.process.env.OS) || '';
export const SystemInfo = {
  isMac: () => os === 'Darwin',
  isWindows: () => os === 'Windows_NT',
  isLinux: () => os === 'Linux',
  isMacFullWindowContentSupported: () => false,
  isQt: () => false,
  isGTK: () => false,
  isJava7: () => true,
  isJava8: () => true,
  isWindows10orHigher: () => false,
};
export default SystemInfo;
