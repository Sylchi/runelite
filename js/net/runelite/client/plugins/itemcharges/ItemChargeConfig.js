import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { Color } from '../../../../../../tools/runtime/java/awt/Color.js';
import { Config } from '../../config/Config.js';
import { Notification } from '../../config/Notification.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';

export class ItemChargeConfig extends Config {
  GROUP = "itemCharge";
  KEY_AMULET_OF_BOUNTY = "amuletOfBounty";
  KEY_AMULET_OF_CHEMISTRY = "amuletOfChemistry";
  KEY_BINDING_NECKLACE = "bindingNecklace";
  KEY_BRACELET_OF_SLAUGHTER = "braceletOfSlaughter";
  KEY_CHRONICLE = "chronicle";
  KEY_DODGY_NECKLACE = "dodgyNecklace";
  KEY_EXPEDITIOUS_BRACELET = "expeditiousBracelet";
  KEY_EXPLORERS_RING = "explorerRing";
  KEY_RING_OF_FORGING = "ringOfForging";
  KEY_BLOOD_ESSENCE = "bloodEssence";
  KEY_BRACELET_OF_CLAY = "braceletOfClay";
  chargesSection = "charges";
  notificationSection = "notifications";

  static __fieldAnns = {
    chargesSection: { type: "String", anns: ["ConfigSection(name=Charge settings,description=Configuration for which charges should be displayed.,position=98)"], ctor: () => String },
    notificationSection: { type: "String", anns: ["ConfigSection(name=Notification settings,description=Configuration for notifications.,position=99)"], ctor: () => String },
  };

  constructor() {
    super();
  }

  static __clinitDone = false;
  static __clinit() {
    if (ItemChargeConfig.__clinitDone) return;
    ItemChargeConfig.__clinitDone = true;
  }

  veryLowWarningColor() {
    return Color.RED;
  }

  lowWarningolor() {
    return Color.YELLOW;
  }

  veryLowWarning() {
    return 1;
  }

  lowWarning() {
    return 2;
  }

  showTeleportCharges() {
    return true;
  }

  showDodgyCount() {
    return true;
  }

  dodgyNotification() {
    return Notification.ON;
  }

  showImpCharges() {
    return true;
  }

  showFungicideCharges() {
    return true;
  }

  showWateringCanCharges() {
    return true;
  }

  showWaterskinCharges() {
    return true;
  }

  showBellowCharges() {
    return true;
  }

  showBasketCharges() {
    return true;
  }

  showSackCharges() {
    return true;
  }

  showAbyssalBraceletCharges() {
    return true;
  }

  showAmuletOfChemistryCharges() {
    return true;
  }

  showAmuletOfBountyCharges() {
    return true;
  }

  recoilNotification() {
    return Notification.OFF;
  }

  showBindingNecklaceCharges() {
    return true;
  }

  bindingNotification() {
    return Notification.ON;
  }

  showExplorerRingCharges() {
    return true;
  }

  showRingOfForgingCount() {
    return true;
  }

  ringOfForgingNotification() {
    return Notification.ON;
  }

  showInfoboxes() {
    return false;
  }

  showPotionDoseCount() {
    return false;
  }

  showBraceletOfSlaughterCharges() {
    return true;
  }

  slaughterNotification() {
    return Notification.ON;
  }

  showExpeditiousBraceletCharges() {
    return true;
  }

  expeditiousNotification() {
    return Notification.ON;
  }

  showGuthixRestDoses() {
    return true;
  }

  showBloodEssenceCharges() {
    return true;
  }

  showBraceletOfClayCharges() {
    return true;
  }

  braceletOfClayNotification() {
    return Notification.ON;
  }

  amuletOfChemistryNotification() {
    return Notification.ON;
  }

}

