import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { Guice } from '../../../../../../tools/runtime/com/google/inject/Guice.js';
import { BoundFieldModule } from '../../../../../../tools/runtime/com/google/inject/testing/fieldbinder/BoundFieldModule.js';
import { ChatMessageType } from '../../../api/ChatMessageType.js';
import { ChatMessage } from '../../../api/events/ChatMessage.js';
import { OverlayManager } from '../../ui/overlay/OverlayManager.js';
import { assertEquals } from '../../../../../../tools/runtime/org/junit/Assert.js';
import { assertNotNull } from '../../../../../../tools/runtime/org/junit/Assert.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';
import { SmeltingConfig } from './SmeltingConfig.js';
import { SmeltingOverlay } from './SmeltingOverlay.js';
import { SmeltingPlugin } from './SmeltingPlugin.js';
import { SmeltingSession } from './SmeltingSession.js';

export class SmeltingPluginTest {
  static __f_SMELT_CANNONBALL_AMMO_MOULD_done = false;
  static get SMELT_CANNONBALL_AMMO_MOULD() {
    if (!SmeltingPluginTest.__f_SMELT_CANNONBALL_AMMO_MOULD_done) { SmeltingPluginTest.__f_SMELT_CANNONBALL_AMMO_MOULD_done = true; SmeltingPluginTest.__f_SMELT_CANNONBALL_AMMO_MOULD = "The molten metal cools slowly to form 4 cannonballs."; }
    return SmeltingPluginTest.__f_SMELT_CANNONBALL_AMMO_MOULD;
  }
  static set SMELT_CANNONBALL_AMMO_MOULD(v) { SmeltingPluginTest.__f_SMELT_CANNONBALL_AMMO_MOULD = v; SmeltingPluginTest.__f_SMELT_CANNONBALL_AMMO_MOULD_done = true; }
  static __f_SMELT_CANNONBALL_DOUBLE_AMMO_MOULD_done = false;
  static get SMELT_CANNONBALL_DOUBLE_AMMO_MOULD() {
    if (!SmeltingPluginTest.__f_SMELT_CANNONBALL_DOUBLE_AMMO_MOULD_done) { SmeltingPluginTest.__f_SMELT_CANNONBALL_DOUBLE_AMMO_MOULD_done = true; SmeltingPluginTest.__f_SMELT_CANNONBALL_DOUBLE_AMMO_MOULD = "The molten metal cools slowly to form 8 cannonballs."; }
    return SmeltingPluginTest.__f_SMELT_CANNONBALL_DOUBLE_AMMO_MOULD;
  }
  static set SMELT_CANNONBALL_DOUBLE_AMMO_MOULD(v) { SmeltingPluginTest.__f_SMELT_CANNONBALL_DOUBLE_AMMO_MOULD = v; SmeltingPluginTest.__f_SMELT_CANNONBALL_DOUBLE_AMMO_MOULD_done = true; }
  static __f_SMELT_CANNONBALL_DONE_MESSAGE_done = false;
  static get SMELT_CANNONBALL_DONE_MESSAGE() {
    if (!SmeltingPluginTest.__f_SMELT_CANNONBALL_DONE_MESSAGE_done) { SmeltingPluginTest.__f_SMELT_CANNONBALL_DONE_MESSAGE_done = true; SmeltingPluginTest.__f_SMELT_CANNONBALL_DONE_MESSAGE = "You remove the cannonballs from the mould"; }
    return SmeltingPluginTest.__f_SMELT_CANNONBALL_DONE_MESSAGE;
  }
  static set SMELT_CANNONBALL_DONE_MESSAGE(v) { SmeltingPluginTest.__f_SMELT_CANNONBALL_DONE_MESSAGE = v; SmeltingPluginTest.__f_SMELT_CANNONBALL_DONE_MESSAGE_done = true; }
  static __f_SMELT_BAR_done = false;
  static get SMELT_BAR() {
    if (!SmeltingPluginTest.__f_SMELT_BAR_done) { SmeltingPluginTest.__f_SMELT_BAR_done = true; SmeltingPluginTest.__f_SMELT_BAR = "You retrieve a bar of steel."; }
    return SmeltingPluginTest.__f_SMELT_BAR;
  }
  static set SMELT_BAR(v) { SmeltingPluginTest.__f_SMELT_BAR = v; SmeltingPluginTest.__f_SMELT_BAR_done = true; }
  static __f_SMELT_BAR_VARROCK_PLATEBODY_done = false;
  static get SMELT_BAR_VARROCK_PLATEBODY() {
    if (!SmeltingPluginTest.__f_SMELT_BAR_VARROCK_PLATEBODY_done) { SmeltingPluginTest.__f_SMELT_BAR_VARROCK_PLATEBODY_done = true; SmeltingPluginTest.__f_SMELT_BAR_VARROCK_PLATEBODY = "The Varrock platebody enabled you to smelt your next ore simultaneously"; }
    return SmeltingPluginTest.__f_SMELT_BAR_VARROCK_PLATEBODY;
  }
  static set SMELT_BAR_VARROCK_PLATEBODY(v) { SmeltingPluginTest.__f_SMELT_BAR_VARROCK_PLATEBODY = v; SmeltingPluginTest.__f_SMELT_BAR_VARROCK_PLATEBODY_done = true; }
  smeltingPlugin;
  config;
  smeltingOverlay;
  overlayManager;

  static __fieldAnns = {
    smeltingPlugin: { type: "SmeltingPlugin", anns: ["Inject"], ctor: () => SmeltingPlugin },
    config: { type: "SmeltingConfig", anns: ["Mock","Bind"], ctor: () => SmeltingConfig },
    smeltingOverlay: { type: "SmeltingOverlay", anns: ["Mock","Bind"], ctor: () => SmeltingOverlay },
    overlayManager: { type: "OverlayManager", anns: ["Mock","Bind"], ctor: () => OverlayManager },
  };

  static __clinitDone = false;
  static __clinit() {
    if (SmeltingPluginTest.__clinitDone) return;
    SmeltingPluginTest.__clinitDone = true;
  }

  before() {
    Guice.createInjector(BoundFieldModule.of_(this)).injectMembers(this);
  }

  testCannonballsAmmoMould() {
    let chatMessageAmmoMould = new ChatMessage(null, ChatMessageType.SPAM, "", SmeltingPluginTest.SMELT_CANNONBALL_AMMO_MOULD, "", 0);
    this.smeltingPlugin.onChatMessage(chatMessageAmmoMould);
    let chatMessageDone = new ChatMessage(null, ChatMessageType.SPAM, "", SmeltingPluginTest.SMELT_CANNONBALL_DONE_MESSAGE, "", 0);
    this.smeltingPlugin.onChatMessage(chatMessageDone);
    let smeltingSession = this.smeltingPlugin.getSession();
    assertNotNull(smeltingSession);
    assertEquals(4, smeltingSession.getCannonBallsSmelted());
  }

  testCannonballsDoubleAmmoMould() {
    let chatMessageDoubleAmmoMould = new ChatMessage(null, ChatMessageType.SPAM, "", SmeltingPluginTest.SMELT_CANNONBALL_DOUBLE_AMMO_MOULD, "", 0);
    this.smeltingPlugin.onChatMessage(chatMessageDoubleAmmoMould);
    let chatMessageDone = new ChatMessage(null, ChatMessageType.SPAM, "", SmeltingPluginTest.SMELT_CANNONBALL_DONE_MESSAGE, "", 0);
    this.smeltingPlugin.onChatMessage(chatMessageDone);
    let smeltingSession = this.smeltingPlugin.getSession();
    assertNotNull(smeltingSession);
    assertEquals(8, smeltingSession.getCannonBallsSmelted());
  }

  testBars() {
    let chatMessage = new ChatMessage(null, ChatMessageType.SPAM, "", SmeltingPluginTest.SMELT_BAR, "", 0);
    this.smeltingPlugin.onChatMessage(chatMessage);
    let smeltingSession = this.smeltingPlugin.getSession();
    assertNotNull(smeltingSession);
    assertEquals(1, smeltingSession.getBarsSmelted());
  }

  testBarsVarrockPlatebody() {
    let chatMessageExtra = new ChatMessage(null, ChatMessageType.SPAM, "", SmeltingPluginTest.SMELT_BAR_VARROCK_PLATEBODY, "", 0);
    this.smeltingPlugin.onChatMessage(chatMessageExtra);
    let chatMessageNormal = new ChatMessage(null, ChatMessageType.SPAM, "", SmeltingPluginTest.SMELT_BAR, "", 0);
    this.smeltingPlugin.onChatMessage(chatMessageNormal);
    let smeltingSession = this.smeltingPlugin.getSession();
    assertNotNull(smeltingSession);
    assertEquals(2, smeltingSession.getBarsSmelted());
  }

}

