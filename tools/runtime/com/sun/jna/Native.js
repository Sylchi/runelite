/** com.sun.jna.Native — hand-written stub. */
export const Native = {
  LOAD_LIBRARY: { value: 0 },
  LOAD_LIBRARY_IN_DEFAULT_PATHS: { value: 1 },
  SEARCH_PATH: { value: 2 },
  SEARCH_PATH_FIRST: { value: 3 },
  DELEGATE: { value: 4 },
  loadedLibraryNames: [],
  loadLibrary(name, cls) { throw new Error('native library not available: ' + name); },
};
