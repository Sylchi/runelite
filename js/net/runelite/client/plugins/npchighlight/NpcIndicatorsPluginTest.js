import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { NpcIndicatorsConfig } from './NpcIndicatorsConfig.js';
import { Guice } from '../../../../../../tools/runtime/com/google/inject/Guice.js';
import { BoundFieldModule } from '../../../../../../tools/runtime/com/google/inject/testing/fieldbinder/BoundFieldModule.js';
import { Color } from '../../../../../../tools/runtime/java/awt/Color.js';
import { List } from '../../../../../../tools/runtime/java/util/List.js';
import { Client } from '../../../api/Client.js';
import { MenuAction } from '../../../api/MenuAction.js';
import { NPC } from '../../../api/NPC.js';
import { NPCComposition } from '../../../api/NPCComposition.js';
import { MenuEntryAdded } from '../../../api/events/MenuEntryAdded.js';
import { NpcChanged } from '../../../api/events/NpcChanged.js';
import { NpcSpawned } from '../../../api/events/NpcSpawned.js';
import { ConfigManager } from '../../config/ConfigManager.js';
import { TestMenuEntry } from '../../menus/TestMenuEntry.js';
import { ColorPickerManager } from '../../ui/components/colorpicker/ColorPickerManager.js';
import { OverlayManager } from '../../ui/overlay/OverlayManager.js';
import { assertEquals } from '../../../../../../tools/runtime/org/junit/Assert.js';
import { assertFalse } from '../../../../../../tools/runtime/org/junit/Assert.js';
import { assertTrue } from '../../../../../../tools/runtime/org/junit/Assert.js';
import { mock } from '../../../../../../tools/runtime/org/mockito/Mockito.js';
import { when } from '../../../../../../tools/runtime/org/mockito/Mockito.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';
import { NpcIndicatorsPlugin } from './NpcIndicatorsPlugin.js';

export class NpcIndicatorsPluginTest {
  client;
  executorService;
  npcIndicatorsConfig;
  npcIndicatorsPlugin;
  overlayManager;
  configManager;
  colorPickerManager;

  static __fieldAnns = {
    client: { type: "Client", anns: ["Mock","Bind"] },
    executorService: { type: "ScheduledExecutorService", anns: ["Mock","Bind"] },
    npcIndicatorsConfig: { type: "NpcIndicatorsConfig", anns: ["Mock","Bind"] },
    npcIndicatorsPlugin: { type: "NpcIndicatorsPlugin", anns: ["Inject"], ctor: () => NpcIndicatorsPlugin },
    overlayManager: { type: "OverlayManager", anns: ["Mock","Bind"], ctor: () => OverlayManager },
    configManager: { type: "ConfigManager", anns: ["Mock","Bind"], ctor: () => ConfigManager },
    colorPickerManager: { type: "ColorPickerManager", anns: ["Mock","Bind"], ctor: () => ColorPickerManager },
  };

  static __clinitDone = false;
  static __clinit() {
    if (NpcIndicatorsPluginTest.__clinitDone) return;
    NpcIndicatorsPluginTest.__clinitDone = true;
  }

  setUp() {
    Guice.createInjector(BoundFieldModule.of_(this)).injectMembers(this);
    when(this.npcIndicatorsConfig.highlightColor()).thenReturn(Color.RED);
  }

  getHighlights() {
    when(this.npcIndicatorsConfig.getNpcToHighlight()).thenReturn("goblin, , zulrah   , *wyvern, ,");
    let highlightedNpcs = this.npcIndicatorsPlugin.getHighlights();
    assertEquals("Length of parsed NPCs is incorrect", 3, highlightedNpcs.size());
    let iterator = highlightedNpcs.iterator();
    assertEquals("goblin", iterator.next());
    assertEquals("zulrah", iterator.next());
    assertEquals("*wyvern", iterator.next());
  }

  testDeadNpcMenuHighlight() {
    when(this.npcIndicatorsConfig.getNpcToHighlight()).thenReturn("goblin");
    when(this.npcIndicatorsConfig.deadNpcMenuColor()).thenReturn(Color.RED);
    this.npcIndicatorsPlugin.rebuild();
    let comp = mock((NPCComposition).class);
    when(comp.getActions()).thenReturn(["Attack"]);
    let npc = mock((NPC).class);
    when(npc.getName()).thenReturn("Goblin");
    when(npc.isDead()).thenReturn(true);
    when(npc.getTransformedComposition()).thenReturn(comp);
    this.npcIndicatorsPlugin.onNpcSpawned(new NpcSpawned(npc));
    let entry = new TestMenuEntry();
    entry.setTarget("Goblin");
    entry.setIdentifier(MenuAction.NPC_FIRST_OPTION.getId());
    entry.setActor(npc);
    let menuEntryAdded = new MenuEntryAdded(entry);
    this.npcIndicatorsPlugin.onMenuEntryAdded(menuEntryAdded);
    assertEquals("<col=ff0000>Goblin", entry.getTarget());
  }

  testNpcMenuHighlightBoth() {
    when(this.npcIndicatorsConfig.getNpcToHighlight()).thenReturn("goblin");
    when(this.npcIndicatorsConfig.highlightMenuStyle()).thenReturn(NpcIndicatorsConfig.MenuHighlightStyle.BOTH);
    when(this.npcIndicatorsConfig.highlightColor()).thenReturn(Color.BLUE);
    this.npcIndicatorsPlugin.rebuild();
    let npc = mock((NPC).class);
    when(npc.getName()).thenReturn("Goblin");
    this.npcIndicatorsPlugin.onNpcSpawned(new NpcSpawned(npc));
    let entry = new TestMenuEntry();
    entry.setTarget("Goblin");
    entry.setIdentifier(MenuAction.NPC_FIRST_OPTION.getId());
    entry.setActor(npc);
    let menuEntryAdded = new MenuEntryAdded(entry);
    this.npcIndicatorsPlugin.onMenuEntryAdded(menuEntryAdded);
    assertEquals("<col=0000ff>Goblin", entry.getTarget());
  }

  testNpcMenuHighlightName() {
    when(this.npcIndicatorsConfig.getNpcToHighlight()).thenReturn("ram");
    when(this.npcIndicatorsConfig.highlightMenuStyle()).thenReturn(NpcIndicatorsConfig.MenuHighlightStyle.NAME);
    when(this.npcIndicatorsConfig.highlightColor()).thenReturn(Color.BLUE);
    this.npcIndicatorsPlugin.rebuild();
    let npc = mock((NPC).class);
    when(npc.getName()).thenReturn("Ram");
    this.npcIndicatorsPlugin.onNpcSpawned(new NpcSpawned(npc));
    let entry = new TestMenuEntry();
    entry.setTarget("<col=ffff00>Ram<col=ff00>  (level-2)");
    entry.setIdentifier(MenuAction.NPC_FIRST_OPTION.getId());
    entry.setActor(npc);
    let menuEntryAdded = new MenuEntryAdded(entry);
    this.npcIndicatorsPlugin.onMenuEntryAdded(menuEntryAdded);
    assertEquals("<col=0000ff>Ram<col=ff00>  (level-2)", entry.getTarget());
  }

  testNpcMenuHighlightLevel() {
    when(this.npcIndicatorsConfig.getNpcToHighlight()).thenReturn("ram");
    when(this.npcIndicatorsConfig.highlightMenuStyle()).thenReturn(NpcIndicatorsConfig.MenuHighlightStyle.LEVEL);
    when(this.npcIndicatorsConfig.highlightColor()).thenReturn(Color.BLUE);
    this.npcIndicatorsPlugin.rebuild();
    let npc = mock((NPC).class);
    when(npc.getName()).thenReturn("Ram");
    this.npcIndicatorsPlugin.onNpcSpawned(new NpcSpawned(npc));
    let entry = new TestMenuEntry();
    entry.setTarget("<col=ffff00>Ram<col=ff00>  (level-2)");
    entry.setIdentifier(MenuAction.NPC_FIRST_OPTION.getId());
    entry.setActor(npc);
    let menuEntryAdded = new MenuEntryAdded(entry);
    this.npcIndicatorsPlugin.onMenuEntryAdded(menuEntryAdded);
    assertEquals("<col=ffff00>Ram<col=0000ff>  (level-2)", entry.getTarget());
  }

  taggedNpcChanges() {
    when(this.npcIndicatorsConfig.getNpcToHighlight()).thenReturn("Joseph");
    this.npcIndicatorsPlugin.rebuild();
    let npc = mock((NPC).class);
    when(npc.getName()).thenReturn("Joseph");
    this.npcIndicatorsPlugin.onNpcSpawned(new NpcSpawned(npc));
    assertTrue(this.npcIndicatorsPlugin.getHighlightedNpcs().containsKey(npc));
    when(npc.getName()).thenReturn("Werewolf");
    this.npcIndicatorsPlugin.onNpcChanged(new NpcChanged(npc, null));
    assertFalse(this.npcIndicatorsPlugin.getHighlightedNpcs().containsKey(npc));
  }

  npcChangesToTagged() {
    when(this.npcIndicatorsConfig.getNpcToHighlight()).thenReturn("Werewolf");
    this.npcIndicatorsPlugin.rebuild();
    let npc = mock((NPC).class);
    when(npc.getName()).thenReturn("Joseph");
    this.npcIndicatorsPlugin.onNpcSpawned(new NpcSpawned(npc));
    assertFalse(this.npcIndicatorsPlugin.getHighlightedNpcs().containsKey(npc));
    when(npc.getName()).thenReturn("Werewolf");
    this.npcIndicatorsPlugin.onNpcChanged(new NpcChanged(npc, null));
    assertTrue(this.npcIndicatorsPlugin.getHighlightedNpcs().containsKey(npc));
  }

}

