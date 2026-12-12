/** org.slf4j.LoggerFactory — hand-written logger factory. */

import { Logger } from './Logger.js';

const cache = new Map();

export const LoggerFactory = {
  getLogger(name) {
    const key = typeof name === 'string' ? name : (name && name.name) || String(name);
    let lg = cache.get(key);
    if (!lg) { lg = new Logger(key); cache.set(key, lg); }
    return lg;
  },
  getLoggerClass(name) { return LoggerFactory.getLogger(name); },
};