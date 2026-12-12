import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { FriendNotesConfig } from './FriendNotesConfig.js';
import { HoveredFriend } from './HoveredFriend.js';
import { Strings } from '../../../../../../tools/runtime/com/google/common/base/Strings.js';
import { Color } from '../../../../../../tools/runtime/java/awt/Color.js';
import { BufferedImage } from '../../../../../../tools/runtime/java/awt/image/BufferedImage.js';
import { Client } from '../../../api/Client.js';
import { Friend } from '../../../api/Friend.js';
import { GameState } from '../../../api/GameState.js';
import { Ignore } from '../../../api/Ignore.js';
import { MenuAction } from '../../../api/MenuAction.js';
import { Nameable } from '../../../api/Nameable.js';
import { ScriptID } from '../../../api/ScriptID.js';
import { MenuEntryAdded } from '../../../api/events/MenuEntryAdded.js';
import { NameableNameChanged } from '../../../api/events/NameableNameChanged.js';
import { RemovedFriend } from '../../../api/events/RemovedFriend.js';
import { ScriptCallbackEvent } from '../../../api/events/ScriptCallbackEvent.js';
import { InterfaceID } from '../../../api/gameval/InterfaceID.js';
import { WidgetUtil } from '../../../api/widgets/WidgetUtil.js';
import { ClientThread } from '../../callback/ClientThread.js';
import { ConfigManager } from '../../config/ConfigManager.js';
import { ConfigChanged } from '../../events/ConfigChanged.js';
import { ChatIconManager } from '../../game/ChatIconManager.js';
import { ChatboxPanelManager } from '../../game/chatbox/ChatboxPanelManager.js';
import { Plugin } from '../Plugin.js';
import { OverlayManager } from '../../ui/overlay/OverlayManager.js';
import { ColorUtil } from '../../util/ColorUtil.js';
import { ImageUtil } from '../../util/ImageUtil.js';
import { Text } from '../../util/Text.js';
import { RuntimeException } from '../../../../../../tools/runtime/java/lang/RuntimeException.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';
import { FriendNoteOverlay } from './FriendNoteOverlay.js';

export class FriendNotesPlugin extends Plugin {
  static __f_CONFIG_GROUP_done = false;
  static get CONFIG_GROUP() {
    if (!FriendNotesPlugin.__f_CONFIG_GROUP_done) { FriendNotesPlugin.__f_CONFIG_GROUP_done = true; FriendNotesPlugin.__f_CONFIG_GROUP = "friendNotes"; }
    return FriendNotesPlugin.__f_CONFIG_GROUP;
  }
  static set CONFIG_GROUP(v) { FriendNotesPlugin.__f_CONFIG_GROUP = v; FriendNotesPlugin.__f_CONFIG_GROUP_done = true; }
  static __f_CHARACTER_LIMIT_done = false;
  static get CHARACTER_LIMIT() {
    if (!FriendNotesPlugin.__f_CHARACTER_LIMIT_done) { FriendNotesPlugin.__f_CHARACTER_LIMIT_done = true; FriendNotesPlugin.__f_CHARACTER_LIMIT = 128; }
    return FriendNotesPlugin.__f_CHARACTER_LIMIT;
  }
  static set CHARACTER_LIMIT(v) { FriendNotesPlugin.__f_CHARACTER_LIMIT = v; FriendNotesPlugin.__f_CHARACTER_LIMIT_done = true; }
  static __f_KEY_PREFIX_done = false;
  static get KEY_PREFIX() {
    if (!FriendNotesPlugin.__f_KEY_PREFIX_done) { FriendNotesPlugin.__f_KEY_PREFIX_done = true; FriendNotesPlugin.__f_KEY_PREFIX = "note_"; }
    return FriendNotesPlugin.__f_KEY_PREFIX;
  }
  static set KEY_PREFIX(v) { FriendNotesPlugin.__f_KEY_PREFIX = v; FriendNotesPlugin.__f_KEY_PREFIX_done = true; }
  static __f_ADD_NOTE_done = false;
  static get ADD_NOTE() {
    if (!FriendNotesPlugin.__f_ADD_NOTE_done) { FriendNotesPlugin.__f_ADD_NOTE_done = true; FriendNotesPlugin.__f_ADD_NOTE = "Add Note"; }
    return FriendNotesPlugin.__f_ADD_NOTE;
  }
  static set ADD_NOTE(v) { FriendNotesPlugin.__f_ADD_NOTE = v; FriendNotesPlugin.__f_ADD_NOTE_done = true; }
  static __f_EDIT_NOTE_done = false;
  static get EDIT_NOTE() {
    if (!FriendNotesPlugin.__f_EDIT_NOTE_done) { FriendNotesPlugin.__f_EDIT_NOTE_done = true; FriendNotesPlugin.__f_EDIT_NOTE = "Edit Note"; }
    return FriendNotesPlugin.__f_EDIT_NOTE;
  }
  static set EDIT_NOTE(v) { FriendNotesPlugin.__f_EDIT_NOTE = v; FriendNotesPlugin.__f_EDIT_NOTE_done = true; }
  static __f_NOTE_PROMPT_FORMAT_done = false;
  static get NOTE_PROMPT_FORMAT() {
    if (!FriendNotesPlugin.__f_NOTE_PROMPT_FORMAT_done) { FriendNotesPlugin.__f_NOTE_PROMPT_FORMAT_done = true; FriendNotesPlugin.__f_NOTE_PROMPT_FORMAT = ("%s's Notes<br>" + ColorUtil.prependColorTag("(Limit %s Characters)", new Color(0, 0, 170))); }
    return FriendNotesPlugin.__f_NOTE_PROMPT_FORMAT;
  }
  static set NOTE_PROMPT_FORMAT(v) { FriendNotesPlugin.__f_NOTE_PROMPT_FORMAT = v; FriendNotesPlugin.__f_NOTE_PROMPT_FORMAT_done = true; }
  static __f_ICON_WIDTH_done = false;
  static get ICON_WIDTH() {
    if (!FriendNotesPlugin.__f_ICON_WIDTH_done) { FriendNotesPlugin.__f_ICON_WIDTH_done = true; FriendNotesPlugin.__f_ICON_WIDTH = 14; }
    return FriendNotesPlugin.__f_ICON_WIDTH;
  }
  static set ICON_WIDTH(v) { FriendNotesPlugin.__f_ICON_WIDTH = v; FriendNotesPlugin.__f_ICON_WIDTH_done = true; }
  static __f_ICON_HEIGHT_done = false;
  static get ICON_HEIGHT() {
    if (!FriendNotesPlugin.__f_ICON_HEIGHT_done) { FriendNotesPlugin.__f_ICON_HEIGHT_done = true; FriendNotesPlugin.__f_ICON_HEIGHT = 12; }
    return FriendNotesPlugin.__f_ICON_HEIGHT;
  }
  static set ICON_HEIGHT(v) { FriendNotesPlugin.__f_ICON_HEIGHT = v; FriendNotesPlugin.__f_ICON_HEIGHT_done = true; }
  client;
  configManager;
  overlayManager;
  overlay;
  chatboxPanelManager;
  clientThread;
  config;
  chatIconManager;
  hoveredFriend = null;
  iconId = (-1);
  currentlyLayouting;

  static log = {
    trace() {},
    debug() {},
    info() {},
    warn() {},
    error() {},
  };

  static __fieldAnns = {
    client: { type: "Client", anns: ["Inject"] },
    configManager: { type: "ConfigManager", anns: ["Inject"], ctor: () => ConfigManager },
    overlayManager: { type: "OverlayManager", anns: ["Inject"], ctor: () => OverlayManager },
    overlay: { type: "FriendNoteOverlay", anns: ["Inject"], ctor: () => FriendNoteOverlay },
    chatboxPanelManager: { type: "ChatboxPanelManager", anns: ["Inject"], ctor: () => ChatboxPanelManager },
    clientThread: { type: "ClientThread", anns: ["Inject"], ctor: () => ClientThread },
    config: { type: "FriendNotesConfig", anns: ["Inject"] },
    chatIconManager: { type: "ChatIconManager", anns: ["Inject"], ctor: () => ChatIconManager },
    hoveredFriend: { type: "HoveredFriend", anns: ["Getter"], ctor: () => HoveredFriend },
  };

  constructor() {
    super();
  }

  static __clinitDone = false;
  static __clinit() {
    if (FriendNotesPlugin.__clinitDone) return;
    FriendNotesPlugin.__clinitDone = true;
  }

  getConfig(configManager) {
    return configManager.getConfig((FriendNotesConfig).class);
  }

  startUp() {
    this.overlayManager.add(this.overlay);
    this.loadIcon();
    if ((this.client.getGameState() == GameState.LOGGED_IN))
    {
      this.rebuildFriendsList();
      this.rebuildIgnoreList();
    }
  }

  shutDown() {
    this.overlayManager.remove(this.overlay);
    if ((this.client.getGameState() == GameState.LOGGED_IN))
    {
      this.rebuildFriendsList();
      this.rebuildIgnoreList();
    }
  }

  onConfigChanged(event) {
    if ((!__eq(event.getGroup(), FriendNotesPlugin.CONFIG_GROUP)))
    {
      return;
    }
    switch (event.getKey()) {
      case "showIcons":
    }
  }

  setFriendNote(displayName, note) {
    if (Strings.isNullOrEmpty(note))
    {
      this.configManager.unsetConfiguration(FriendNotesPlugin.CONFIG_GROUP, (FriendNotesPlugin.KEY_PREFIX + displayName));
    }
    else
    {
      this.configManager.setConfiguration(FriendNotesPlugin.CONFIG_GROUP, (FriendNotesPlugin.KEY_PREFIX + displayName), note);
    }
    if ((this.client.getGameState() == GameState.LOGGED_IN))
    {
      this.rebuildFriendsList();
      this.rebuildIgnoreList();
    }
  }

  getFriendNote(displayName) {
    return this.configManager.getConfiguration(FriendNotesPlugin.CONFIG_GROUP, (FriendNotesPlugin.KEY_PREFIX + displayName));
  }

  migrateFriendNote(currentDisplayName, prevDisplayName) {
    let currentNote = this.getFriendNote(currentDisplayName);
    if ((currentNote == null))
    {
      let prevNote = this.getFriendNote(prevDisplayName);
      if ((prevNote != null))
      {
        FriendNotesPlugin.log.debug("Update friend's username: '{}' -> '{}'", prevDisplayName, currentDisplayName);
        this.setFriendNote(prevDisplayName, null);
        this.setFriendNote(currentDisplayName, prevNote);
      }
    }
  }

  setHoveredFriend(displayName) {
    (this.hoveredFriend = null);
    if ((!Strings.isNullOrEmpty(displayName)))
    {
      let note = this.getFriendNote(displayName);
      if ((note != null))
      {
        (this.hoveredFriend = new HoveredFriend(displayName, note));
      }
    }
  }

  onMenuEntryAdded(event) {
    let groupId = WidgetUtil.componentToInterface(event.getActionParam1());
    if ((((groupId == InterfaceID.FRIENDS) && __eq(event.getOption(), "Message")) || ((groupId == InterfaceID.IGNORE) && __eq(event.getOption(), "Delete"))))
    {
      this.setHoveredFriend(Text.toJagexName(Text.removeTags(event.getTarget())));
      this.client.createMenuEntry((-1)).setOption((((this.hoveredFriend == null) || (this.hoveredFriend.getNote() == null)) ? FriendNotesPlugin.ADD_NOTE : FriendNotesPlugin.EDIT_NOTE)).setType(MenuAction.RUNELITE).setTarget(event.getTarget()).onClick((e) => {
        let sanitizedTarget = Text.toJagexName(Text.removeTags(e.getTarget()));
        let note = this.getFriendNote(sanitizedTarget);
        this.chatboxPanelManager.openTextInput(String.format(FriendNotesPlugin.NOTE_PROMPT_FORMAT, sanitizedTarget, FriendNotesPlugin.CHARACTER_LIMIT)).value_(Strings.nullToEmpty(note)).onDone((content) => {
          if ((content == null))
          {
            return;
          }
          (content = Text.removeTags(content).trim());
          FriendNotesPlugin.log.debug("Set note for '{}': '{}'", sanitizedTarget, content);
          this.setFriendNote(sanitizedTarget, content);
  }).build();
});
    }
    else
    if ((this.hoveredFriend != null))
    {
      (this.hoveredFriend = null);
    }
  }

  onNameableNameChanged(event) {
    let nameable = event.getNameable();
    if (((nameable instanceof Friend) || (nameable instanceof Ignore)))
    {
      let name = nameable.getName();
      let prevName = nameable.getPrevName();
      if ((prevName != null))
      {
        this.migrateFriendNote(Text.toJagexName(name), Text.toJagexName(prevName));
      }
    }
  }

  onRemovedFriend(event) {
    let displayName = Text.toJagexName(event.getNameable().getName());
    FriendNotesPlugin.log.debug("Remove friend: '{}'", displayName);
    this.setFriendNote(displayName, null);
  }

  onScriptCallbackEvent(event) {
    if (((!this.config.showIcons()) || (this.iconId == (-1))))
    {
      return;
    }
    switch (event.getEventName()) {
      case "friendsChatSetText":
      case "friendsChatSetPosition":
    }
  }

  rebuildFriendsList() {
    this.clientThread.invokeLater(() => {
      FriendNotesPlugin.log.debug("Rebuilding friends list");
      this.client.runScript(ScriptID.FRIENDS_UPDATE, InterfaceID.Friends.LIST_CONTAINER, InterfaceID.Friends.SORT_NAME, InterfaceID.Friends.SORT_RECENT, InterfaceID.Friends.SORT_WORLD, InterfaceID.Friends.SORT_LEGACY, InterfaceID.Friends.LIST, InterfaceID.Friends.SCROLLBAR, InterfaceID.Friends.LOADING, InterfaceID.Friends.TOOLTIP);
});
  }

  rebuildIgnoreList() {
    this.clientThread.invokeLater(() => {
      FriendNotesPlugin.log.debug("Rebuilding ignore list");
      this.client.runScript(ScriptID.IGNORE_UPDATE, InterfaceID.Ignore.LIST_CONTAINER, InterfaceID.Ignore.SORT_NAME, InterfaceID.Ignore.SORT_LEGACY, InterfaceID.Ignore.LIST, InterfaceID.Ignore.SCROLLBAR, InterfaceID.Ignore.LOADING, InterfaceID.Ignore.TOOLTIP);
});
  }

  loadIcon() {
    if ((this.iconId != (-1)))
    {
      return;
    }
    let iconImg = ImageUtil.loadImageResource(getClass(), "note_icon.png");
    if ((iconImg == null))
    {
      throw new RuntimeException("unable to load icon");
    }
    let resized = ImageUtil.resizeImage(iconImg, FriendNotesPlugin.ICON_WIDTH, FriendNotesPlugin.ICON_HEIGHT);
    (this.iconId = this.chatIconManager.registerChatIcon(resized));
  }

}

