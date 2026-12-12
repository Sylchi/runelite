import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../java-runtime.js';
export class QuestState {
  static IN_PROGRESS = Object.assign(new QuestState(), { __enumName: "IN_PROGRESS" });
  static NOT_STARTED = Object.assign(new QuestState(), { __enumName: "NOT_STARTED" });
  static FINISHED = Object.assign(new QuestState(), { __enumName: "FINISHED" });
  name() { return this.__enumName; }
  static values() { return [QuestState.IN_PROGRESS, QuestState.NOT_STARTED, QuestState.FINISHED]; }

  static __clinitDone = false;
  static __clinit() {
    if (QuestState.__clinitDone) return;
    QuestState.__clinitDone = true;
  }

}

