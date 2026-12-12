import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { ScriptSaver } from './ScriptSaver.js';
import { ScriptDefinition } from '../ScriptDefinition.js';
import { ScriptLoader } from '../loaders/ScriptLoader.js';
import { Instructions } from '../../script/Instructions.js';
import { Assembler } from '../../script/assembler/Assembler.js';
import { assertEquals } from '../../../../../../tools/runtime/org/junit/Assert.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';

export class ScriptSaverTest {
  static __f_SCRIPT_RESOURCE_done = false;
  static get SCRIPT_RESOURCE() {
    if (!ScriptSaverTest.__f_SCRIPT_RESOURCE_done) { ScriptSaverTest.__f_SCRIPT_RESOURCE_done = true; ScriptSaverTest.__f_SCRIPT_RESOURCE = "/net/runelite/cache/script/assembler/91.rs2asm"; }
    return ScriptSaverTest.__f_SCRIPT_RESOURCE;
  }
  static set SCRIPT_RESOURCE(v) { ScriptSaverTest.__f_SCRIPT_RESOURCE = v; ScriptSaverTest.__f_SCRIPT_RESOURCE_done = true; }
  static __f_SCRIPT_RESOURCE_UNICODE_done = false;
  static get SCRIPT_RESOURCE_UNICODE() {
    if (!ScriptSaverTest.__f_SCRIPT_RESOURCE_UNICODE_done) { ScriptSaverTest.__f_SCRIPT_RESOURCE_UNICODE_done = true; ScriptSaverTest.__f_SCRIPT_RESOURCE_UNICODE = "/net/runelite/cache/script/assembler/Unicode.rs2asm"; }
    return ScriptSaverTest.__f_SCRIPT_RESOURCE_UNICODE;
  }
  static set SCRIPT_RESOURCE_UNICODE(v) { ScriptSaverTest.__f_SCRIPT_RESOURCE_UNICODE = v; ScriptSaverTest.__f_SCRIPT_RESOURCE_UNICODE_done = true; }
  static __f_LONG_SUPPORT_done = false;
  static get LONG_SUPPORT() {
    if (!ScriptSaverTest.__f_LONG_SUPPORT_done) { ScriptSaverTest.__f_LONG_SUPPORT_done = true; ScriptSaverTest.__f_LONG_SUPPORT = true; }
    return ScriptSaverTest.__f_LONG_SUPPORT;
  }
  static set LONG_SUPPORT(v) { ScriptSaverTest.__f_LONG_SUPPORT = v; ScriptSaverTest.__f_LONG_SUPPORT_done = true; }

  static __clinitDone = false;
  static __clinit() {
    if (ScriptSaverTest.__clinitDone) return;
    ScriptSaverTest.__clinitDone = true;
  }

  testSave() {
    let instructions = new Instructions();
    instructions.init();
    let script = new Assembler(instructions).assemble(getClass().getResourceAsStream(ScriptSaverTest.SCRIPT_RESOURCE));
    let saved = new ScriptSaver(ScriptSaverTest.LONG_SUPPORT).save(script);
    let loadedScripot = new ScriptLoader().setRev237(ScriptSaverTest.LONG_SUPPORT).load(91, saved);
    assertEquals(script, loadedScripot);
  }

  testSaveUnicode() {
    let instructions = new Instructions();
    instructions.init();
    let script = new Assembler(instructions).assemble(getClass().getResourceAsStream(ScriptSaverTest.SCRIPT_RESOURCE_UNICODE));
    let saved = new ScriptSaver(ScriptSaverTest.LONG_SUPPORT).save(script);
    let loadedScripot = new ScriptLoader().setRev237(ScriptSaverTest.LONG_SUPPORT).load(1001, saved);
    assertEquals(script, loadedScripot);
  }

}

