import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { GroundMarkerPoint } from './GroundMarkerPoint.js';
import { Strings } from '../../../../../../tools/runtime/com/google/common/base/Strings.js';
import { ArrayList } from '../../../../../../tools/runtime/java/util/ArrayList.js';
import { Arrays } from '../../../../../../tools/runtime/java/util/Arrays.js';
import { Collection } from '../../../../../../tools/runtime/java/util/Collection.js';
import { List } from '../../../../../../tools/runtime/java/util/List.js';
import { Collectors } from '../../../../../../tools/runtime/java/util/stream/Collectors.js';
import { ChatMessageType } from '../../../api/ChatMessageType.js';
import { Client } from '../../../api/Client.js';
import { MenuEntry } from '../../../api/MenuEntry.js';
import { InterfaceID } from '../../../api/gameval/InterfaceID.js';
import { ChatMessageManager } from '../../chat/ChatMessageManager.js';
import { QueuedMessage } from '../../chat/QueuedMessage.js';
import { ChatboxPanelManager } from '../../game/chatbox/ChatboxPanelManager.js';
import { MenuManager } from '../../menus/MenuManager.js';
import { WidgetMenuOption } from '../../menus/WidgetMenuOption.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';
import { GroundMarkerPlugin } from './GroundMarkerPlugin.js';

export class GroundMarkerSharingManager {
  static __f_EXPORT_MARKERS_OPTION_done = false;
  static get EXPORT_MARKERS_OPTION() {
    if (!GroundMarkerSharingManager.__f_EXPORT_MARKERS_OPTION_done) { GroundMarkerSharingManager.__f_EXPORT_MARKERS_OPTION_done = true; GroundMarkerSharingManager.__f_EXPORT_MARKERS_OPTION = new WidgetMenuOption("Export", "Ground Markers", InterfaceID.Orbs.WORLDMAP, InterfaceID.OrbsNomap.WORLDMAP); }
    return GroundMarkerSharingManager.__f_EXPORT_MARKERS_OPTION;
  }
  static set EXPORT_MARKERS_OPTION(v) { GroundMarkerSharingManager.__f_EXPORT_MARKERS_OPTION = v; GroundMarkerSharingManager.__f_EXPORT_MARKERS_OPTION_done = true; }
  static __f_IMPORT_MARKERS_OPTION_done = false;
  static get IMPORT_MARKERS_OPTION() {
    if (!GroundMarkerSharingManager.__f_IMPORT_MARKERS_OPTION_done) { GroundMarkerSharingManager.__f_IMPORT_MARKERS_OPTION_done = true; GroundMarkerSharingManager.__f_IMPORT_MARKERS_OPTION = new WidgetMenuOption("Import", "Ground Markers", InterfaceID.Orbs.WORLDMAP, InterfaceID.OrbsNomap.WORLDMAP); }
    return GroundMarkerSharingManager.__f_IMPORT_MARKERS_OPTION;
  }
  static set IMPORT_MARKERS_OPTION(v) { GroundMarkerSharingManager.__f_IMPORT_MARKERS_OPTION = v; GroundMarkerSharingManager.__f_IMPORT_MARKERS_OPTION_done = true; }
  static __f_CLEAR_MARKERS_OPTION_done = false;
  static get CLEAR_MARKERS_OPTION() {
    if (!GroundMarkerSharingManager.__f_CLEAR_MARKERS_OPTION_done) { GroundMarkerSharingManager.__f_CLEAR_MARKERS_OPTION_done = true; GroundMarkerSharingManager.__f_CLEAR_MARKERS_OPTION = new WidgetMenuOption("Clear", "Ground Markers", InterfaceID.Orbs.WORLDMAP, InterfaceID.OrbsNomap.WORLDMAP); }
    return GroundMarkerSharingManager.__f_CLEAR_MARKERS_OPTION;
  }
  static set CLEAR_MARKERS_OPTION(v) { GroundMarkerSharingManager.__f_CLEAR_MARKERS_OPTION = v; GroundMarkerSharingManager.__f_CLEAR_MARKERS_OPTION_done = true; }
  plugin;
  client;
  menuManager;
  chatMessageManager;
  chatboxPanelManager;
  gson;

  static log = {
    trace() {},
    debug() {},
    info() {},
    warn() {},
    error() {},
  };

  static __ctorParams = {
    6: [{ type: "GroundMarkerPlugin", ctor: () => GroundMarkerPlugin }, { type: "Client" }, { type: "MenuManager", ctor: () => MenuManager }, { type: "ChatMessageManager", ctor: () => ChatMessageManager }, { type: "ChatboxPanelManager", ctor: () => ChatboxPanelManager }, { type: "Gson" }],
  };

  constructor(plugin, client, menuManager, chatMessageManager, chatboxPanelManager, gson) {
    (this.plugin = plugin);
    (this.client = client);
    (this.menuManager = menuManager);
    (this.chatMessageManager = chatMessageManager);
    (this.chatboxPanelManager = chatboxPanelManager);
    (this.gson = gson);
  }

  static __clinitDone = false;
  static __clinit() {
    if (GroundMarkerSharingManager.__clinitDone) return;
    GroundMarkerSharingManager.__clinitDone = true;
  }

  addImportExportMenuOptions() {
    this.menuManager.addManagedCustomMenu(GroundMarkerSharingManager.EXPORT_MARKERS_OPTION, __mref(this, "exportGroundMarkers"));
    this.menuManager.addManagedCustomMenu(GroundMarkerSharingManager.IMPORT_MARKERS_OPTION, __mref(this, "promptForImport"));
  }

  addClearMenuOption() {
    this.menuManager.addManagedCustomMenu(GroundMarkerSharingManager.CLEAR_MARKERS_OPTION, __mref(this, "promptForClear"));
  }

  removeMenuOptions() {
    this.menuManager.removeManagedCustomMenu(GroundMarkerSharingManager.EXPORT_MARKERS_OPTION);
    this.menuManager.removeManagedCustomMenu(GroundMarkerSharingManager.IMPORT_MARKERS_OPTION);
    this.menuManager.removeManagedCustomMenu(GroundMarkerSharingManager.CLEAR_MARKERS_OPTION);
  }

  exportGroundMarkers(menuEntry) {
    let regions = this.client.getMapRegions();
    if ((regions == null))
    {
      return;
    }
    let activePoints = Arrays.stream(regions).mapToObj((regionId) => this.plugin.getPoints(regionId).stream()).flatMap(Function.identity()).collect(Collectors.toList());
    if (__isEmpty(activePoints))
    {
      this.sendChatMessage("You have no ground markers to export.");
      return;
    }
    let exportDump = this.gson.toJson(activePoints);
    GroundMarkerSharingManager.log.debug("Exported ground markers: {}", exportDump);
    Toolkit.getDefaultToolkit().getSystemClipboard().setContents(new StringSelection(exportDump), null);
    this.sendChatMessage((activePoints.size() + " ground markers were copied to your clipboard."));
  }

  promptForImport(menuEntry) {
    let clipboardText;
    try {
      (clipboardText = Toolkit.getDefaultToolkit().getSystemClipboard().getData(DataFlavor.stringFlavor).toString());
    }
    catch (__e)
    {
      this.sendChatMessage("Unable to read system clipboard.");
      GroundMarkerSharingManager.log.warn("error reading clipboard", ex);
      return;
    }
    GroundMarkerSharingManager.log.debug("Clipboard contents: {}", clipboardText);
    if (Strings.isNullOrEmpty(clipboardText))
    {
      this.sendChatMessage("You do not have any ground markers copied in your clipboard.");
      return;
    }
    let importPoints;
    try {
      (importPoints = this.gson.fromJson(clipboardText, new TypeToken().getType()));
    }
    catch (e)
    {
      GroundMarkerSharingManager.log.debug("Malformed JSON for clipboard import", e);
      this.sendChatMessage("You do not have any ground markers copied in your clipboard.");
      return;
    }
    if (__isEmpty(importPoints))
    {
      this.sendChatMessage("You do not have any ground markers copied in your clipboard.");
      return;
    }
    this.chatboxPanelManager.openTextMenuInput((("Are you sure you want to import " + importPoints.size()) + " ground markers?")).option("Yes", () => this.importGroundMarkers(importPoints)).option("No", Runnables.doNothing()).build();
  }

  importGroundMarkers(importPoints) {
    let regionGroupedPoints = importPoints.stream().collect(Collectors.groupingBy(__mref(GroundMarkerPoint, "getRegionId")));
    regionGroupedPoints.forEach((regionId, groupedPoints) => {
      GroundMarkerSharingManager.log.debug("Importing {} points to region {}", groupedPoints.size(), regionId);
      let regionPoints = this.plugin.getPoints(regionId);
      let mergedList = new ArrayList((regionPoints.size() + groupedPoints.size()));
      mergedList.addAll(regionPoints);
      for (const point of groupedPoints)
      {
        if ((!mergedList.contains(point)))
        {
          mergedList.add(point);
        }
      }
      this.plugin.savePoints(regionId, mergedList);
});
    GroundMarkerSharingManager.log.debug("Reloading points after import");
    this.plugin.loadPoints();
    this.sendChatMessage((importPoints.size() + " ground markers were imported from the clipboard."));
  }

  promptForClear(entry) {
    let regions = this.client.getMapRegions();
    if ((regions == null))
    {
      return;
    }
    let numActivePoints = Arrays.stream(regions).mapToLong((regionId) => this.plugin.getPoints(regionId).size()).sum();
    if ((numActivePoints == 0))
    {
      this.sendChatMessage("You have no ground markers to clear.");
      return;
    }
    this.chatboxPanelManager.openTextMenuInput((("Are you sure you want to clear the<br>" + numActivePoints) + " currently loaded ground markers?")).option("Yes", () => {
      for (const regionId of regions)
      {
        this.plugin.savePoints(regionId, null);
      }
      this.plugin.loadPoints();
      this.sendChatMessage(((numActivePoints + " ground marker") + ((numActivePoints == 1) ? " was cleared." : "s were cleared.")));
}).option("No", Runnables.doNothing()).build();
  }

  sendChatMessage(message) {
    this.chatMessageManager.queue(QueuedMessage.builder().type(ChatMessageType.CONSOLE).runeLiteFormattedMessage(message).build());
  }

}

