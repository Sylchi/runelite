/** net.runelite.http.api.RuneLiteAPI — shared HTTP client constants. */
export const RUNELITE_AUTH = 'X-RuneLite';
export const RUNELITE_VERSION = 'X-RuneLite-Version';
export const RUNELITE_COMMIT = 'X-RuneLite-Commit';
export const CLIENT = 'client';

/** Minimal Gson stand-in for the ported tests. */
export const GSON = {
  toJson: (o) => JSON.stringify(o),
  fromJson: (s, type) => JSON.parse(s),
  getAdapter: () => null,
};

/** Minimal JSON stand-in. */
export const JSON$ = {
  toJson: (o) => JSON.stringify(o),
  fromJson: (s) => JSON.parse(s),
};

export class RuneLiteAPI {
  static get RUNELITE_AUTH() { return RUNELITE_AUTH; }
  static get GSON() { return GSON; }
  static get JSON() { return JSON$; }
  static get CLIENT() { return CLIENT; }
}
export default RuneLiteAPI;

export const JSON = JSON$;
