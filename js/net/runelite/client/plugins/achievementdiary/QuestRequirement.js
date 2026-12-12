import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { Requirement } from './Requirement.js';
import { Client } from '../../../api/Client.js';
import { Quest } from '../../../api/Quest.js';
import { QuestState } from '../../../api/QuestState.js';

export class QuestRequirement {
  quest;
  started;

  getQuest() {
    return this.quest;
  }

  setQuest(v) {
    this.quest = v;
  }

  isStarted() {
    return this.started;
  }

  setStarted(v) {
    this.started = v;
  }

  static __ctorParams = {
    1: [{ type: "Quest", ctor: () => Quest }],
  };

  __chain2(a0, a1) {
    this.quest = a0;
    if (typeof a0 === 'function') a0.test = a0;
    this.started = a1;
    if (typeof a1 === 'function') a1.test = a1;
  }

  constructor(quest) {
    this.__chain2(quest, false);
  }

  static __clinitDone = false;
  static __clinit() {
    if (QuestRequirement.__clinitDone) return;
    QuestRequirement.__clinitDone = true;
  }

  toString() {
    if (this.started)
    {
      return ("Started " + this.quest.getName());
    }
    return this.quest.getName();
  }

  satisfiesRequirement(client) {
    let questState = this.quest.getState(client);
    if (this.started)
    {
      return (questState != QuestState.NOT_STARTED);
    }
    return (questState == QuestState.FINISHED);
  }

}

