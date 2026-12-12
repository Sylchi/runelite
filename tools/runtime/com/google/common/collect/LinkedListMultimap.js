/** com.google.common.collect.LinkedListMultimap — hand-written multimap.
 *  Functionally identical to ArrayListMultimap for the ported code's needs. */

import { ArrayListMultimap } from './ArrayListMultimap.js';

export class LinkedListMultimap extends ArrayListMultimap {
  static create() { return new LinkedListMultimap(); }
  static createOrdered() { return new LinkedListMultimap(); }
}