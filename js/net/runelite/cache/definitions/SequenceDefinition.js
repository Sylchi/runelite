import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../java-runtime.js';
import { ArrayListMultimap } from '../../../../../tools/runtime/com/google/common/collect/ArrayListMultimap.js';
import { Multimap } from '../../../../../tools/runtime/com/google/common/collect/Multimap.js';
import { String } from '../../../../../tools/runtime/java/lang/String.js';

export class SequenceDefinition {
  id = 0;
  debugName;
  frameIDs = 0;
  chatFrameIds = 0;
  frameLengths = 0;
  frameStep = (-1);
  verticalOffset = 0;
  interleaveLeave = 0;
  stretches = false;
  forcedPriority = 5;
  leftHandItem = (-1);
  rightHandItem = (-1);
  maxLoops = 99;
  precedenceAnimating = (-1);
  priority = (-1);
  replyMode = 2;
  animMayaID = (-1);
  frameSounds = ArrayListMultimap.create();
  animMayaStart = 0;
  animMayaEnd = 0;
  animMayaMasks;
  soundsCrossWorldView;

  getId() {
    return this.id;
  }

  setId(v) {
    this.id = v;
  }

  getDebugName() {
    return this.debugName;
  }

  setDebugName(v) {
    this.debugName = v;
  }

  getFrameIDs() {
    return this.frameIDs;
  }

  setFrameIDs(v) {
    this.frameIDs = v;
  }

  getChatFrameIds() {
    return this.chatFrameIds;
  }

  setChatFrameIds(v) {
    this.chatFrameIds = v;
  }

  getFrameLengths() {
    return this.frameLengths;
  }

  setFrameLengths(v) {
    this.frameLengths = v;
  }

  getFrameStep() {
    return this.frameStep;
  }

  setFrameStep(v) {
    this.frameStep = v;
  }

  getVerticalOffset() {
    return this.verticalOffset;
  }

  setVerticalOffset(v) {
    this.verticalOffset = v;
  }

  getInterleaveLeave() {
    return this.interleaveLeave;
  }

  setInterleaveLeave(v) {
    this.interleaveLeave = v;
  }

  isStretches() {
    return this.stretches;
  }

  setStretches(v) {
    this.stretches = v;
  }

  getForcedPriority() {
    return this.forcedPriority;
  }

  setForcedPriority(v) {
    this.forcedPriority = v;
  }

  getLeftHandItem() {
    return this.leftHandItem;
  }

  setLeftHandItem(v) {
    this.leftHandItem = v;
  }

  getRightHandItem() {
    return this.rightHandItem;
  }

  setRightHandItem(v) {
    this.rightHandItem = v;
  }

  getMaxLoops() {
    return this.maxLoops;
  }

  setMaxLoops(v) {
    this.maxLoops = v;
  }

  getPrecedenceAnimating() {
    return this.precedenceAnimating;
  }

  setPrecedenceAnimating(v) {
    this.precedenceAnimating = v;
  }

  getPriority() {
    return this.priority;
  }

  setPriority(v) {
    this.priority = v;
  }

  getReplyMode() {
    return this.replyMode;
  }

  setReplyMode(v) {
    this.replyMode = v;
  }

  getAnimMayaID() {
    return this.animMayaID;
  }

  setAnimMayaID(v) {
    this.animMayaID = v;
  }

  getFrameSounds() {
    return this.frameSounds;
  }

  setFrameSounds(v) {
    this.frameSounds = v;
  }

  getAnimMayaStart() {
    return this.animMayaStart;
  }

  setAnimMayaStart(v) {
    this.animMayaStart = v;
  }

  getAnimMayaEnd() {
    return this.animMayaEnd;
  }

  setAnimMayaEnd(v) {
    this.animMayaEnd = v;
  }

  getAnimMayaMasks() {
    return this.animMayaMasks;
  }

  setAnimMayaMasks(v) {
    this.animMayaMasks = v;
  }

  isSoundsCrossWorldView() {
    return this.soundsCrossWorldView;
  }

  setSoundsCrossWorldView(v) {
    this.soundsCrossWorldView = v;
  }

  static __clinitDone = false;
  static __clinit() {
    if (SequenceDefinition.__clinitDone) return;
    SequenceDefinition.__clinitDone = true;
  }

}


export class Sound {
  id = 0;
  loops = 0;
  location = 0;
  retain = 0;
  weight = 0;

  static __clinitDone = false;
  static __clinit() {
    if (Sound.__clinitDone) return;
    Sound.__clinitDone = true;
  }

}

