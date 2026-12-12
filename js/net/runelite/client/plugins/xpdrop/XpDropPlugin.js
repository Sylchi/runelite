import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { XpDropConfig } from './XpDropConfig.js';
import { Multimap } from '../../../../../../tools/runtime/com/google/common/collect/Multimap.js';
import { Color } from '../../../../../../tools/runtime/java/awt/Color.js';
import { Arrays } from '../../../../../../tools/runtime/java/util/Arrays.js';
import { Collection } from '../../../../../../tools/runtime/java/util/Collection.js';
import { Collections } from '../../../../../../tools/runtime/java/util/Collections.js';
import { EnumMap } from '../../../../../../tools/runtime/java/util/EnumMap.js';
import { List } from '../../../../../../tools/runtime/java/util/List.js';
import { Objects } from '../../../../../../tools/runtime/java/util/Objects.js';
import { Collectors } from '../../../../../../tools/runtime/java/util/stream/Collectors.js';
import { Client } from '../../../api/Client.js';
import { EnumComposition } from '../../../api/EnumComposition.js';
import { EnumID } from '../../../api/EnumID.js';
import { Prayer } from '../../../api/Prayer.js';
import { XPDROPS_SETDROPSIZE } from '../../../api/ScriptID.js';
import { XPDROP_DISABLED } from '../../../api/ScriptID.js';
import { Skill } from '../../../api/Skill.js';
import { GameTick } from '../../../api/events/GameTick.js';
import { ScriptPreFired } from '../../../api/events/ScriptPreFired.js';
import { StatChanged } from '../../../api/events/StatChanged.js';
import { SpriteID } from '../../../api/gameval/SpriteID.js';
import { VarbitID } from '../../../api/gameval/VarbitID.js';
import { Widget } from '../../../api/widgets/Widget.js';
import { ConfigManager } from '../../config/ConfigManager.js';
import { Plugin } from '../Plugin.js';
import { Integer } from '../../../../../../tools/runtime/java/lang/Integer.js';

export class XpDropPlugin extends Plugin {
  static __f_PRAYER_TYPE_done = false;
  static get PRAYER_TYPE() {
    if (!XpDropPlugin.__f_PRAYER_TYPE_done) { XpDropPlugin.__f_PRAYER_TYPE_done = true; XpDropPlugin.__f_PRAYER_TYPE = new ImmutableMultimap.Builder().put(Prayer.BURST_OF_STRENGTH, PrayerType.MELEE).put(Prayer.CLARITY_OF_THOUGHT, PrayerType.MELEE).put(Prayer.SHARP_EYE, PrayerType.RANGE).put(Prayer.MYSTIC_WILL, PrayerType.MAGIC).put(Prayer.SUPERHUMAN_STRENGTH, PrayerType.MELEE).put(Prayer.IMPROVED_REFLEXES, PrayerType.MELEE).put(Prayer.HAWK_EYE, PrayerType.RANGE).put(Prayer.MYSTIC_LORE, PrayerType.MAGIC).put(Prayer.ULTIMATE_STRENGTH, PrayerType.MELEE).put(Prayer.INCREDIBLE_REFLEXES, PrayerType.MELEE).put(Prayer.EAGLE_EYE, PrayerType.RANGE).put(Prayer.DEADEYE, PrayerType.RANGE).put(Prayer.MYSTIC_MIGHT, PrayerType.MAGIC).put(Prayer.MYSTIC_VIGOUR, PrayerType.MAGIC).put(Prayer.CHIVALRY, PrayerType.MELEE).put(Prayer.PIETY, PrayerType.MELEE).put(Prayer.ZEAL, PrayerType.MELEE).put(Prayer.RIGOUR, PrayerType.RANGE).put(Prayer.AUGURY, PrayerType.MAGIC).put(Prayer.RP_ANCIENT_STRENGTH, PrayerType.MELEE).put(Prayer.RP_ANCIENT_SIGHT, PrayerType.RANGE).put(Prayer.RP_ANCIENT_WILL, PrayerType.MAGIC).putAll(Prayer.RP_TRINITAS, PrayerType.MELEE, PrayerType.RANGE, PrayerType.MAGIC).put(Prayer.RP_DECIMATE, PrayerType.MELEE).put(Prayer.RP_ANNIHILATE, PrayerType.RANGE).put(Prayer.RP_VAPORISE, PrayerType.MAGIC).putAll(Prayer.RP_INTENSIFY, PrayerType.MELEE, PrayerType.RANGE, PrayerType.MAGIC).build(); }
    return XpDropPlugin.__f_PRAYER_TYPE;
  }
  static set PRAYER_TYPE(v) { XpDropPlugin.__f_PRAYER_TYPE = v; XpDropPlugin.__f_PRAYER_TYPE_done = true; }
  client;
  config;
  tickCounter = 0;
  previousExpGained = 0;
  hasDropped = false;
  xpdropColor = 0;
  lastSkill = null;
  previousSkillExpTable = new EnumMap((Skill).class);

  static __fieldAnns = {
    client: { type: "Client", anns: ["Inject"] },
    config: { type: "XpDropConfig", anns: ["Inject"] },
  };

  constructor() {
    super();
  }

  static __clinitDone = false;
  static __clinit() {
    if (XpDropPlugin.__clinitDone) return;
    XpDropPlugin.__clinitDone = true;
  }

  provideConfig(configManager) {
    return configManager.getConfig((XpDropConfig).class);
  }

  onScriptPreFired(scriptPreFired) {
    if ((scriptPreFired.getScriptId() == XPDROPS_SETDROPSIZE))
    {
      let intStack = this.client.getIntStack();
      let intStackSize = this.client.getIntStackSize();
      let widgetId = intStack[(intStackSize - 4)];
      this.processXpDrop(widgetId);
    }
  }

  processXpDrop(widgetId) {
    let xpdrop = this.client.getWidget(widgetId);
    let children = xpdrop.getChildren();
    let text = children[0];
    let prayers = this.getActivePrayerType();
    if (__isEmpty(prayers))
    {
      this.hideSkillIcons(xpdrop);
      this.resetTextColor(text);
      return;
    }
    let xpDropTypes = Arrays.stream(children).skip(1).filter(__mref(Objects, "nonNull")).map(__mref(Widget, "getSpriteId")).map((id) => {
      if ((((id == SpriteID.Staticons.ATTACK) || (id == SpriteID.Staticons.STRENGTH)) || (id == SpriteID.Staticons.DEFENCE)))
      {
        return PrayerType.MELEE;
      }
      if ((id == SpriteID.Staticons.RANGED))
      {
        return PrayerType.RANGE;
      }
      if ((id == SpriteID.Staticons.MAGIC))
      {
        return PrayerType.MAGIC;
      }
      return null;
}).filter(__mref(Objects, "nonNull")).distinct().collect(Collectors.toList());
    if (xpDropTypes.contains(PrayerType.RANGE))
    {
      if (prayers.contains(PrayerType.RANGE))
      {
        (this.xpdropColor = this.config.getRangePrayerColor().getRGB());
      }
    }
    else
    if (xpDropTypes.contains(PrayerType.MAGIC))
    {
      if (prayers.contains(PrayerType.MAGIC))
      {
        (this.xpdropColor = this.config.getMagePrayerColor().getRGB());
      }
    }
    else
    if (xpDropTypes.contains(PrayerType.MELEE))
    {
      if (prayers.contains(PrayerType.MELEE))
      {
        (this.xpdropColor = this.config.getMeleePrayerColor().getRGB());
      }
    }
    if ((this.xpdropColor != 0))
    {
      text.setTextColor(this.xpdropColor);
    }
    else
    {
      this.resetTextColor(text);
    }
    this.hideSkillIcons(xpdrop);
  }

  resetTextColor(widget) {
    let standardColor = this.config.standardColor();
    if ((standardColor != null))
    {
      let color = standardColor.getRGB();
      widget.setTextColor(color);
    }
    else
    {
      let colorEnum = this.client.getEnum(EnumID.XPDROP_COLORS);
      let defaultColorId = this.client.getVarbitValue(VarbitID.XPDROPS_COLOUR);
      let color = colorEnum.getIntValue(defaultColorId);
      widget.setTextColor(color);
    }
  }

  hideSkillIcons(xpdrop) {
    if (this.config.hideSkillIcons())
    {
      let children = xpdrop.getChildren();
      Arrays.fill(children, 1, children.length, null);
    }
  }

  getActivePrayerType() {
    for (const prayer of XpDropPlugin.PRAYER_TYPE.keySet())
    {
      if ((this.client.getServerVarbitValue(prayer.getVarbit()) == 1))
      {
        return XpDropPlugin.PRAYER_TYPE.get_(prayer);
      }
    }
    return Collections.emptyList();
  }

  onGameTick(tick) {
    (this.xpdropColor = 0);
    let fakeTickDelay = this.config.fakeXpDropDelay();
    if (((fakeTickDelay == 0) || (this.lastSkill == null)))
    {
      return;
    }
    if (this.hasDropped)
    {
      (this.hasDropped = false);
      (this.tickCounter = 0);
      return;
    }
    if ((((this.tickCounter++) % fakeTickDelay) != 0))
    {
      return;
    }
    this.client.runScript(XPDROP_DISABLED, this.lastSkill.ordinal(), this.previousExpGained);
  }

  onStatChanged(statChanged) {
    let skill = statChanged.getSkill();
    let xp = statChanged.getXp();
    (this.lastSkill = skill);
    let previous = this.previousSkillExpTable.put(skill, xp);
    if ((previous != null))
    {
      (this.previousExpGained = (xp - previous));
      (this.hasDropped = true);
    }
  }

}


export class PrayerType {
  static MELEE = Object.assign(new PrayerType(), { __enumName: "MELEE" });
  static RANGE = Object.assign(new PrayerType(), { __enumName: "RANGE" });
  static MAGIC = Object.assign(new PrayerType(), { __enumName: "MAGIC" });
  name() { return this.__enumName; }
  static values() { return [PrayerType.MELEE, PrayerType.RANGE, PrayerType.MAGIC]; }

  static __clinitDone = false;
  static __clinit() {
    if (PrayerType.__clinitDone) return;
    PrayerType.__clinitDone = true;
  }

}

