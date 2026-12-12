import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { MusicConfig } from './MusicConfig.js';
import { ImmutableSet } from '../../../../../../tools/runtime/com/google/common/collect/ImmutableSet.js';
import { Strings } from '../../../../../../tools/runtime/joptsimple/internal/Strings.js';
import { Actor } from '../../../api/Actor.js';
import { Client } from '../../../api/Client.js';
import { GameState } from '../../../api/GameState.js';
import { NPC } from '../../../api/NPC.js';
import { Player } from '../../../api/Player.js';
import { AmbientSoundChanged } from '../../../api/events/AmbientSoundChanged.js';
import { AmbientSoundEffectCreated } from '../../../api/events/AmbientSoundEffectCreated.js';
import { AreaSoundEffectPlayed } from '../../../api/events/AreaSoundEffectPlayed.js';
import { GameStateChanged } from '../../../api/events/GameStateChanged.js';
import { ScriptCallbackEvent } from '../../../api/events/ScriptCallbackEvent.js';
import { SoundEffectPlayed } from '../../../api/events/SoundEffectPlayed.js';
import { VarClientIntChanged } from '../../../api/events/VarClientIntChanged.js';
import { VarbitChanged } from '../../../api/events/VarbitChanged.js';
import { WidgetLoaded } from '../../../api/events/WidgetLoaded.js';
import { DBTableID } from '../../../api/gameval/DBTableID.js';
import { InterfaceID } from '../../../api/gameval/InterfaceID.js';
import { SoundEffectID } from '../../../api/gameval/SoundEffectID.js';
import { SpriteID } from '../../../api/gameval/SpriteID.js';
import { VarClientID } from '../../../api/gameval/VarClientID.js';
import { VarbitID } from '../../../api/gameval/VarbitID.js';
import { JavaScriptCallback } from '../../../api/widgets/JavaScriptCallback.js';
import { Widget } from '../../../api/widgets/Widget.js';
import { WidgetPositionMode } from '../../../api/widgets/WidgetPositionMode.js';
import { WidgetType } from '../../../api/widgets/WidgetType.js';
import { ClientThread } from '../../callback/ClientThread.js';
import { ConfigManager } from '../../config/ConfigManager.js';
import { ConfigChanged } from '../../events/ConfigChanged.js';
import { ChatboxPanelManager } from '../../game/chatbox/ChatboxPanelManager.js';
import { ChatboxTextInput } from '../../game/chatbox/ChatboxTextInput.js';
import { Plugin } from '../Plugin.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';

export class MusicPlugin extends Plugin {
  static __f_SOURCELESS_PLAYER_SOUNDS_done = false;
  static get SOURCELESS_PLAYER_SOUNDS() {
    if (!MusicPlugin.__f_SOURCELESS_PLAYER_SOUNDS_done) { MusicPlugin.__f_SOURCELESS_PLAYER_SOUNDS_done = true; MusicPlugin.__f_SOURCELESS_PLAYER_SOUNDS = ImmutableSet.of_(SoundEffectID.TELEPORT_ALL); }
    return MusicPlugin.__f_SOURCELESS_PLAYER_SOUNDS;
  }
  static set SOURCELESS_PLAYER_SOUNDS(v) { MusicPlugin.__f_SOURCELESS_PLAYER_SOUNDS = v; MusicPlugin.__f_SOURCELESS_PLAYER_SOUNDS_done = true; }
  static __f_PRAYER_SOUNDS_done = false;
  static get PRAYER_SOUNDS() {
    if (!MusicPlugin.__f_PRAYER_SOUNDS_done) { MusicPlugin.__f_PRAYER_SOUNDS_done = true; MusicPlugin.__f_PRAYER_SOUNDS = ImmutableSet.of_(SoundEffectID.THICK_SKIN, SoundEffectID.STRENGTH_BURST, SoundEffectID.CLARITY, SoundEffectID.SHARP_EYE, SoundEffectID.MYSTIC_WILL, SoundEffectID.ROCK_SKIN, SoundEffectID.SUPERHUMAN_STRENGTH, SoundEffectID.IMPROVED_REFLEXES, SoundEffectID.RAPID_RESTORE, SoundEffectID.RAPID_HEAL, SoundEffectID.PROTECT_ITEMS, SoundEffectID.HAWK_EYE, SoundEffectID.MYSTIC_LORE, SoundEffectID.STEEL_SKIN, SoundEffectID.ULTIMATE_STRENGTH, SoundEffectID.INCREDIBLE_REFLEXES, SoundEffectID.PROTECT_FROM_MAGIC, SoundEffectID.PROTECT_FROM_MISSILES, SoundEffectID.PROTECT_FROM_MELEE, SoundEffectID.EAGLE_EYE, SoundEffectID.RT_DEADEYE_PRAYER_ACTIVATE_10, SoundEffectID.MYSTIC_MIGHT, SoundEffectID.RT_MYSTIC_VIGOUR_ACTIVATE, SoundEffectID.RETRIBUTION, SoundEffectID.REDEMPTION, SoundEffectID.SMITE, SoundEffectID.KR_CHIVALRY, SoundEffectID.KR_PIETY, SoundEffectID.TFA_ZEAL_PRAYER_ACTIVIATE_01, SoundEffectID.CANCEL_PRAYER); }
    return MusicPlugin.__f_PRAYER_SOUNDS;
  }
  static set PRAYER_SOUNDS(v) { MusicPlugin.__f_PRAYER_SOUNDS = v; MusicPlugin.__f_PRAYER_SOUNDS_done = true; }
  client;
  clientThread;
  musicConfig;
  chatboxPanelManager;
  searchInput;
  musicSearchButton;
  musicFilterButton;
  search = "";
  currentMusicFilter = null;

  static __fieldAnns = {
    client: { type: "Client", anns: ["Inject"] },
    clientThread: { type: "ClientThread", anns: ["Inject"], ctor: () => ClientThread },
    musicConfig: { type: "MusicConfig", anns: ["Inject"] },
    chatboxPanelManager: { type: "ChatboxPanelManager", anns: ["Inject"], ctor: () => ChatboxPanelManager },
    currentMusicFilter: { type: "MusicState", anns: ["Nullable"] },
  };

  constructor() {
    super();
  }

  static __clinitDone = false;
  static __clinit() {
    if (MusicPlugin.__clinitDone) return;
    MusicPlugin.__clinitDone = true;
  }

  startUp() {
    this.clientThread.invoke(() => {
      this.addMusicButtons();
      if ((this.client.getGameState() == GameState.LOGGED_IN))
      {
        if (this.musicConfig.muteAmbientSounds())
        {
          this.client.setGameState(GameState.LOADING);
          this.client.setAmbientSound(null);
        }
      }
});
  }

  shutDown() {
    let header = this.client.getWidget(InterfaceID.Music.NOW_PLAYING);
    if ((header != null))
    {
      header.deleteAllChildren();
    }
    (this.currentMusicFilter = null);
    (this.search = "");
    this.clientThread.invoke(() => {
      if (this.musicConfig.muteAmbientSounds())
      {
        if ((this.client.getGameState() == GameState.LOGGED_IN))
        {
          this.client.setGameState(GameState.LOADING);
        }
      }
});
  }

  getConfig(configManager) {
    return configManager.getConfig((MusicConfig).class);
  }

  onGameStateChanged(gameStateChanged) {
    let gameState = gameStateChanged.getGameState();
    if ((gameState == GameState.LOGIN_SCREEN))
    {
      (this.currentMusicFilter = null);
    }
    else
    if ((gameState == GameState.LOGGED_IN))
    {
      if (this.musicConfig.muteAmbientSounds())
      {
        this.client.getAmbientSoundEffects().clear();
      }
    }
  }

  onWidgetLoaded(widgetLoaded) {
    if ((widgetLoaded.getGroupId() == InterfaceID.MUSIC))
    {
      (this.currentMusicFilter = null);
      this.addMusicButtons();
    }
  }

  addMusicButtons() {
    let header = this.client.getWidget(InterfaceID.Music.NOW_PLAYING);
    if ((header == null))
    {
      return;
    }
    header.deleteAllChildren();
    (this.musicSearchButton = header.createChild((-1), WidgetType.GRAPHIC).setSpriteId(SpriteID.GeSmallicons.SEARCH).setSize(18, 17).setPos(5, 6, WidgetPositionMode.ABSOLUTE_RIGHT, WidgetPositionMode.ABSOLUTE_BOTTOM).setName("Search").setHasListener(true));
    this.musicSearchButton.setAction(1, "Open");
    this.musicSearchButton.setOnOpListener((e) => this.openSearch());
    this.musicSearchButton.revalidate();
    (this.musicFilterButton = header.createChild((-1), WidgetType.GRAPHIC).setSpriteId(SpriteID.OrbFiller.PRAYER).setSize(15, 15).setPos(25, 6, WidgetPositionMode.ABSOLUTE_RIGHT, WidgetPositionMode.ABSOLUTE_BOTTOM).setName("All").setHasListener(true));
    this.musicFilterButton.setAction(1, "Toggle");
    this.musicFilterButton.setOnOpListener((e) => this.toggleStatus());
    this.musicFilterButton.revalidate();
    this.updateFilterButton();
  }

  onVarClientIntChanged(varClientIntChanged) {
    if ((this.isChatboxOpen() && (!this.isOnMusicTab())))
    {
      this.chatboxPanelManager.close();
    }
  }

  onConfigChanged(configChanged) {
    if (__eq(configChanged.getGroup(), MusicConfig.GROUP))
    {
      this.clientThread.invoke(() => {
        if (__eq(MusicConfig.MUTE_AMBIENT_SOUNDS, configChanged.getKey()))
        {
          if ((this.client.getGameState() == GameState.LOGGED_IN))
          {
            this.client.setGameState(GameState.LOADING);
            if (this.musicConfig.muteAmbientSounds())
            {
              this.client.setAmbientSound(null);
            }
          }
        }
});
    }
  }

  onVarbitChanged(ev) {
    if ((ev.getVarbitId() == VarbitID.SETTINGS_MUSIC_PLAYER_HIDE_TRACKS))
    {
      (this.currentMusicFilter = null);
      this.updateFilterButton();
    }
  }

  onScriptCallbackEvent(ev) {
    if (__eq("musicTrackFilter", ev.getEventName()))
    {
      let override = (-1);
      if ((this.currentMusicFilter != null))
      {
        let unlocked = (this.client.getIntStack()[(this.client.getIntStackSize() - 1)] != 0);
        switch (this.currentMusicFilter) {
          case (typeof ALL === 'undefined' ? null : ALL):
          case (typeof LOCKED === 'undefined' ? null : LOCKED):
          case (typeof UNLOCKED === 'undefined' ? null : UNLOCKED):
        }
      }
      if ((!Strings.isNullOrEmpty(this.search)))
      {
        let dbrow = this.client.getIntStack()[(this.client.getIntStackSize() - 2)];
        let displayName = this.client.getDBTableField(dbrow, DBTableID.Music.COL_DISPLAYNAME, 0);
        if (((displayName.length > 0) && (!displayName[0].toLowerCase().contains(this.search))))
        {
          (override = 0);
        }
      }
      (this.client.getIntStack()[(this.client.getIntStackSize() - 3)] = override);
    }
  }

  isOnMusicTab() {
    return (this.client.getVarcIntValue(VarClientID.TOPLEVEL_PANEL) == 13);
  }

  isChatboxOpen() {
    return ((this.searchInput != null) && (this.chatboxPanelManager.getCurrentInput() == this.searchInput));
  }

  toggleStatus() {
    let states = MusicState.values();
    if ((this.currentMusicFilter == null))
    {
      let state = this.client.getVarbitValue(VarbitID.SETTINGS_MUSIC_PLAYER_HIDE_TRACKS);
      (this.currentMusicFilter = states[state]);
    }
    (this.currentMusicFilter = states[((this.currentMusicFilter.ordinal() + 1) % states.length)]);
    this.updateFilterButton();
    this.client.playSoundEffect(SoundEffectID.INTERFACE_SELECT1);
    this.redrawList();
  }

  updateFilterButton() {
    let filter = this.currentMusicFilter;
    if ((filter == null))
    {
      let state = this.client.getVarbitValue(VarbitID.SETTINGS_MUSIC_PLAYER_HIDE_TRACKS);
      (filter = MusicState.values()[state]);
    }
    this.musicFilterButton.setSpriteId(filter.getSpriteID());
    this.musicFilterButton.setName(filter.getName());
  }

  redrawList() {
    let transmitListenerWidget = this.client.getWidget(InterfaceID.Music.INNER);
    if (((transmitListenerWidget != null) && (transmitListenerWidget.getOnVarTransmitListener() != null)))
    {
      this.client.runScript(transmitListenerWidget.getOnVarTransmitListener());
    }
  }

  openSearch() {
    this.updateFilter("");
    this.client.playSoundEffect(SoundEffectID.INTERFACE_SELECT1);
    this.musicSearchButton.setAction(1, "Close");
    this.musicSearchButton.setOnOpListener((e) => this.closeSearch());
    (this.searchInput = this.chatboxPanelManager.openTextInput("Search music list").onChanged((s) => this.clientThread.invokeLater(() => this.updateFilter(s.trim()))).onDone((s) => false).onClose(() => {
      this.clientThread.invokeLater(() => this.updateFilter(""));
      this.musicSearchButton.setOnOpListener((e) => this.openSearch());
      this.musicSearchButton.setAction(1, "Open");
}).build());
  }

  closeSearch() {
    this.updateFilter("");
    this.chatboxPanelManager.close();
    this.client.playSoundEffect(SoundEffectID.INTERFACE_SELECT1);
  }

  updateFilter(input) {
    (this.search = input.toLowerCase());
    this.redrawList();
  }

  onAreaSoundEffectPlayed(areaSoundEffectPlayed) {
    let source = areaSoundEffectPlayed.getSource();
    let soundId = areaSoundEffectPlayed.getSoundId();
    if (((source == this.client.getLocalPlayer()) && this.musicConfig.muteOwnAreaSounds()))
    {
      areaSoundEffectPlayed.consume();
    }
    else
    if ((((source != this.client.getLocalPlayer()) && ((source instanceof Player) || ((source == null) && MusicPlugin.SOURCELESS_PLAYER_SOUNDS.contains(soundId)))) && this.musicConfig.muteOtherAreaSounds()))
    {
      areaSoundEffectPlayed.consume();
    }
    else
    if (((source instanceof NPC) && this.musicConfig.muteNpcAreaSounds()))
    {
      areaSoundEffectPlayed.consume();
    }
    else
    if ((((source == null) && (!MusicPlugin.SOURCELESS_PLAYER_SOUNDS.contains(soundId))) && this.musicConfig.muteEnvironmentAreaSounds()))
    {
      areaSoundEffectPlayed.consume();
    }
  }

  onSoundEffectPlayed(soundEffectPlayed) {
    if ((this.musicConfig.mutePrayerSounds() && MusicPlugin.PRAYER_SOUNDS.contains(soundEffectPlayed.getSoundId())))
    {
      soundEffectPlayed.consume();
    }
  }

  onAmbientSoundEffectCreated(ev) {
    if (this.musicConfig.muteAmbientSounds())
    {
      ev.getWorldView().getAmbientSoundEffects().clear();
    }
  }

  onAmbientSoundChanged(event) {
    if (this.musicConfig.muteAmbientSounds())
    {
      this.client.setAmbientSound(null);
    }
  }

}


export class MusicState {
  static ALL = Object.assign(new MusicState(), { __enumName: "ALL" });
  static UNLOCKED = Object.assign(new MusicState(), { __enumName: "UNLOCKED" });
  static LOCKED = Object.assign(new MusicState(), { __enumName: "LOCKED" });
  name() { return this.__enumName; }
  static values() { return [MusicState.ALL, MusicState.UNLOCKED, MusicState.LOCKED]; }

  name;
  spriteID = 0;

  static __clinitDone = false;
  static __clinit() {
    if (MusicState.__clinitDone) return;
    MusicState.__clinitDone = true;
  }

}

