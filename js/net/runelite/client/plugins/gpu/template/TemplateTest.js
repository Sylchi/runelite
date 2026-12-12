import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../../java-runtime.js';
import { Template } from './Template.js';
import { assertEquals } from '../../../../../../../tools/runtime/org/junit/Assert.js';
import { RuntimeException } from '../../../../../../../tools/runtime/java/lang/RuntimeException.js';
import { String } from '../../../../../../../tools/runtime/java/lang/String.js';

export class TemplateTest {
  static __f_FILE1_done = false;
  static get FILE1() {
    if (!TemplateTest.__f_FILE1_done) { TemplateTest.__f_FILE1_done = true; TemplateTest.__f_FILE1 = "test1\n#include file2\ntest3\n"; }
    return TemplateTest.__f_FILE1;
  }
  static set FILE1(v) { TemplateTest.__f_FILE1 = v; TemplateTest.__f_FILE1_done = true; }
  static __f_FILE2_done = false;
  static get FILE2() {
    if (!TemplateTest.__f_FILE2_done) { TemplateTest.__f_FILE2_done = true; TemplateTest.__f_FILE2 = "test4\ntest5\n"; }
    return TemplateTest.__f_FILE2;
  }
  static set FILE2(v) { TemplateTest.__f_FILE2 = v; TemplateTest.__f_FILE2_done = true; }
  static __f_RESULT_done = false;
  static get RESULT() {
    if (!TemplateTest.__f_RESULT_done) { TemplateTest.__f_RESULT_done = true; TemplateTest.__f_RESULT = "test1\ntest4\ntest5\ntest3\n"; }
    return TemplateTest.__f_RESULT;
  }
  static set RESULT(v) { TemplateTest.__f_RESULT = v; TemplateTest.__f_RESULT_done = true; }

  static __clinitDone = false;
  static __clinit() {
    if (TemplateTest.__clinitDone) return;
    TemplateTest.__clinitDone = true;
  }

  testProcess() {
    let func = (String, resource) => {
      switch (resource) {
        case "file2":
        default:
      }
};
    let out = new Template().add(func).process(TemplateTest.FILE1);
    assertEquals(TemplateTest.RESULT, out);
  }

}

