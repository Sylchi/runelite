/** com.apple.eawt.FullScreenAdapter — macOS-only base; no-op on this port. */
export class FullScreenAdapter {
  constructor(frame) { this.frame = frame; }
  windowWillEnterFullScreen() {}
  windowWillExitFullScreen() {}
  windowDidEnterFullScreen() {}
  windowDidExitFullScreen() {}
  windowDidChangeScreen() {}
  windowDidChangeScreenProfile() {}
  preferredScreenRectForFrame(frame) { return null; }
}
export default FullScreenAdapter;
