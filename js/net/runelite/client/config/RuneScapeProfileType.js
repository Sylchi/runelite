import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../java-runtime.js';
import { Client } from '../../api/Client.js';

export class RuneScapeProfileType {
  static STANDARD = Object.assign(new RuneScapeProfileType(), { __enumName: "STANDARD" });
  static BETA = Object.assign(new RuneScapeProfileType(), { __enumName: "BETA" });
  static QUEST_SPEEDRUNNING = Object.assign(new RuneScapeProfileType(), { __enumName: "QUEST_SPEEDRUNNING" });
  static DEADMAN = Object.assign(new RuneScapeProfileType(), { __enumName: "DEADMAN" });
  static PVP_ARENA = Object.assign(new RuneScapeProfileType(), { __enumName: "PVP_ARENA" });
  static TRAILBLAZER_LEAGUE = Object.assign(new RuneScapeProfileType(), { __enumName: "TRAILBLAZER_LEAGUE" });
  static DEADMAN_REBORN = Object.assign(new RuneScapeProfileType(), { __enumName: "DEADMAN_REBORN" });
  static SHATTERED_RELICS_LEAGUE = Object.assign(new RuneScapeProfileType(), { __enumName: "SHATTERED_RELICS_LEAGUE" });
  static TRAILBLAZER_RELOADED_LEAGUE = Object.assign(new RuneScapeProfileType(), { __enumName: "TRAILBLAZER_RELOADED_LEAGUE" });
  static RAGING_ECHOES_LEAGUE = Object.assign(new RuneScapeProfileType(), { __enumName: "RAGING_ECHOES_LEAGUE" });
  static GRID_MASTER = Object.assign(new RuneScapeProfileType(), { __enumName: "GRID_MASTER" });
  static DEMONIC_PACTS_LEAGUE = Object.assign(new RuneScapeProfileType(), { __enumName: "DEMONIC_PACTS_LEAGUE" });
  name() { return this.__enumName; }
  static values() { return [RuneScapeProfileType.STANDARD, RuneScapeProfileType.BETA, RuneScapeProfileType.QUEST_SPEEDRUNNING, RuneScapeProfileType.DEADMAN, RuneScapeProfileType.PVP_ARENA, RuneScapeProfileType.TRAILBLAZER_LEAGUE, RuneScapeProfileType.DEADMAN_REBORN, RuneScapeProfileType.SHATTERED_RELICS_LEAGUE, RuneScapeProfileType.TRAILBLAZER_RELOADED_LEAGUE, RuneScapeProfileType.RAGING_ECHOES_LEAGUE, RuneScapeProfileType.GRID_MASTER, RuneScapeProfileType.DEMONIC_PACTS_LEAGUE]; }

  test;

  getTest() {
    return this.test;
  }

  setTest(v) {
    this.test = v;
  }

  static __ctorParams = {
    0: [],
  };

  __chain1(a0) {
    this.test = a0;
    if (typeof a0 === 'function') a0.test = a0;
  }

  constructor() {
    this.__chain1((client) => false);
  }

  static __clinitDone = false;
  static __clinit() {
    if (RuneScapeProfileType.__clinitDone) return;
    RuneScapeProfileType.__clinitDone = true;
  }

  static getCurrent(client) {
    RuneScapeProfileType.__clinit();
    let types = values();
    for (let i = (types.length - 1); (i >= 0); (i--))
    {
      let type = types[i];
      if (types[i].test.test(client))
      {
        return type;
      }
    }
    return RuneScapeProfileType.STANDARD;
  }

}

