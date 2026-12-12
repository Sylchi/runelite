import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { HiscoreConfig } from './HiscoreConfig.js';
import { HiscorePanel } from './HiscorePanel.js';
import { HiscorePlugin } from './HiscorePlugin.js';
import { NameAutocompleter } from './NameAutocompleter.js';
import { Client } from '../../../api/Client.js';
import { SpriteManager } from '../../game/SpriteManager.js';
import { HiscoreClient } from '../../hiscore/HiscoreClient.js';
import { formatLevel } from './HiscorePanel.js';
import { assertEquals } from '../../../../../../tools/runtime/org/junit/Assert.js';
import { mock } from '../../../../../../tools/runtime/org/mockito/Mockito.js';

export class HiscorePanelTest {
  static __clinitDone = false;
  static __clinit() {
    if (HiscorePanelTest.__clinitDone) return;
    HiscorePanelTest.__clinitDone = true;
  }

  testConstructor() {
    let plugin = mock((HiscorePlugin).class);
    new HiscorePanel(mock((Client).class), plugin, mock((HiscoreConfig).class), mock((NameAutocompleter).class), mock((HiscoreClient).class), mock((SpriteManager).class));
  }

  testFormatLevel() {
    assertEquals("398", formatLevel(398));
    assertEquals("5000", formatLevel(5000));
    assertEquals("7682", formatLevel(7682));
    assertEquals("12k", formatLevel(12398));
    assertEquals("219k", formatLevel(219824));
  }

}

