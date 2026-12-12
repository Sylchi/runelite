import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { NotesConfig } from './NotesConfig.js';
import { NotesPanel } from './NotesPanel.js';
import { BufferedImage } from '../../../../../../tools/runtime/java/awt/image/BufferedImage.js';
import { ConfigManager } from '../../config/ConfigManager.js';
import { ProfileChanged } from '../../events/ProfileChanged.js';
import { Plugin } from '../Plugin.js';
import { ClientToolbar } from '../../ui/ClientToolbar.js';
import { NavigationButton } from '../../ui/NavigationButton.js';
import { ImageUtil } from '../../util/ImageUtil.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';

export class NotesPlugin extends Plugin {
  clientToolbar;
  config;
  panel;
  navButton;

  static __fieldAnns = {
    clientToolbar: { type: "ClientToolbar", anns: ["Inject"], ctor: () => ClientToolbar },
    config: { type: "NotesConfig", anns: ["Inject"] },
  };

  constructor() {
    super();
  }

  static __clinitDone = false;
  static __clinit() {
    if (NotesPlugin.__clinitDone) return;
    NotesPlugin.__clinitDone = true;
  }

  getConfig(configManager) {
    return configManager.getConfig((NotesConfig).class);
  }

  startUp() {
    (this.panel = injector.getInstance((NotesPanel).class));
    this.panel.init(this.config);
    let icon = ImageUtil.loadImageResource(getClass(), "notes_icon.png");
    (this.navButton = NavigationButton.builder().tooltip("Notes").icon(icon).priority(7).panel(this.panel).build());
    this.clientToolbar.addNavigation(this.navButton);
  }

  shutDown() {
    this.clientToolbar.removeNavigation(this.navButton);
  }

  onProfileChanged(profileChanged) {
    let data = this.config.notesData();
    this.panel.setNotes(data);
  }

}

