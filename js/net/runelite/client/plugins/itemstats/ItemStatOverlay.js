import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { Positivity } from './Positivity.js';
import { Color } from '../../../../../../tools/runtime/java/awt/Color.js';
import { Graphics2D } from '../../../../../../tools/runtime/java/awt/Graphics2D.js';
import { Duration } from '../../../../../../tools/runtime/java/time/Duration.js';
import { Client } from '../../../api/Client.js';
import { EquipmentInventorySlot } from '../../../api/EquipmentInventorySlot.js';
import { Item } from '../../../api/Item.js';
import { ItemContainer } from '../../../api/ItemContainer.js';
import { MenuEntry } from '../../../api/MenuEntry.js';
import { InterfaceID } from '../../../api/gameval/InterfaceID.js';
import { InventoryID } from '../../../api/gameval/InventoryID.js';
import { Widget } from '../../../api/widgets/Widget.js';
import { WidgetUtil } from '../../../api/widgets/WidgetUtil.js';
import { ItemEquipmentStats } from '../../game/ItemEquipmentStats.js';
import { ItemManager } from '../../game/ItemManager.js';
import { ItemStats } from '../../game/ItemStats.js';
import { PotionDuration } from './potions/PotionDuration.js';
import { JagexColors } from '../../ui/JagexColors.js';
import { Overlay } from '../../ui/overlay/Overlay.js';
import { Tooltip } from '../../ui/overlay/tooltip/Tooltip.js';
import { TooltipManager } from '../../ui/overlay/tooltip/TooltipManager.js';
import { ColorUtil } from '../../util/ColorUtil.js';
import { QuantityFormatter } from '../../util/QuantityFormatter.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';
import { StringBuilder } from '../../../../../../tools/runtime/java/lang/StringBuilder.js';
import { Effect } from './Effect.js';
import { ItemStatChanges } from './ItemStatChanges.js';
import { ItemStatConfig } from './ItemStatConfig.js';
import { StatChange } from './StatChange.js';
import { StatsChanges } from './StatsChanges.js';

export class ItemStatOverlay extends Overlay {
  static __f_UNARMED_done = false;
  static get UNARMED() {
    if (!ItemStatOverlay.__f_UNARMED_done) { ItemStatOverlay.__f_UNARMED_done = true; ItemStatOverlay.__f_UNARMED = new ItemStats(true, 0, 0, ItemEquipmentStats.builder().aspeed(4).build()); }
    return ItemStatOverlay.__f_UNARMED;
  }
  static set UNARMED(v) { ItemStatOverlay.__f_UNARMED = v; ItemStatOverlay.__f_UNARMED_done = true; }
  client;
  itemManager;
  tooltipManager;
  statChanges;
  config;

  static __fieldAnns = {
    client: { type: "Client", anns: ["Inject"] },
    itemManager: { type: "ItemManager", anns: ["Inject"], ctor: () => ItemManager },
    tooltipManager: { type: "TooltipManager", anns: ["Inject"], ctor: () => TooltipManager },
    statChanges: { type: "ItemStatChanges", anns: ["Inject"], ctor: () => ItemStatChanges },
    config: { type: "ItemStatConfig", anns: ["Inject"], ctor: () => ItemStatConfig },
  };

  constructor() {
    super();
  }

  static __clinitDone = false;
  static __clinit() {
    if (ItemStatOverlay.__clinitDone) return;
    ItemStatOverlay.__clinitDone = true;
  }

  render(graphics) {
    if ((this.client.isMenuOpen() || (((!this.config.relative()) && (!this.config.absolute())) && (!this.config.theoretical()))))
    {
      return null;
    }
    let menu = this.client.getMenuEntries();
    let menuSize = menu.length;
    if ((menuSize <= 0))
    {
      return null;
    }
    let entry = menu[(menuSize - 1)];
    let widget = entry.getWidget();
    if ((widget == null))
    {
      return null;
    }
    let group = WidgetUtil.componentToInterface(widget.getId());
    let itemId = (-1);
    if (((group == InterfaceID.WORNITEMS) || ((group == InterfaceID.BANKMAIN) && (widget.getParentId() == InterfaceID.Bankside.WORNOPS))))
    {
      let widgetItem = widget.getChild(1);
      if ((widgetItem != null))
      {
        (itemId = widgetItem.getItemId());
      }
    }
    else
    if (((((((widget.getId() == InterfaceID.Inventory.ITEMS) || (group == InterfaceID.EQUIPMENT_SIDE)) || ((widget.getId() == InterfaceID.Bankmain.ITEMS) && this.config.showStatsInBank())) || ((group == InterfaceID.BANKSIDE) && this.config.showStatsInBank())) || ((widget.getId() == InterfaceID.SharedBank.ITEMS) && this.config.showStatsInBank())) || ((group == InterfaceID.SHARED_BANK_SIDE) && this.config.showStatsInBank())))
    {
      (itemId = widget.getItemId());
    }
    if ((itemId == (-1)))
    {
      return null;
    }
    if (this.config.consumableStats())
    {
      let change = this.statChanges.get_(itemId);
      if ((change != null))
      {
        let b = new StringBuilder();
        let statsChanges = change.calculate(this.client);
        for (const c of statsChanges.getStatChanges())
        {
          b.append(this.buildStatChangeString(c));
        }
        let tooltip = b.toString();
        if ((!__isEmpty(tooltip)))
        {
          this.tooltipManager.add(new Tooltip(tooltip));
        }
      }
      let p = PotionDuration.get_(itemId);
      if ((p != null))
      {
        let durationRanges = p.getDurationRanges();
        let sb = new StringBuilder();
        if ((durationRanges.length == 1))
        {
          let duration = durationRanges[0].getLowestDuration();
          sb.append("Duration: ").append(DurationFormatUtils.formatDuration(duration.toMillis(), "m:ss"));
        }
        else
        {
          for (const durationRange of durationRanges)
          {
            if ((sb.length > 0))
            {
              sb.append("</br>");
            }
            sb.append(durationRange.getPotionName()).append(": ");
            let lowestDuration = durationRange.getLowestDuration();
            sb.append(DurationFormatUtils.formatDuration(lowestDuration.toMillis(), "m:ss"));
            let highestDuration = durationRange.getHighestDuration();
            if ((lowestDuration != highestDuration))
            {
              sb.append(126);
              sb.append(DurationFormatUtils.formatDuration(highestDuration.toMillis(), "m:ss"));
            }
          }
        }
        this.tooltipManager.add(new Tooltip(sb.toString()));
      }
    }
    if (this.config.equipmentStats())
    {
      let stats = this.itemManager.getItemStats(itemId);
      if ((stats != null))
      {
        let tooltip = this.buildStatBonusString(stats);
        if ((!__isEmpty(tooltip)))
        {
          this.tooltipManager.add(new Tooltip(tooltip));
        }
      }
    }
    return null;
  }

  getChangeString(value_, inverse, showPercent) {
    let plus = Positivity.getColor(this.config, Positivity.BETTER_UNCAPPED);
    let minus = Positivity.getColor(this.config, Positivity.WORSE);
    if ((value_ == 0))
    {
      return "";
    }
    let color;
    if (inverse)
    {
      (color = ((value_ > 0) ? minus : plus));
    }
    else
    {
      (color = ((value_ > 0) ? plus : minus));
    }
    let prefix = ((value_ > 0) ? "+" : "");
    let suffix = (showPercent ? "%" : "");
    let valueString = QuantityFormatter.formatNumber(value_);
    return ColorUtil.wrapWithColorTag(((prefix + valueString) + suffix), color);
  }

  buildStatRow(...__args) {
    if (__args.length === 5) {
      if (typeof __args[0] === 'string' && typeof __args[1] === 'number' && typeof __args[2] === 'number' && typeof __args[3] === 'boolean' && typeof __args[4] === 'boolean') return this.buildStatRow$5(...__args);
    }
    if (__args.length === 6) {
      if (typeof __args[0] === 'string' && typeof __args[1] === 'number' && typeof __args[2] === 'number' && typeof __args[3] === 'boolean' && typeof __args[4] === 'boolean' && typeof __args[5] === 'boolean') return this.buildStatRow$6(...__args);
    }
  }

  buildStatRow$5(label, value_, diffValue, inverse, showPercent) {
    return this.buildStatRow(label, value_, diffValue, inverse, showPercent, true);
  }

  buildStatRow$6(label, value_, diffValue, inverse, showPercent, showBase) {
    let b = new StringBuilder();
    if (((value_ != 0) || (diffValue != 0)))
    {
      let changeStr = this.getChangeString(diffValue, inverse, showPercent);
      if ((this.config.alwaysShowBaseStats() && showBase))
      {
        let valueStr = QuantityFormatter.formatNumber(value_);
        b.append(label).append(": ").append(valueStr).append(((!__isEmpty(changeStr)) ? ((" (" + changeStr) + ") ") : "")).append("</br>");
      }
      else
      if ((!__isEmpty(changeStr)))
      {
        b.append(label).append(": ").append(changeStr).append("</br>");
      }
    }
    return b.toString();
  }

  getItemStatsFromContainer(container, slotID) {
    let item = container.getItem(slotID);
    return ((item != null) ? this.itemManager.getItemStats(item.getId()) : null);
  }

  buildStatBonusString(s) {
    let other = null;
    let offHand = null;
    let currentEquipment = s.getEquipment();
    let c = this.client.getItemContainer(InventoryID.WORN);
    if (((s.isEquipable() && (currentEquipment != null)) && (c != null)))
    {
      let slot = currentEquipment.getSlot();
      (other = this.getItemStatsFromContainer(c, slot));
      if (((other == null) && (slot == EquipmentInventorySlot.SHIELD.getSlotIdx())))
      {
        (other = this.getItemStatsFromContainer(c, EquipmentInventorySlot.WEAPON.getSlotIdx()));
        if ((other != null))
        {
          let otherEquip = other.getEquipment();
          if ((otherEquip != null))
          {
            (other = (otherEquip.isTwoHanded() ? ItemStatOverlay.subtract(other, ItemStatOverlay.UNARMED) : null));
          }
        }
      }
      if ((slot == EquipmentInventorySlot.WEAPON.getSlotIdx()))
      {
        if ((other == null))
        {
          (other = ItemStatOverlay.UNARMED);
        }
        if (currentEquipment.isTwoHanded())
        {
          (offHand = this.getItemStatsFromContainer(c, EquipmentInventorySlot.SHIELD.getSlotIdx()));
        }
      }
    }
    let subtracted = ItemStatOverlay.subtract(ItemStatOverlay.subtract(s, other), offHand);
    let e = subtracted.getEquipment();
    let b = new StringBuilder();
    if (this.config.showWeight())
    {
      let sw = (this.config.alwaysShowBaseStats() ? subtracted.getWeight() : s.getWeight());
      b.append(this.buildStatRow("Weight", s.getWeight(), sw, true, false, s.isEquipable()));
    }
    if ((subtracted.isEquipable() && (e != null)))
    {
      b.append(this.buildStatRow("Prayer", currentEquipment.getPrayer(), e.getPrayer(), false, false));
      b.append(this.buildStatRow("Speed", currentEquipment.getAspeed(), e.getAspeed(), true, false));
      b.append(this.buildStatRow("Melee Str", currentEquipment.getStr(), e.getStr(), false, false));
      b.append(this.buildStatRow("Range Str", currentEquipment.getRstr(), e.getRstr(), false, false));
      b.append(this.buildStatRow("Magic Dmg", currentEquipment.getMdmg(), e.getMdmg(), false, true));
      let abb = new StringBuilder();
      abb.append(this.buildStatRow("Stab", currentEquipment.getAstab(), e.getAstab(), false, false));
      abb.append(this.buildStatRow("Slash", currentEquipment.getAslash(), e.getAslash(), false, false));
      abb.append(this.buildStatRow("Crush", currentEquipment.getAcrush(), e.getAcrush(), false, false));
      abb.append(this.buildStatRow("Magic", currentEquipment.getAmagic(), e.getAmagic(), false, false));
      abb.append(this.buildStatRow("Range", currentEquipment.getArange(), e.getArange(), false, false));
      if ((abb.length > 0))
      {
        b.append(ColorUtil.wrapWithColorTag("Attack Bonus</br>", JagexColors.MENU_TARGET)).append(abb);
      }
      let dbb = new StringBuilder();
      dbb.append(this.buildStatRow("Stab", currentEquipment.getDstab(), e.getDstab(), false, false));
      dbb.append(this.buildStatRow("Slash", currentEquipment.getDslash(), e.getDslash(), false, false));
      dbb.append(this.buildStatRow("Crush", currentEquipment.getDcrush(), e.getDcrush(), false, false));
      dbb.append(this.buildStatRow("Magic", currentEquipment.getDmagic(), e.getDmagic(), false, false));
      dbb.append(this.buildStatRow("Range", currentEquipment.getDrange(), e.getDrange(), false, false));
      if ((dbb.length > 0))
      {
        b.append(ColorUtil.wrapWithColorTag("Defence Bonus</br>", JagexColors.MENU_TARGET)).append(dbb);
      }
    }
    return b.toString();
  }

  static subtract(one, two) {
    ItemStatOverlay.__clinit();
    if ((two == null))
    {
      return one;
    }
    let newWeight = (one.getWeight() - two.getWeight());
    let newEquipment;
    if ((two.getEquipment() != null))
    {
      let equipment = ((one.getEquipment() != null) ? one.getEquipment() : ItemEquipmentStats.builder().build());
      (newEquipment = ItemEquipmentStats.builder().slot(equipment.getSlot()).astab((equipment.getAstab() - two.getEquipment().getAstab())).aslash((equipment.getAslash() - two.getEquipment().getAslash())).acrush((equipment.getAcrush() - two.getEquipment().getAcrush())).amagic((equipment.getAmagic() - two.getEquipment().getAmagic())).arange((equipment.getArange() - two.getEquipment().getArange())).dstab((equipment.getDstab() - two.getEquipment().getDstab())).dslash((equipment.getDslash() - two.getEquipment().getDslash())).dcrush((equipment.getDcrush() - two.getEquipment().getDcrush())).dmagic((equipment.getDmagic() - two.getEquipment().getDmagic())).drange((equipment.getDrange() - two.getEquipment().getDrange())).str((equipment.getStr() - two.getEquipment().getStr())).rstr((equipment.getRstr() - two.getEquipment().getRstr())).mdmg((equipment.getMdmg() - two.getEquipment().getMdmg())).prayer((equipment.getPrayer() - two.getEquipment().getPrayer())).aspeed((equipment.getAspeed() - two.getEquipment().getAspeed())).build());
    }
    else
    {
      (newEquipment = one.getEquipment());
    }
    return new ItemStats(one.isEquipable(), newWeight, 0, newEquipment);
  }

  buildStatChangeString(c) {
    let b = new StringBuilder();
    b.append(ColorUtil.colorTag(Positivity.getColor(this.config, c.getPositivity())));
    if (this.config.relative())
    {
      b.append(c.getFormattedRelative());
    }
    if (this.config.theoretical())
    {
      if (this.config.relative())
      {
        b.append(47);
      }
      b.append(c.getFormattedTheoretical());
    }
    if ((this.config.absolute() && (this.config.relative() || this.config.theoretical())))
    {
      b.append(" (");
    }
    if (this.config.absolute())
    {
      b.append(c.getAbsolute());
    }
    if ((this.config.absolute() && (this.config.relative() || this.config.theoretical())))
    {
      b.append(41);
    }
    b.append(32).append(c.getStat().getName());
    b.append("</br>");
    return b.toString();
  }

}

