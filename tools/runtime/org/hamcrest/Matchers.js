/** org.hamcrest.Matchers — re-exports of CoreMatchers. */
import * as CM from "./CoreMatchers.js";

export const equalTo = CM.equalTo;
export const sameInstance = CM.sameInstance;
export const notNullValue = CM.notNullValue;
export const nullValue = CM.nullValue;
export const not = CM.not;
export const instanceOf = CM.instanceOf;
export const anything = CM.anything;
export const is = CM.is;
export const contains = CM.contains;
export const containsString = CM.containsString;
export const startsWith = CM.startsWith;
export const endsWith = CM.endsWith;
export const hasItem = CM.hasItem;
export const hasItems = CM.hasItems;
export const hasSize = CM.hasSize;
export const containsInAnyOrder = CM.containsInAnyOrder;
export const empty = CM.empty;
export const anEmptyCollection = CM.anEmptyCollection;
export const hasEntry = CM.hasEntry;
export const hasKey = CM.hasKey;
export const hasValue = CM.hasValue;
export const iterableWithSize = CM.iterableWithSize;
export const anyOf = CM.anyOf;
export const allOf = CM.allOf;
export const greaterThan = CM.greaterThan;
export const lessThan = CM.lessThan;
export const greaterThanOrEqualTo = CM.greaterThanOrEqualTo;
export const lessThanOrEqualTo = CM.lessThanOrEqualTo;
export const closeTo = CM.closeTo;
export const arrayContaining = CM.arrayContaining;
export const emptyArray = CM.emptyArray;
export const hasItemInArray = CM.hasItemInArray;

export const Matchers = CM;
export default CM;
