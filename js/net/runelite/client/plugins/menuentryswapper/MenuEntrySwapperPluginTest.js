import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { FairyRingMode } from './FairyRingMode.js';
import { ShiftDepositMode } from './ShiftDepositMode.js';
import { Guice } from '../../../../../../tools/runtime/com/google/inject/Guice.js';
import { BoundFieldModule } from '../../../../../../tools/runtime/com/google/inject/testing/fieldbinder/BoundFieldModule.js';
import { Arrays } from '../../../../../../tools/runtime/java/util/Arrays.js';
import { Client } from '../../../api/Client.js';
import { KeyCode } from '../../../api/KeyCode.js';
import { Menu } from '../../../api/Menu.js';
import { MenuAction } from '../../../api/MenuAction.js';
import { MenuEntry } from '../../../api/MenuEntry.js';
import { NPC } from '../../../api/NPC.js';
import { NPCComposition } from '../../../api/NPCComposition.js';
import { ObjectComposition } from '../../../api/ObjectComposition.js';
import { PostMenuSort } from '../../../api/events/PostMenuSort.js';
import { ChatMessageManager } from '../../chat/ChatMessageManager.js';
import { ConfigManager } from '../../config/ConfigManager.js';
import { ItemManager } from '../../game/ItemManager.js';
import { TestMenuEntry } from '../../menus/TestMenuEntry.js';
import { assertArrayEquals } from '../../../../../../tools/runtime/org/junit/Assert.js';
import { ArgumentCaptor } from '../../../../../../tools/runtime/org/mockito/ArgumentCaptor.js';
import { any } from '../../../../../../tools/runtime/org/mockito/ArgumentMatchers.js';
import { anyInt } from '../../../../../../tools/runtime/org/mockito/ArgumentMatchers.js';
import { doAnswer } from '../../../../../../tools/runtime/org/mockito/Mockito.js';
import { lenient } from '../../../../../../tools/runtime/org/mockito/Mockito.js';
import { mock } from '../../../../../../tools/runtime/org/mockito/Mockito.js';
import { times } from '../../../../../../tools/runtime/org/mockito/Mockito.js';
import { verify } from '../../../../../../tools/runtime/org/mockito/Mockito.js';
import { when } from '../../../../../../tools/runtime/org/mockito/Mockito.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';
import { MenuEntrySwapperConfig } from './MenuEntrySwapperConfig.js';
import { MenuEntrySwapperPlugin } from './MenuEntrySwapperPlugin.js';

export class MenuEntrySwapperPluginTest {
  client;
  configManager;
  itemManager;
  chatMessageManager;
  config;
  menuEntrySwapperPlugin;
  menu;
  npc;
  entries;

  static __fieldAnns = {
    client: { type: "Client", anns: ["Mock","Bind"] },
    configManager: { type: "ConfigManager", anns: ["Mock","Bind"], ctor: () => ConfigManager },
    itemManager: { type: "ItemManager", anns: ["Mock","Bind"], ctor: () => ItemManager },
    chatMessageManager: { type: "ChatMessageManager", anns: ["Mock","Bind"], ctor: () => ChatMessageManager },
    config: { type: "MenuEntrySwapperConfig", anns: ["Mock","Bind"], ctor: () => MenuEntrySwapperConfig },
    menuEntrySwapperPlugin: { type: "MenuEntrySwapperPlugin", anns: ["Inject"], ctor: () => MenuEntrySwapperPlugin },
  };

  static __clinitDone = false;
  static __clinit() {
    if (MenuEntrySwapperPluginTest.__clinitDone) return;
    MenuEntrySwapperPluginTest.__clinitDone = true;
  }

  before() {
    Guice.createInjector(BoundFieldModule.of_(this)).injectMembers(this);
    when(this.client.getObjectDefinition(anyInt())).thenReturn(mock((ObjectComposition).class));
    (this.npc = mock((NPC).class));
    let composition = mock((NPCComposition).class);
    when(this.npc.getTransformedComposition()).thenReturn(composition);
    (this.menu = mock((Menu).class));
    when(this.client.getMenu()).thenReturn(this.menu);
    when(this.menu.getMenuEntries()).thenAnswer((invocationOnMock) => Arrays.copyOf(this.entries, this.entries.length));
    doAnswer((invocationOnMock) => {
      let argument = invocationOnMock.getArguments()[0];
      (this.entries = argument);
      return null;
}).when(this.menu).setMenuEntries(any((MenuEntry).class));
    this.menuEntrySwapperPlugin.startUp();
  }

  after() {
    this.menuEntrySwapperPlugin.shutDown();
  }

  menu(...__args) {
    if (__args.length === 3) {
      if (typeof __args[0] === 'string' && typeof __args[1] === 'string' && __args[2] instanceof MenuAction) return this.menu$3(...__args);
    }
    if (__args.length === 4) {
      if (typeof __args[0] === 'string' && typeof __args[1] === 'string' && __args[2] instanceof MenuAction && typeof __args[3] === 'number') return this.menu$4(...__args);
    }
  }

  menu$3(option, target, menuAction) {
    return this.menu(option, target, menuAction, 0);
  }

  menu$4(option, target, menuAction, identifier) {
    let menuEntry = new TestMenuEntry();
    menuEntry.setOption(option);
    menuEntry.setTarget(target);
    menuEntry.setType(menuAction);
    menuEntry.setIdentifier(identifier);
    menuEntry.setActor(this.npc);
    return menuEntry;
  }

  testSlayerMaster() {
    lenient().when(this.config.swapTrade()).thenReturn(true);
    when(this.config.swapAssignment()).thenReturn(true);
    (this.entries = [this.menu("Cancel", "", MenuAction.CANCEL), this.menu("Rewards", "Duradel", MenuAction.NPC_FIFTH_OPTION), this.menu("Trade", "Duradel", MenuAction.NPC_FOURTH_OPTION), this.menu("Assignment", "Duradel", MenuAction.NPC_THIRD_OPTION), this.menu("Talk-to", "Duradel", MenuAction.NPC_FIRST_OPTION)]);
    this.menuEntrySwapperPlugin.onPostMenuSort(new PostMenuSort());
    let argumentCaptor = ArgumentCaptor.forClass((MenuEntry).class);
    verify(this.menu).setMenuEntries(argumentCaptor.capture());
    assertArrayEquals([this.menu("Cancel", "", MenuAction.CANCEL), this.menu("Rewards", "Duradel", MenuAction.NPC_FIFTH_OPTION), this.menu("Trade", "Duradel", MenuAction.NPC_FOURTH_OPTION), this.menu("Talk-to", "Duradel", MenuAction.NPC_FIRST_OPTION), this.menu("Assignment", "Duradel", MenuAction.NPC_THIRD_OPTION)], argumentCaptor.getValue());
  }

  testBankers() {
    when(this.config.swapBank()).thenReturn(true);
    (this.entries = [this.menu("Cancel", "", MenuAction.CANCEL), this.menu("Examine", "Gnome banker", MenuAction.EXAMINE_NPC), this.menu("Examine", "Gnome banker", MenuAction.EXAMINE_NPC), this.menu("Walk here", "", MenuAction.WALK), this.menu("Collect", "Gnome banker", MenuAction.NPC_FOURTH_OPTION), this.menu("Bank", "Gnome banker", MenuAction.NPC_THIRD_OPTION), this.menu("Talk-to", "Gnome banker", MenuAction.NPC_FIRST_OPTION), this.menu("Collect", "Gnome banker", MenuAction.NPC_FOURTH_OPTION), this.menu("Bank", "Gnome banker", MenuAction.NPC_THIRD_OPTION), this.menu("Talk-to", "Gnome banker", MenuAction.NPC_FIRST_OPTION)]);
    this.menuEntrySwapperPlugin.onPostMenuSort(new PostMenuSort());
    let argumentCaptor = ArgumentCaptor.forClass((MenuEntry).class);
    verify(this.menu, times(2)).setMenuEntries(argumentCaptor.capture());
    assertArrayEquals([this.menu("Cancel", "", MenuAction.CANCEL), this.menu("Examine", "Gnome banker", MenuAction.EXAMINE_NPC), this.menu("Examine", "Gnome banker", MenuAction.EXAMINE_NPC), this.menu("Walk here", "", MenuAction.WALK), this.menu("Collect", "Gnome banker", MenuAction.NPC_FOURTH_OPTION), this.menu("Talk-to", "Gnome banker", MenuAction.NPC_FIRST_OPTION), this.menu("Bank", "Gnome banker", MenuAction.NPC_THIRD_OPTION), this.menu("Collect", "Gnome banker", MenuAction.NPC_FOURTH_OPTION), this.menu("Talk-to", "Gnome banker", MenuAction.NPC_FIRST_OPTION), this.menu("Bank", "Gnome banker", MenuAction.NPC_THIRD_OPTION)], argumentCaptor.getValue());
  }

  testContains() {
    when(this.config.swapPay()).thenReturn(true);
    (this.entries = [this.menu("Cancel", "", MenuAction.CANCEL), this.menu("Examine", "Kragen", MenuAction.EXAMINE_NPC), this.menu("Walk here", "", MenuAction.WALK), this.menu("Pay (south)", "Kragen", MenuAction.NPC_FOURTH_OPTION), this.menu("Pay (north)", "Kragen", MenuAction.NPC_THIRD_OPTION), this.menu("Talk-to", "Kragen", MenuAction.NPC_FIRST_OPTION)]);
    this.menuEntrySwapperPlugin.onPostMenuSort(new PostMenuSort());
    let argumentCaptor = ArgumentCaptor.forClass((MenuEntry).class);
    verify(this.menu).setMenuEntries(argumentCaptor.capture());
    assertArrayEquals([this.menu("Cancel", "", MenuAction.CANCEL), this.menu("Examine", "Kragen", MenuAction.EXAMINE_NPC), this.menu("Walk here", "", MenuAction.WALK), this.menu("Pay (south)", "Kragen", MenuAction.NPC_FOURTH_OPTION), this.menu("Talk-to", "Kragen", MenuAction.NPC_FIRST_OPTION), this.menu("Pay (north)", "Kragen", MenuAction.NPC_THIRD_OPTION)], argumentCaptor.getValue());
  }

  testTobDoor() {
    when(this.config.swapQuick()).thenReturn(true);
    (this.entries = [this.menu("Cancel", "", MenuAction.CANCEL), this.menu("Examine", "Formidable Passage", MenuAction.EXAMINE_OBJECT), this.menu("Walk here", "", MenuAction.WALK), this.menu("Quick-Enter", "Formidable Passage", MenuAction.GAME_OBJECT_SECOND_OPTION), this.menu("Enter", "Formidable Passage", MenuAction.GAME_OBJECT_FIRST_OPTION)]);
    this.menuEntrySwapperPlugin.onPostMenuSort(new PostMenuSort());
    let argumentCaptor = ArgumentCaptor.forClass((MenuEntry).class);
    verify(this.menu).setMenuEntries(argumentCaptor.capture());
    assertArrayEquals([this.menu("Cancel", "", MenuAction.CANCEL), this.menu("Examine", "Formidable Passage", MenuAction.EXAMINE_OBJECT), this.menu("Walk here", "", MenuAction.WALK), this.menu("Enter", "Formidable Passage", MenuAction.GAME_OBJECT_FIRST_OPTION), this.menu("Quick-Enter", "Formidable Passage", MenuAction.GAME_OBJECT_SECOND_OPTION)], argumentCaptor.getValue());
  }

  testShiftWithdraw() {
    when(this.config.bankDepositShiftClick()).thenReturn(ShiftDepositMode.EXTRA_OP);
    when(this.client.isKeyPressed(KeyCode.KC_SHIFT)).thenReturn(true);
    (this.entries = [this.menu("Cancel", "", MenuAction.CANCEL), this.menu("Wield", "Abyssal whip", MenuAction.CC_OP_LOW_PRIORITY, 9), this.menu("Deposit-1", "Abyssal whip", MenuAction.CC_OP, 2)]);
    this.menuEntrySwapperPlugin.onPostMenuSort(new PostMenuSort());
    let argumentCaptor = ArgumentCaptor.forClass((MenuEntry).class);
    verify(this.menu).setMenuEntries(argumentCaptor.capture());
    assertArrayEquals([this.menu("Cancel", "", MenuAction.CANCEL), this.menu("Deposit-1", "Abyssal whip", MenuAction.CC_OP, 2), this.menu("Wield", "Abyssal whip", MenuAction.CC_OP, 9)], argumentCaptor.getValue());
  }

  testShiftDeposit() {
    when(this.config.bankDepositShiftClick()).thenReturn(ShiftDepositMode.DEPOSIT_ALL);
    when(this.client.isKeyPressed(KeyCode.KC_SHIFT)).thenReturn(true);
    (this.entries = [this.menu("Cancel", "", MenuAction.CANCEL), this.menu("Wield", "Rune arrow", MenuAction.CC_OP_LOW_PRIORITY, 9), this.menu("Deposit-All", "Rune arrow", MenuAction.CC_OP_LOW_PRIORITY, 8), this.menu("Deposit-1", "Rune arrow", MenuAction.CC_OP, 2)]);
    this.menuEntrySwapperPlugin.onPostMenuSort(new PostMenuSort());
    let argumentCaptor = ArgumentCaptor.forClass((MenuEntry).class);
    verify(this.menu).setMenuEntries(argumentCaptor.capture());
    assertArrayEquals([this.menu("Cancel", "", MenuAction.CANCEL), this.menu("Wield", "Rune arrow", MenuAction.CC_OP_LOW_PRIORITY, 9), this.menu("Deposit-1", "Rune arrow", MenuAction.CC_OP, 2), this.menu("Deposit-All", "Rune arrow", MenuAction.CC_OP, 8)], argumentCaptor.getValue());
  }

  testBirdhouse() {
    when(this.config.swapBirdhouseEmpty()).thenReturn(true);
    (this.entries = [this.menu("Cancel", "", MenuAction.CANCEL), this.menu("Examine", "Redwood birdhouse", MenuAction.EXAMINE_OBJECT), this.menu("Walk here", "", MenuAction.WALK), this.menu("Empty", "Redwood birdhouse", MenuAction.GAME_OBJECT_THIRD_OPTION), this.menu("Seeds", "Redwood birdhouse", MenuAction.GAME_OBJECT_SECOND_OPTION), this.menu("Interact", "Redwood birdhouse", MenuAction.GAME_OBJECT_FIRST_OPTION)]);
    this.menuEntrySwapperPlugin.onPostMenuSort(new PostMenuSort());
    let argumentCaptor = ArgumentCaptor.forClass((MenuEntry).class);
    verify(this.menu).setMenuEntries(argumentCaptor.capture());
    assertArrayEquals([this.menu("Cancel", "", MenuAction.CANCEL), this.menu("Examine", "Redwood birdhouse", MenuAction.EXAMINE_OBJECT), this.menu("Walk here", "", MenuAction.WALK), this.menu("Interact", "Redwood birdhouse", MenuAction.GAME_OBJECT_FIRST_OPTION), this.menu("Seeds", "Redwood birdhouse", MenuAction.GAME_OBJECT_SECOND_OPTION), this.menu("Empty", "Redwood birdhouse", MenuAction.GAME_OBJECT_THIRD_OPTION)], argumentCaptor.getValue());
  }

  testZanarisFairyRing() {
    when(this.config.swapFairyRing()).thenReturn(FairyRingMode.ZANARIS);
    (this.entries = [this.menu("Cancel", "", MenuAction.CANCEL), this.menu("Examine", "Fairy ring", MenuAction.EXAMINE_OBJECT), this.menu("Walk here", "", MenuAction.WALK), this.menu("Last-destination (AIQ)", "Fairy ring", MenuAction.GAME_OBJECT_SECOND_OPTION), this.menu("Configure", "Fairy ring", MenuAction.GAME_OBJECT_FIRST_OPTION)]);
    this.menuEntrySwapperPlugin.onPostMenuSort(new PostMenuSort());
    let argumentCaptor = ArgumentCaptor.forClass((MenuEntry).class);
    verify(this.menu).setMenuEntries(argumentCaptor.capture());
    assertArrayEquals([this.menu("Cancel", "", MenuAction.CANCEL), this.menu("Examine", "Fairy ring", MenuAction.EXAMINE_OBJECT), this.menu("Walk here", "", MenuAction.WALK), this.menu("Configure", "Fairy ring", MenuAction.GAME_OBJECT_FIRST_OPTION), this.menu("Last-destination (AIQ)", "Fairy ring", MenuAction.GAME_OBJECT_SECOND_OPTION)], argumentCaptor.getValue());
  }

}

