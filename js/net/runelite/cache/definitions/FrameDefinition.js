import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../java-runtime.js';
import { FramemapDefinition } from './FramemapDefinition.js';

export class FrameDefinition {
  id = 0;
  framemap;
  translator_x = 0;
  translator_y = 0;
  translator_z = 0;
  translatorCount = (-1);
  indexFrameIds = 0;
  showing;

  getId() {
    return this.id;
  }

  setId(v) {
    this.id = v;
  }

  getFramemap() {
    return this.framemap;
  }

  setFramemap(v) {
    this.framemap = v;
  }

  getTranslator_x() {
    return this.translator_x;
  }

  setTranslator_x(v) {
    this.translator_x = v;
  }

  getTranslator_y() {
    return this.translator_y;
  }

  setTranslator_y(v) {
    this.translator_y = v;
  }

  getTranslator_z() {
    return this.translator_z;
  }

  setTranslator_z(v) {
    this.translator_z = v;
  }

  getTranslatorCount() {
    return this.translatorCount;
  }

  setTranslatorCount(v) {
    this.translatorCount = v;
  }

  getIndexFrameIds() {
    return this.indexFrameIds;
  }

  setIndexFrameIds(v) {
    this.indexFrameIds = v;
  }

  isShowing() {
    return this.showing;
  }

  setShowing(v) {
    this.showing = v;
  }

  static __clinitDone = false;
  static __clinit() {
    if (FrameDefinition.__clinitDone) return;
    FrameDefinition.__clinitDone = true;
  }

}

