import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../../java-runtime.js';
import { InfoBox } from './InfoBox.js';
import { InfoBoxOverlay } from './InfoBoxOverlay.js';
import { Preconditions } from '../../../../../../../tools/runtime/com/google/common/base/Preconditions.js';
import { Strings } from '../../../../../../../tools/runtime/com/google/common/base/Strings.js';
import { BufferedImage } from '../../../../../../../tools/runtime/java/awt/image/BufferedImage.js';
import { ArrayList } from '../../../../../../../tools/runtime/java/util/ArrayList.js';
import { Collection } from '../../../../../../../tools/runtime/java/util/Collection.js';
import { Collections } from '../../../../../../../tools/runtime/java/util/Collections.js';
import { Comparator } from '../../../../../../../tools/runtime/java/util/Comparator.js';
import { List } from '../../../../../../../tools/runtime/java/util/List.js';
import { ConcurrentHashMap } from '../../../../../../../tools/runtime/java/util/concurrent/ConcurrentHashMap.js';
import { Collectors } from '../../../../../../../tools/runtime/java/util/stream/Collectors.js';
import { Client } from '../../../../api/Client.js';
import { MenuAction } from '../../../../api/MenuAction.js';
import { ConfigManager } from '../../../config/ConfigManager.js';
import { RuneLiteConfig } from '../../../config/RuneLiteConfig.js';
import { EventBus } from '../../../eventbus/EventBus.js';
import { ConfigChanged } from '../../../events/ConfigChanged.js';
import { InfoBoxMenuClicked } from '../../../events/InfoBoxMenuClicked.js';
import { ProfileChanged } from '../../../events/ProfileChanged.js';
import { OverlayManager } from '../OverlayManager.js';
import { OverlayMenuEntry } from '../OverlayMenuEntry.js';
import { ComponentOrientation } from '../components/ComponentOrientation.js';
import { TooltipManager } from '../tooltip/TooltipManager.js';
import { AsyncBufferedImage } from '../../../util/AsyncBufferedImage.js';
import { Math } from '../../../../../../../tools/runtime/java/lang/Math.js';
import { String } from '../../../../../../../tools/runtime/java/lang/String.js';
import { System } from '../../../../../../../tools/runtime/java/lang/System.js';

export class InfoBoxManager {
  static __f_INFOBOXLAYER_KEY_done = false;
  static get INFOBOXLAYER_KEY() {
    if (!InfoBoxManager.__f_INFOBOXLAYER_KEY_done) { InfoBoxManager.__f_INFOBOXLAYER_KEY_done = true; InfoBoxManager.__f_INFOBOXLAYER_KEY = "infoboxlayer"; }
    return InfoBoxManager.__f_INFOBOXLAYER_KEY;
  }
  static set INFOBOXLAYER_KEY(v) { InfoBoxManager.__f_INFOBOXLAYER_KEY = v; InfoBoxManager.__f_INFOBOXLAYER_KEY_done = true; }
  static __f_INFOBOXOVERLAY_KEY_done = false;
  static get INFOBOXOVERLAY_KEY() {
    if (!InfoBoxManager.__f_INFOBOXOVERLAY_KEY_done) { InfoBoxManager.__f_INFOBOXOVERLAY_KEY_done = true; InfoBoxManager.__f_INFOBOXOVERLAY_KEY = "infoboxoverlay"; }
    return InfoBoxManager.__f_INFOBOXOVERLAY_KEY;
  }
  static set INFOBOXOVERLAY_KEY(v) { InfoBoxManager.__f_INFOBOXOVERLAY_KEY = v; InfoBoxManager.__f_INFOBOXOVERLAY_KEY_done = true; }
  static __f_INFOBOXOVERLAY_ORIENTATION_PREFIX_done = false;
  static get INFOBOXOVERLAY_ORIENTATION_PREFIX() {
    if (!InfoBoxManager.__f_INFOBOXOVERLAY_ORIENTATION_PREFIX_done) { InfoBoxManager.__f_INFOBOXOVERLAY_ORIENTATION_PREFIX_done = true; InfoBoxManager.__f_INFOBOXOVERLAY_ORIENTATION_PREFIX = "orient_"; }
    return InfoBoxManager.__f_INFOBOXOVERLAY_ORIENTATION_PREFIX;
  }
  static set INFOBOXOVERLAY_ORIENTATION_PREFIX(v) { InfoBoxManager.__f_INFOBOXOVERLAY_ORIENTATION_PREFIX = v; InfoBoxManager.__f_INFOBOXOVERLAY_ORIENTATION_PREFIX_done = true; }
  static __f_DEFAULT_LAYER_done = false;
  static get DEFAULT_LAYER() {
    if (!InfoBoxManager.__f_DEFAULT_LAYER_done) { InfoBoxManager.__f_DEFAULT_LAYER_done = true; InfoBoxManager.__f_DEFAULT_LAYER = "InfoBoxOverlay"; }
    return InfoBoxManager.__f_DEFAULT_LAYER;
  }
  static set DEFAULT_LAYER(v) { InfoBoxManager.__f_DEFAULT_LAYER = v; InfoBoxManager.__f_DEFAULT_LAYER_done = true; }
  static __f_DETACH_done = false;
  static get DETACH() {
    if (!InfoBoxManager.__f_DETACH_done) { InfoBoxManager.__f_DETACH_done = true; InfoBoxManager.__f_DETACH = "Detach"; }
    return InfoBoxManager.__f_DETACH;
  }
  static set DETACH(v) { InfoBoxManager.__f_DETACH = v; InfoBoxManager.__f_DETACH_done = true; }
  static __f_FLIP_done = false;
  static get FLIP() {
    if (!InfoBoxManager.__f_FLIP_done) { InfoBoxManager.__f_FLIP_done = true; InfoBoxManager.__f_FLIP = "Flip"; }
    return InfoBoxManager.__f_FLIP;
  }
  static set FLIP(v) { InfoBoxManager.__f_FLIP = v; InfoBoxManager.__f_FLIP_done = true; }
  static __f_DELETE_done = false;
  static get DELETE() {
    if (!InfoBoxManager.__f_DELETE_done) { InfoBoxManager.__f_DELETE_done = true; InfoBoxManager.__f_DELETE = "Delete"; }
    return InfoBoxManager.__f_DELETE;
  }
  static set DELETE(v) { InfoBoxManager.__f_DELETE = v; InfoBoxManager.__f_DELETE_done = true; }
  static __f_DETACH_ME_done = false;
  static get DETACH_ME() {
    if (!InfoBoxManager.__f_DETACH_ME_done) { InfoBoxManager.__f_DETACH_ME_done = true; InfoBoxManager.__f_DETACH_ME = new OverlayMenuEntry(MenuAction.RUNELITE_INFOBOX, InfoBoxManager.DETACH, "InfoBox"); }
    return InfoBoxManager.__f_DETACH_ME;
  }
  static set DETACH_ME(v) { InfoBoxManager.__f_DETACH_ME = v; InfoBoxManager.__f_DETACH_ME_done = true; }
  static __f_FLIP_ME_done = false;
  static get FLIP_ME() {
    if (!InfoBoxManager.__f_FLIP_ME_done) { InfoBoxManager.__f_FLIP_ME_done = true; InfoBoxManager.__f_FLIP_ME = new OverlayMenuEntry(MenuAction.RUNELITE_INFOBOX, InfoBoxManager.FLIP, "InfoBox Group"); }
    return InfoBoxManager.__f_FLIP_ME;
  }
  static set FLIP_ME(v) { InfoBoxManager.__f_FLIP_ME = v; InfoBoxManager.__f_FLIP_ME_done = true; }
  static __f_DELETE_ME_done = false;
  static get DELETE_ME() {
    if (!InfoBoxManager.__f_DELETE_ME_done) { InfoBoxManager.__f_DELETE_ME_done = true; InfoBoxManager.__f_DELETE_ME = new OverlayMenuEntry(MenuAction.RUNELITE_INFOBOX, InfoBoxManager.DELETE, "InfoBox Group"); }
    return InfoBoxManager.__f_DELETE_ME;
  }
  static set DELETE_ME(v) { InfoBoxManager.__f_DELETE_ME = v; InfoBoxManager.__f_DELETE_ME_done = true; }
  layers = new ConcurrentHashMap();
  runeLiteConfig;
  tooltipManager;
  client;
  eventBus;
  overlayManager;
  configManager;

  static log = {
    trace() {},
    debug() {},
    info() {},
    warn() {},
    error() {},
  };

  static __ctorParams = {
    6: [{ type: "RuneLiteConfig" }, { type: "TooltipManager", ctor: () => TooltipManager }, { type: "Client" }, { type: "EventBus", ctor: () => EventBus }, { type: "OverlayManager", ctor: () => OverlayManager }, { type: "ConfigManager", ctor: () => ConfigManager }],
  };

  constructor(runeLiteConfig, tooltipManager, client, eventBus, overlayManager, configManager) {
    (this.runeLiteConfig = runeLiteConfig);
    (this.tooltipManager = tooltipManager);
    (this.client = client);
    (this.eventBus = eventBus);
    (this.overlayManager = overlayManager);
    (this.configManager = configManager);
    eventBus.register(this);
  }

  static __clinitDone = false;
  static __clinit() {
    if (InfoBoxManager.__clinitDone) return;
    InfoBoxManager.__clinitDone = true;
  }

  onConfigChanged(event) {
    if ((__eq(event.getGroup(), "runelite") && __eq(event.getKey(), "infoBoxSize")))
    {
      this.layers.values().forEach((l) => l.getInfoBoxes().forEach(__mref(this, "updateInfoBoxImage")));
    }
  }

  onProfileChanged(profileChanged) {
    let infoBoxes = this.getInfoBoxes();
    infoBoxes.forEach(__mref(this, "removeInfoBox"));
    new ArrayList(this.layers.values()).forEach(__mref(this, "removeOverlay"));
    infoBoxes.forEach(__mref(this, "addInfoBox"));
  }

  onInfoBoxMenuClicked(event) {
    if (__eq(InfoBoxManager.DETACH, event.getEntry().getOption()))
    {
      this.splitInfobox(((event.getInfoBox().getName() + "_") + System.currentTimeMillis()), event.getInfoBox());
    }
    else
    if (__eq(InfoBoxManager.FLIP, event.getEntry().getOption()))
    {
      let infoBoxOverlay = this.layers.get_(event.getInfoBox().layer);
      let newOrientation = infoBoxOverlay.flip();
      this.setOrientation(infoBoxOverlay.getName(), newOrientation);
    }
    else
    if (__eq(InfoBoxManager.DELETE, event.getEntry().getOption()))
    {
      let source = this.layers.get_(event.getInfoBox().layer);
      let dest = this.layers.computeIfAbsent(InfoBoxManager.DEFAULT_LAYER, __mref(this, "makeOverlay"));
      if ((source != dest))
      {
        this.mergeInfoBoxes(source, dest);
      }
    }
  }

  addInfoBox(infoBox) {
    Preconditions.checkNotNull(infoBox);
    InfoBoxManager.log.debug("Adding InfoBox {}", infoBox);
    this.updateInfoBoxImage(infoBox);
    let layerName = this.getLayer(infoBox);
    (infoBox.layer = layerName);
    let overlay = this.layers.computeIfAbsent(layerName, __mref(this, "makeOverlay"));
    let menuEntries = infoBox.getMenuEntries();
    menuEntries.add(InfoBoxManager.DETACH_ME);
    menuEntries.add(InfoBoxManager.FLIP_ME);
    if ((!__eq(layerName, InfoBoxManager.DEFAULT_LAYER)))
    {
      menuEntries.add(InfoBoxManager.DELETE_ME);
    }
    {
      let idx = InfoBoxManager.findInsertionIndex(overlay.getInfoBoxes(), infoBox, (b1, b2) => ComparisonChain.start().compare(b1.getPriority(), b2.getPriority()).compare(b1.getPlugin().getName(), b2.getPlugin().getName()).result());
      overlay.getInfoBoxes().add(idx, infoBox);
    }
    let image = infoBox.getImage();
    if ((image instanceof AsyncBufferedImage))
    {
      let abi = image;
      abi.onLoaded(() => this.updateInfoBoxImage(infoBox));
    }
  }

  removeInfoBox(infoBox) {
    if (((infoBox == null) || (infoBox.layer == null)))
    {
      return;
    }
    if (this.layers.get_(infoBox.layer).getInfoBoxes().remove(infoBox))
    {
      InfoBoxManager.log.debug("Removed InfoBox {}", infoBox);
    }
    (infoBox.layer = null);
    infoBox.getMenuEntries().remove(InfoBoxManager.DETACH_ME);
    infoBox.getMenuEntries().remove(InfoBoxManager.FLIP_ME);
    infoBox.getMenuEntries().remove(InfoBoxManager.DELETE_ME);
  }

  removeIf(filter) {
    for (const overlay of this.layers.values())
    {
      if (overlay.getInfoBoxes().removeIf(filter))
      {
        InfoBoxManager.log.debug("Removed InfoBoxes for filter {} from {}", filter, overlay);
      }
    }
  }

  getInfoBoxes() {
    return this.layers.values().stream().map(__mref(InfoBoxOverlay, "getInfoBoxes")).flatMap(__mref(Collection, "stream")).collect(Collectors.toList());
  }

  cull() {
    this.layers.values().forEach((l) => l.getInfoBoxes().removeIf(__mref(InfoBox, "cull")));
  }

  updateInfoBoxImage(infoBox) {
    if ((infoBox.getImage() == null))
    {
      return;
    }
    let image = infoBox.getImage();
    let resultImage = image;
    let width = image.getWidth(null);
    let height = image.getHeight(null);
    let size = Math.max(2, this.runeLiteConfig.infoBoxSize());
    if (((size < width) || (size < height)))
    {
      let scalex = (Math.trunc(size / width));
      let scaley = (Math.trunc(size / height));
      if (((scalex == 1) && (scaley == 1)))
      {
        return;
      }
      let scale = Math.min(scalex, scaley);
      let newWidth = (((width * scale)) | 0);
      let newHeight = (((height * scale)) | 0);
      let scaledImage = new BufferedImage(newWidth, newHeight, BufferedImage.TYPE_INT_ARGB);
      let g = scaledImage.createGraphics();
      g.drawImage(image, 0, 0, newWidth, newHeight, null);
      g.dispose();
      (resultImage = scaledImage);
    }
    infoBox.setScaledImage(resultImage);
  }

  makeOverlay(name) {
    let orientation = this.getOrientation(name);
    if ((orientation == null))
    {
      if (__eq(name, InfoBoxManager.DEFAULT_LAYER))
      {
        (orientation = (this.runeLiteConfig.infoBoxVertical() ? ComponentOrientation.VERTICAL : ComponentOrientation.HORIZONTAL));
        this.setOrientation(name, orientation);
      }
      else
      {
        (orientation = ComponentOrientation.HORIZONTAL);
      }
    }
    let infoBoxOverlay = new InfoBoxOverlay(this, this.tooltipManager, this.client, this.runeLiteConfig, this.eventBus, name, orientation);
    this.overlayManager.add(infoBoxOverlay);
    this.eventBus.register(infoBoxOverlay);
    return infoBoxOverlay;
  }

  removeOverlay(overlay) {
    this.eventBus.unregister(overlay);
    this.overlayManager.remove(overlay);
    this.layers.remove(overlay.getName());
  }

  splitInfobox(newLayer, infoBox) {
    let oldLayer = infoBox.layer;
    let oldOverlay = this.layers.get_(infoBox.layer);
    let filtered = oldOverlay.getInfoBoxes().stream().filter((i) => __eq(i.getName(), infoBox.getName())).collect(Collectors.toList());
    oldOverlay.getInfoBoxes().removeAll(filtered);
    if (__isEmpty(oldOverlay.getInfoBoxes()))
    {
      InfoBoxManager.log.debug("Deleted layer: {}", oldOverlay.getName());
      this.unsetOrientation(oldOverlay.getName());
      this.removeOverlay(oldOverlay);
    }
    let newOverlay = this.layers.computeIfAbsent(newLayer, __mref(this, "makeOverlay"));
    newOverlay.getInfoBoxes().addAll(filtered);
    for (const i of filtered)
    {
      this.setLayer(i, newLayer);
      (i.layer = newLayer);
      if ((!i.getMenuEntries().contains(InfoBoxManager.DELETE_ME)))
      {
        i.getMenuEntries().add(InfoBoxManager.DELETE_ME);
      }
    }
    InfoBoxManager.log.debug("Moving infobox named {} (layer {}) to layer {}: {} boxes", infoBox.getName(), oldLayer, newLayer, filtered.size());
  }

  mergeInfoBoxes(source, dest) {
    let infoBoxesToMove = source.getInfoBoxes();
    let isDefault = __eq(dest.getName(), InfoBoxManager.DEFAULT_LAYER);
    InfoBoxManager.log.debug("Merging InfoBoxes from {} into {} ({} boxes)", source.getName(), dest.getName(), infoBoxesToMove.size());
    for (const infoBox of infoBoxesToMove)
    {
      this.setLayer(infoBox, dest.getName());
      (infoBox.layer = dest.getName());
      if (isDefault)
      {
        infoBox.getMenuEntries().remove(InfoBoxManager.DELETE_ME);
      }
    }
    dest.getInfoBoxes().addAll(infoBoxesToMove);
    source.getInfoBoxes().clear();
    this.unsetOrientation(source.getName());
    this.removeOverlay(source);
    InfoBoxManager.log.debug("Deleted layer: {}", source.getName());
  }

  getLayer(infoBox) {
    let name = this.configManager.getConfiguration(InfoBoxManager.INFOBOXLAYER_KEY, infoBox.getName());
    if (Strings.isNullOrEmpty(name))
    {
      return InfoBoxManager.DEFAULT_LAYER;
    }
    return name;
  }

  setLayer(infoBox, layer) {
    if (__eq(layer, InfoBoxManager.DEFAULT_LAYER))
    {
      this.configManager.unsetConfiguration(InfoBoxManager.INFOBOXLAYER_KEY, infoBox.getName());
    }
    else
    {
      this.configManager.setConfiguration(InfoBoxManager.INFOBOXLAYER_KEY, infoBox.getName(), layer);
    }
  }

  getOrientation(name) {
    return this.configManager.getConfiguration(InfoBoxManager.INFOBOXOVERLAY_KEY, (InfoBoxManager.INFOBOXOVERLAY_ORIENTATION_PREFIX + name), (ComponentOrientation).class);
  }

  setOrientation(name, orientation) {
    this.configManager.setConfiguration(InfoBoxManager.INFOBOXOVERLAY_KEY, (InfoBoxManager.INFOBOXOVERLAY_ORIENTATION_PREFIX + name), orientation);
  }

  unsetOrientation(name) {
    this.configManager.unsetConfiguration(InfoBoxManager.INFOBOXOVERLAY_KEY, (InfoBoxManager.INFOBOXOVERLAY_ORIENTATION_PREFIX + name));
  }

  static findInsertionIndex(list, key, c) {
    InfoBoxManager.__clinit();
    let idx = Collections.binarySearch(list, key, c);
    if ((idx < 0))
    {
      return ((-idx) - 1);
    }
    for (let i = (idx + 1); (i < list.size()); (i++))
    {
      let cur = list.get_(i);
      let cmp = c.compare(cur, key);
      if ((cmp > 0))
      {
        return i;
      }
    }
    return list.size();
  }

}

