import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { IOException } from '../../../../../../tools/runtime/java/io/IOException.js';
import { Client } from '../../../api/Client.js';
import { EquipmentInventorySlot } from '../../../api/EquipmentInventorySlot.js';
import { Item } from '../../../api/Item.js';
import { ItemContainer } from '../../../api/ItemContainer.js';
import { ScriptID } from '../../../api/ScriptID.js';
import { Skill } from '../../../api/Skill.js';
import { ScriptPreFired } from '../../../api/events/ScriptPreFired.js';
import { InterfaceID } from '../../../api/gameval/InterfaceID.js';
import { InventoryID } from '../../../api/gameval/InventoryID.js';
import { ItemID } from '../../../api/gameval/ItemID.js';
import { SpriteID } from '../../../api/gameval/SpriteID.js';
import { VarPlayerID } from '../../../api/gameval/VarPlayerID.js';
import { VarbitID } from '../../../api/gameval/VarbitID.js';
import { JavaScriptCallback } from '../../../api/widgets/JavaScriptCallback.js';
import { Widget } from '../../../api/widgets/Widget.js';
import { WidgetPositionMode } from '../../../api/widgets/WidgetPositionMode.js';
import { WidgetType } from '../../../api/widgets/WidgetType.js';
import { WidgetUtil } from '../../../api/widgets/WidgetUtil.js';
import { ClientThread } from '../../callback/ClientThread.js';
import { EventBus } from '../../eventbus/EventBus.js';
import { LinkBrowser } from '../../util/LinkBrowser.js';
import { OkHttpClient } from '../../../../../../tools/runtime/okhttp3/OkHttpClient.js';
import { Math } from '../../../../../../tools/runtime/java/lang/Math.js';
import { Runnable } from '../../../../../../tools/runtime/java/lang/Runnable.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';

export class WikiDpsManager {
  static __f_SPRITE_IDS_INACTIVE_done = false;
  static get SPRITE_IDS_INACTIVE() {
    if (!WikiDpsManager.__f_SPRITE_IDS_INACTIVE_done) { WikiDpsManager.__f_SPRITE_IDS_INACTIVE_done = true; WikiDpsManager.__f_SPRITE_IDS_INACTIVE = [SpriteID.TRADEBACKING_LIGHT, SpriteID.V2StoneButtonOut.A_TOP_LEFT, SpriteID.V2StoneButtonOut.A_TOP_RIGHT, SpriteID.V2StoneButtonOut.A_BOTTOM_LEFT, SpriteID.V2StoneButtonOut.A_BOTTOM_RIGHT, SpriteID.V2StoneButtonOut.A_MAP_EDGE_LEFT, SpriteID.V2StoneButtonOut.A_MAP_EDGE_TOP, SpriteID.V2StoneButtonOut.A_MAP_EDGE_RIGHT, SpriteID.V2StoneButtonOut.A_MAP_EDGE_BOTTOM]; }
    return WikiDpsManager.__f_SPRITE_IDS_INACTIVE;
  }
  static set SPRITE_IDS_INACTIVE(v) { WikiDpsManager.__f_SPRITE_IDS_INACTIVE = v; WikiDpsManager.__f_SPRITE_IDS_INACTIVE_done = true; }
  static __f_SPRITE_IDS_ACTIVE_done = false;
  static get SPRITE_IDS_ACTIVE() {
    if (!WikiDpsManager.__f_SPRITE_IDS_ACTIVE_done) { WikiDpsManager.__f_SPRITE_IDS_ACTIVE_done = true; WikiDpsManager.__f_SPRITE_IDS_ACTIVE = [SpriteID.TRADEBACKING_DARK, SpriteID.V2StoneButtonIn.A_TOP_LEFT, SpriteID.V2StoneButtonIn.A_TOP_RIGHT, SpriteID.V2StoneButtonIn.A_BOTTOM_LEFT, SpriteID.V2StoneButtonIn.A_BOTTOM_RIGHT, SpriteID.V2StoneButtonIn.A_LEFT, SpriteID.V2StoneButtonIn.A_TOP, SpriteID.V2StoneButtonIn.A_RIGHT, SpriteID.V2StoneButtonIn.A_BOTTOM]; }
    return WikiDpsManager.__f_SPRITE_IDS_ACTIVE;
  }
  static set SPRITE_IDS_ACTIVE(v) { WikiDpsManager.__f_SPRITE_IDS_ACTIVE = v; WikiDpsManager.__f_SPRITE_IDS_ACTIVE_done = true; }
  static __f_FONT_COLOUR_INACTIVE_done = false;
  static get FONT_COLOUR_INACTIVE() {
    if (!WikiDpsManager.__f_FONT_COLOUR_INACTIVE_done) { WikiDpsManager.__f_FONT_COLOUR_INACTIVE_done = true; WikiDpsManager.__f_FONT_COLOUR_INACTIVE = 16750623; }
    return WikiDpsManager.__f_FONT_COLOUR_INACTIVE;
  }
  static set FONT_COLOUR_INACTIVE(v) { WikiDpsManager.__f_FONT_COLOUR_INACTIVE = v; WikiDpsManager.__f_FONT_COLOUR_INACTIVE_done = true; }
  static __f_FONT_COLOUR_ACTIVE_done = false;
  static get FONT_COLOUR_ACTIVE() {
    if (!WikiDpsManager.__f_FONT_COLOUR_ACTIVE_done) { WikiDpsManager.__f_FONT_COLOUR_ACTIVE_done = true; WikiDpsManager.__f_FONT_COLOUR_ACTIVE = 16777215; }
    return WikiDpsManager.__f_FONT_COLOUR_ACTIVE;
  }
  static set FONT_COLOUR_ACTIVE(v) { WikiDpsManager.__f_FONT_COLOUR_ACTIVE = v; WikiDpsManager.__f_FONT_COLOUR_ACTIVE_done = true; }
  static __f_UI_ENDPOINT_done = false;
  static get UI_ENDPOINT() {
    if (!WikiDpsManager.__f_UI_ENDPOINT_done) { WikiDpsManager.__f_UI_ENDPOINT_done = true; WikiDpsManager.__f_UI_ENDPOINT = "https://tools.runescape.wiki/osrs-dps/"; }
    return WikiDpsManager.__f_UI_ENDPOINT;
  }
  static set UI_ENDPOINT(v) { WikiDpsManager.__f_UI_ENDPOINT = v; WikiDpsManager.__f_UI_ENDPOINT_done = true; }
  static __f_SHORTLINK_ENDPOINT_done = false;
  static get SHORTLINK_ENDPOINT() {
    if (!WikiDpsManager.__f_SHORTLINK_ENDPOINT_done) { WikiDpsManager.__f_SHORTLINK_ENDPOINT_done = true; WikiDpsManager.__f_SHORTLINK_ENDPOINT = "https://tools.runescape.wiki/osrs-dps/shortlink"; }
    return WikiDpsManager.__f_SHORTLINK_ENDPOINT;
  }
  static set SHORTLINK_ENDPOINT(v) { WikiDpsManager.__f_SHORTLINK_ENDPOINT = v; WikiDpsManager.__f_SHORTLINK_ENDPOINT_done = true; }
  client;
  clientThread;
  eventBus;
  okHttpClient;
  gson;

  static log = {
    trace() {},
    debug() {},
    info() {},
    warn() {},
    error() {},
  };

  static __ctorParams = {
    5: [{ type: "Client" }, { type: "ClientThread", ctor: () => ClientThread }, { type: "EventBus", ctor: () => EventBus }, { type: "OkHttpClient", ctor: () => OkHttpClient }, { type: "Gson" }],
  };

  constructor(client, clientThread, eventBus, okHttpClient, gson) {
    (this.client = client);
    (this.clientThread = clientThread);
    (this.eventBus = eventBus);
    (this.okHttpClient = okHttpClient);
    (this.gson = gson);
  }

  static __clinitDone = false;
  static __clinit() {
    if (WikiDpsManager.__clinitDone) return;
    WikiDpsManager.__clinitDone = true;
  }

  startUp() {
    this.eventBus.register(this);
    this.clientThread.invokeLater(__mref(this, "rebuild"));
  }

  shutDown() {
    this.eventBus.unregister(this);
    this.clientThread.invokeLater(__mref(this, "rebuild"));
  }

  onScriptPreFired(event) {
    if ((event.getScriptId() == ScriptID.EQUIPMENT_SET_STAT_BONUS_SETUP))
    {
      let args = event.getScriptEvent().getArguments();
      let layer = ((args[1]) | 0);
      WikiDpsManager.log.debug("EQUIPMENT_SET_STAT_BONUS_SETUP: layer {}.{}", WidgetUtil.componentToInterface(layer), WidgetUtil.componentToId(layer));
      this.clientThread.invokeLater(() => this.addButton(layer, __mref(this, "launch")));
    }
  }

  addButton(btnLayer, onClick) {
    let setBonus = this.client.getWidget(btnLayer);
    let parent = setBonus.getParent();
    let btnChld = setBonus.getChildren();
    let padding = 4;
    setBonus.setOriginalX(Math.max(((setBonus.getOriginalX() - (Math.trunc(setBonus.getOriginalWidth() / 2))) - padding), padding)).revalidate();
    let w = setBonus.getOriginalWidth();
    let h = setBonus.getOriginalHeight();
    let x = ((setBonus.getOriginalX() + setBonus.getOriginalWidth()) + padding);
    let y = setBonus.getOriginalY();
    let spriteWidgets = new Array(9);
    let bgWidth = (w - btnChld[0].getOriginalWidth());
    let bgHeight = (h - btnChld[0].getOriginalHeight());
    let bgX = ((x + btnChld[0].getOriginalX()) + (Math.trunc((w - bgWidth) / 2)));
    let bgY = ((y + btnChld[0].getOriginalY()) + (Math.trunc((h - bgHeight) / 2)));
    (spriteWidgets[0] = parent.createChild((-1), WidgetType.GRAPHIC).setSpriteId(btnChld[0].getSpriteId()).setPos(bgX, bgY).setSize(bgWidth, bgHeight).setYPositionMode(setBonus.getYPositionMode()));
    spriteWidgets[0].revalidate();
    for (let i = 1; (i < 9); (i++))
    {
      let c = (spriteWidgets[i] = parent.createChild((-1), WidgetType.GRAPHIC).setSpriteId(btnChld[i].getSpriteId()).setSize(btnChld[i].getOriginalWidth(), btnChld[i].getOriginalHeight()));
      if ((setBonus.getYPositionMode() == WidgetPositionMode.ABSOLUTE_CENTER))
      {
        c.setPos((x + btnChld[i].getOriginalX()), ((y - (Math.trunc(((setBonus.getHeight() - btnChld[i].getHeight()) + 1) / 2))) + btnChld[i].getOriginalY())).setYPositionMode(setBonus.getYPositionMode());
      }
      else
      {
        c.setPos((x + btnChld[i].getOriginalX()), (y + btnChld[i].getOriginalY()));
      }
      spriteWidgets[i].revalidate();
    }
    let text = parent.createChild((-1), WidgetType.TEXT).setText("View DPS").setTextColor(WikiDpsManager.FONT_COLOUR_INACTIVE).setFontId(btnChld[9].getFontId()).setTextShadowed(btnChld[9].getTextShadowed()).setXTextAlignment(btnChld[9].getXTextAlignment()).setYTextAlignment(btnChld[9].getYTextAlignment()).setPos(x, y).setSize(w, h).setYPositionMode(setBonus.getYPositionMode());
    text.revalidate();
    text.setHasListener(true);
    text.setOnMouseOverListener((ev) => {
      for (let i = 0; (i <= 8); (i++))
      {
        spriteWidgets[i].setSpriteId(WikiDpsManager.SPRITE_IDS_ACTIVE[i]);
      }
      text.setTextColor(WikiDpsManager.FONT_COLOUR_ACTIVE);
});
    text.setOnMouseLeaveListener((ev) => {
      for (let i = 0; (i <= 8); (i++))
      {
        spriteWidgets[i].setSpriteId(WikiDpsManager.SPRITE_IDS_INACTIVE[i]);
      }
      text.setTextColor(WikiDpsManager.FONT_COLOUR_INACTIVE);
});
    text.setAction(0, "View DPS on OSRS Wiki");
    text.setOnOpListener((ev) => onClick.run());
    parent.revalidate();
  }

  rebuild() {
    let w = this.client.getWidget(InterfaceID.Equipment.NEXT_PAGE);
    if ((w != null))
    {
      let listener = w.getOnLoadListener();
      this.client.runScript(listener);
      w.getParent().deleteAllChildren();
    }
    (w = this.client.getWidget(InterfaceID.Bankmain.NEXT_PAGE));
    if ((w != null))
    {
      let listener = w.getOnLoadListener();
      this.client.runScript(listener);
      w.getParent().deleteAllChildren();
    }
  }

  createEquipmentObject(itemContainer, slot) {
    if ((itemContainer == null))
    {
      return null;
    }
    if ((((slot == EquipmentInventorySlot.BOOTS) && (itemContainer.count() == 1)) && itemContainer.contains(ItemID.CHEFS_HAT)))
    {
      let o = new JsonObject();
      o.addProperty("id", ItemID.TEMPLETREK_SNAIL_SHELL);
      return o;
    }
    let item = itemContainer.getItem(slot.getSlotIdx());
    if ((item != null))
    {
      let o = new JsonObject();
      o.addProperty("id", item.getId());
      return o;
    }
    return null;
  }

  buildShortlinkData() {
    let j = new JsonObject();
    let loadouts = new JsonArray();
    let eqContainer = this.client.getItemContainer(InventoryID.WORN);
    let l = new JsonObject();
    let eq = new JsonObject();
    eq.add("ammo", this.createEquipmentObject(eqContainer, EquipmentInventorySlot.AMMO));
    eq.add("body", this.createEquipmentObject(eqContainer, EquipmentInventorySlot.BODY));
    eq.add("cape", this.createEquipmentObject(eqContainer, EquipmentInventorySlot.CAPE));
    eq.add("feet", this.createEquipmentObject(eqContainer, EquipmentInventorySlot.BOOTS));
    eq.add("hands", this.createEquipmentObject(eqContainer, EquipmentInventorySlot.GLOVES));
    eq.add("head", this.createEquipmentObject(eqContainer, EquipmentInventorySlot.HEAD));
    eq.add("legs", this.createEquipmentObject(eqContainer, EquipmentInventorySlot.LEGS));
    eq.add("neck", this.createEquipmentObject(eqContainer, EquipmentInventorySlot.AMULET));
    eq.add("ring", this.createEquipmentObject(eqContainer, EquipmentInventorySlot.RING));
    eq.add("shield", this.createEquipmentObject(eqContainer, EquipmentInventorySlot.SHIELD));
    eq.add("weapon", this.createEquipmentObject(eqContainer, EquipmentInventorySlot.WEAPON));
    l.add("equipment", eq);
    let skills = new JsonObject();
    skills.addProperty("atk", this.client.getRealSkillLevel(Skill.ATTACK));
    skills.addProperty("def", this.client.getRealSkillLevel(Skill.DEFENCE));
    skills.addProperty("hp", this.client.getRealSkillLevel(Skill.HITPOINTS));
    skills.addProperty("magic", this.client.getRealSkillLevel(Skill.MAGIC));
    skills.addProperty("mining", this.client.getRealSkillLevel(Skill.MINING));
    skills.addProperty("prayer", this.client.getRealSkillLevel(Skill.PRAYER));
    skills.addProperty("ranged", this.client.getRealSkillLevel(Skill.RANGED));
    skills.addProperty("str", this.client.getRealSkillLevel(Skill.STRENGTH));
    l.add("skills", skills);
    let buffs = new JsonObject();
    buffs.addProperty("inWilderness", (this.client.getVarbitValue(VarbitID.INSIDE_WILDERNESS) == 1));
    buffs.addProperty("kandarinDiary", (this.client.getVarbitValue(VarbitID.KANDARIN_DIARY_HARD_COMPLETE) == 1));
    buffs.addProperty("onSlayerTask", (this.client.getVarpValue(VarPlayerID.SLAYER_COUNT) > 0));
    buffs.addProperty("chargeSpell", (this.client.getVarpValue(VarPlayerID.MAGEARENA_CHARGE) > 0));
    l.add("buffs", buffs);
    l.addProperty("name", this.client.getLocalPlayer().getName());
    loadouts.add(l);
    j.add("loadouts", loadouts);
    return j;
  }

  launch() {
    let jsonBody = this.buildShortlinkData();
    let request = new Request.Builder().url(WikiDpsManager.SHORTLINK_ENDPOINT).post(RequestBody.create(MediaType.parse("application/json; charset=utf-8"), jsonBody.toString())).build();
    this.okHttpClient.newCall(request).enqueue(new (class extends Callback { onFailure(call, e) {
      WikiDpsManager.log.warn("Failed to create shortlink for DPS calculator", e);
}
onResponse(call, response) {
      {
        const response = response;
        try {
          if ((response.isSuccessful() && (response.body() != null)))
          {
            let resp = this.gson.fromJson(response.body().charStream(), (ShortlinkResponse).class);
            LinkBrowser.browse(((WikiDpsManager.UI_ENDPOINT + "?id=") + resp.data));
          }
          else
          {
            WikiDpsManager.log.warn("Failed to create shortlink for DPS calculator: http status {}", response.code());
          }
        }
        finally
        {
          response.close();
        }
      }
}
 })());
  }

}


export class ShortlinkResponse {
  data;

  static __clinitDone = false;
  static __clinit() {
    if (ShortlinkResponse.__clinitDone) return;
    ShortlinkResponse.__clinitDone = true;
  }

}

