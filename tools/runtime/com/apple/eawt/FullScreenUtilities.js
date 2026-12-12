/** com.apple.eawt.FullScreenUtilities — no-op registration. */
export const FullScreenUtilities = {
  setWindowParamsCanZoom() {},
  setWindowParamsCanBeFullScreen() {},
  setWindowParamsCanResizeMovableByWindowBackground() {},
  addFullScreenListenerTo() {},
  removeFullScreenListenerFrom() {},
  canWindowEnterFullScreen() { return false; },
};
export default FullScreenUtilities;
