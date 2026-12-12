import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../java-runtime.js';
import { String } from '../../../../../tools/runtime/java/lang/String.js';
import { System } from '../../../../../tools/runtime/java/lang/System.js';

export class OSType {
  static Windows = Object.assign(new OSType(), { __enumName: "Windows" });
  static MacOS = Object.assign(new OSType(), { __enumName: "MacOS" });
  static Linux = Object.assign(new OSType(), { __enumName: "Linux" });
  static Other = Object.assign(new OSType(), { __enumName: "Other" });
  name() { return this.__enumName; }
  static values() { return [OSType.Windows, OSType.MacOS, OSType.Linux, OSType.Other]; }

  static OS_TYPE;

  static __clinitDone = false;
  static __clinit() {
    if (OSType.__clinitDone) return;
    OSType.__clinitDone = true;
    let OS = System.getProperty("os.name", "generic").toLowerCase();
    if ((OS.contains("mac") || OS.contains("darwin")))
    {
      (OSType.OS_TYPE = OSType.MacOS);
    }
    else
    if (OS.contains("win"))
    {
      (OSType.OS_TYPE = OSType.Windows);
    }
    else
    if (OS.contains("nux"))
    {
      (OSType.OS_TYPE = OSType.Linux);
    }
    else
    {
      (OSType.OS_TYPE = OSType.Other);
    }
  }

  static getOSType() {
    OSType.__clinit();
    return OSType.OS_TYPE;
  }

}

