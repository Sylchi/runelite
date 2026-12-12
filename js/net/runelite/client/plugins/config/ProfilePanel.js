import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { CharMatcher } from '../../../../../../tools/runtime/com/google/common/base/CharMatcher.js';
import { Strings } from '../../../../../../tools/runtime/com/google/common/base/Strings.js';
import { Component } from '../../../../../../tools/runtime/java/awt/Component.js';
import { Dimension } from '../../../../../../tools/runtime/java/awt/Dimension.js';
import { GridLayout } from '../../../../../../tools/runtime/java/awt/GridLayout.js';
import { KeyEvent } from '../../../../../../tools/runtime/java/awt/event/KeyEvent.js';
import { BufferedImage } from '../../../../../../tools/runtime/java/awt/image/BufferedImage.js';
import { File } from '../../../../../../tools/runtime/java/io/File.js';
import { IOException } from '../../../../../../tools/runtime/java/io/IOException.js';
import { Files } from '../../../../../../tools/runtime/java/nio/file/Files.js';
import { ArrayList } from '../../../../../../tools/runtime/java/util/ArrayList.js';
import { Comparator } from '../../../../../../tools/runtime/java/util/Comparator.js';
import { HashMap } from '../../../../../../tools/runtime/java/util/HashMap.js';
import { List } from '../../../../../../tools/runtime/java/util/List.js';
import { JLabel } from '../../../../../../tools/runtime/javax/swing/JLabel.js';
import { JPanel } from '../../../../../../tools/runtime/javax/swing/JPanel.js';
import { RuneLite } from '../../RuneLite.js';
import { SessionManager } from '../../account/SessionManager.js';
import { ConfigManager } from '../../config/ConfigManager.js';
import { ConfigProfile } from '../../config/ConfigProfile.js';
import { ProfileManager } from '../../config/ProfileManager.js';
import { RuneScapeProfileType } from '../../config/RuneScapeProfileType.js';
import { ProfileChanged } from '../../events/ProfileChanged.js';
import { RuneScapeProfileChanged } from '../../events/RuneScapeProfileChanged.js';
import { SessionClose } from '../../events/SessionClose.js';
import { SessionOpen } from '../../events/SessionOpen.js';
import { ScreenMarkerPlugin } from '../screenmarkers/ScreenMarkerPlugin.js';
import { ColorScheme } from '../../ui/ColorScheme.js';
import { PluginPanel } from '../../ui/PluginPanel.js';
import { DragAndDropReorderPane } from '../../ui/components/DragAndDropReorderPane.js';
import { MouseDragEventForwarder } from '../../ui/components/MouseDragEventForwarder.js';
import { ImageUtil } from '../../util/ImageUtil.js';
import { SwingUtil } from '../../util/SwingUtil.js';
import { Text } from '../../util/Text.js';
import { Short } from '../../../../../../tools/runtime/java/lang/Short.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';
import { StringBuilder } from '../../../../../../tools/runtime/java/lang/StringBuilder.js';

export class ProfilePanel extends PluginPanel {
  static __f_MAX_PROFILES_done = false;
  static get MAX_PROFILES() {
    if (!ProfilePanel.__f_MAX_PROFILES_done) { ProfilePanel.__f_MAX_PROFILES_done = true; ProfilePanel.__f_MAX_PROFILES = 64; }
    return ProfilePanel.__f_MAX_PROFILES;
  }
  static set MAX_PROFILES(v) { ProfilePanel.__f_MAX_PROFILES = v; ProfilePanel.__f_MAX_PROFILES_done = true; }
  static __f_ADD_ICON_done = false;
  static get ADD_ICON() {
    if (!ProfilePanel.__f_ADD_ICON_done) { ProfilePanel.__f_ADD_ICON_done = true; ProfilePanel.__f_ADD_ICON = new ImageIcon(ImageUtil.loadImageResource((ScreenMarkerPlugin).class, "add_icon.png")); }
    return ProfilePanel.__f_ADD_ICON;
  }
  static set ADD_ICON(v) { ProfilePanel.__f_ADD_ICON = v; ProfilePanel.__f_ADD_ICON_done = true; }
  static __f_DELETE_ICON_done = false;
  static get DELETE_ICON() {
    if (!ProfilePanel.__f_DELETE_ICON_done) { ProfilePanel.__f_DELETE_ICON_done = true; ProfilePanel.__f_DELETE_ICON = new ImageIcon(ImageUtil.loadImageResource((ProfilePanel).class, "mdi_delete.png")); }
    return ProfilePanel.__f_DELETE_ICON;
  }
  static set DELETE_ICON(v) { ProfilePanel.__f_DELETE_ICON = v; ProfilePanel.__f_DELETE_ICON_done = true; }
  static __f_EXPORT_ICON_done = false;
  static get EXPORT_ICON() {
    if (!ProfilePanel.__f_EXPORT_ICON_done) { ProfilePanel.__f_EXPORT_ICON_done = true; ProfilePanel.__f_EXPORT_ICON = new ImageIcon(ImageUtil.loadImageResource((ProfilePanel).class, "mdi_export.png")); }
    return ProfilePanel.__f_EXPORT_ICON;
  }
  static set EXPORT_ICON(v) { ProfilePanel.__f_EXPORT_ICON = v; ProfilePanel.__f_EXPORT_ICON_done = true; }
  static __f_RENAME_ICON;
  static get RENAME_ICON() {
    ProfilePanel.__clinit();
    return ProfilePanel.__f_RENAME_ICON;
  }
  static set RENAME_ICON(v) { ProfilePanel.__clinit(); ProfilePanel.__f_RENAME_ICON = v; }
  static __f_RENAME_ACTIVE_ICON;
  static get RENAME_ACTIVE_ICON() {
    ProfilePanel.__clinit();
    return ProfilePanel.__f_RENAME_ACTIVE_ICON;
  }
  static set RENAME_ACTIVE_ICON(v) { ProfilePanel.__clinit(); ProfilePanel.__f_RENAME_ACTIVE_ICON = v; }
  static __f_CLONE_ICON_done = false;
  static get CLONE_ICON() {
    if (!ProfilePanel.__f_CLONE_ICON_done) { ProfilePanel.__f_CLONE_ICON_done = true; ProfilePanel.__f_CLONE_ICON = new ImageIcon(ImageUtil.loadImageResource((ProfilePanel).class, "mdi_content-duplicate.png")); }
    return ProfilePanel.__f_CLONE_ICON;
  }
  static set CLONE_ICON(v) { ProfilePanel.__f_CLONE_ICON = v; ProfilePanel.__f_CLONE_ICON_done = true; }
  static __f_LINK_ICON;
  static get LINK_ICON() {
    ProfilePanel.__clinit();
    return ProfilePanel.__f_LINK_ICON;
  }
  static set LINK_ICON(v) { ProfilePanel.__clinit(); ProfilePanel.__f_LINK_ICON = v; }
  static __f_LINK_ACTIVE_ICON;
  static get LINK_ACTIVE_ICON() {
    ProfilePanel.__clinit();
    return ProfilePanel.__f_LINK_ACTIVE_ICON;
  }
  static set LINK_ACTIVE_ICON(v) { ProfilePanel.__clinit(); ProfilePanel.__f_LINK_ACTIVE_ICON = v; }
  static __f_ARROW_RIGHT_ICON_done = false;
  static get ARROW_RIGHT_ICON() {
    if (!ProfilePanel.__f_ARROW_RIGHT_ICON_done) { ProfilePanel.__f_ARROW_RIGHT_ICON_done = true; ProfilePanel.__f_ARROW_RIGHT_ICON = new ImageIcon(ImageUtil.loadImageResource((ProfilePanel).class, "/util/arrow_right.png")); }
    return ProfilePanel.__f_ARROW_RIGHT_ICON;
  }
  static set ARROW_RIGHT_ICON(v) { ProfilePanel.__f_ARROW_RIGHT_ICON = v; ProfilePanel.__f_ARROW_RIGHT_ICON_done = true; }
  static __f_SYNC_ICON;
  static get SYNC_ICON() {
    ProfilePanel.__clinit();
    return ProfilePanel.__f_SYNC_ICON;
  }
  static set SYNC_ICON(v) { ProfilePanel.__clinit(); ProfilePanel.__f_SYNC_ICON = v; }
  static __f_SYNC_ACTIVE_ICON;
  static get SYNC_ACTIVE_ICON() {
    ProfilePanel.__clinit();
    return ProfilePanel.__f_SYNC_ACTIVE_ICON;
  }
  static set SYNC_ACTIVE_ICON(v) { ProfilePanel.__clinit(); ProfilePanel.__f_SYNC_ACTIVE_ICON = v; }
  configManager;
  profileManager;
  sessionManager;
  executor;
  profilesList;
  addButton;
  importButton;
  cards = new HashMap();
  lastFileChooserDirectory = RuneLite.RUNELITE_DIR;
  active;

  static log = {
    trace() {},
    debug() {},
    info() {},
    warn() {},
    error() {},
  };

  static __ctorParams = {
    4: [{ type: "ConfigManager", ctor: () => ConfigManager }, { type: "ProfileManager", ctor: () => ProfileManager }, { type: "SessionManager", ctor: () => SessionManager }, { type: "ScheduledExecutorService" }],
  };

  constructor(configManager, profileManager, sessionManager, executor) {
    super(...arguments);
    (this.profileManager = profileManager);
    (this.configManager = configManager);
    (this.sessionManager = sessionManager);
    (this.executor = executor);
    setBorder(new EmptyBorder(10, 10, 10, 10));
    let layout = new GroupLayout(this);
    setLayout(layout);
    (this.profilesList = new DragAndDropReorderPane());
    this.profilesList.addDragListener(__mref(this, "handleDrag"));
    (this.addButton = new JButton("New Profile", ProfilePanel.ADD_ICON));
    this.addButton.addActionListener((ev) => this.createProfile());
    (this.importButton = new JButton("Import Profile"));
    this.importButton.addActionListener((ev) => {
      let fileChooser = new JFileChooser();
      fileChooser.setDialogTitle("Profile import");
      fileChooser.addChoosableFileFilter(new FileNameExtensionFilter("RuneLite properties", "properties"));
      fileChooser.setAcceptAllFileFilterUsed(false);
      fileChooser.setCurrentDirectory(this.lastFileChooserDirectory);
      let selection = fileChooser.showOpenDialog(this);
      if ((selection == JFileChooser.APPROVE_OPTION))
      {
        let file = fileChooser.getSelectedFile();
        (this.lastFileChooserDirectory = file.getParentFile());
        this.importProfile(file);
      }
});
    let info = new JLabel("<html>Profiles are separate sets of plugins and settings that you can switch between at any time.");
    layout.setVerticalGroup(layout.createSequentialGroup().addComponent(this.profilesList).addGap(8).addGroup(layout.createParallelGroup().addComponent(this.addButton).addComponent(this.importButton)).addGap(8).addComponent(info));
    layout.setHorizontalGroup(layout.createParallelGroup().addComponent(this.profilesList).addGroup(layout.createSequentialGroup().addComponent(this.addButton).addGap(8).addComponent(this.importButton)).addComponent(info));
    {
      let refresh = "this could just be a lambda, but no, it has to be abstracted";
      getInputMap(WHEN_ANCESTOR_OF_FOCUSED_COMPONENT).put(KeyStroke.getKeyStroke(KeyEvent.VK_F5, 0), refresh);
      getActionMap().put(refresh, new (class extends AbstractAction { actionPerformed(e) {
        this.reload();
}
 })());
    }
  }

  static __clinitDone = false;
  static __clinit() {
    if (ProfilePanel.__clinitDone) return;
    ProfilePanel.__clinitDone = true;
    let rename = ImageUtil.loadImageResource((ProfilePanel).class, "mdi_rename.png");
    (ProfilePanel.RENAME_ICON = new ImageIcon(rename));
    (ProfilePanel.RENAME_ACTIVE_ICON = new ImageIcon(ImageUtil.recolorImage(rename, ColorScheme.BRAND_ORANGE)));
    let link = ImageUtil.loadImageResource((ProfilePanel).class, "/util/link.png");
    (ProfilePanel.LINK_ICON = new ImageIcon(link));
    (ProfilePanel.LINK_ACTIVE_ICON = new ImageIcon(ImageUtil.recolorImage(link, ColorScheme.BRAND_ORANGE)));
    let sync = ImageUtil.loadImageResource((ProfilePanel).class, "cloud_sync.png");
    (ProfilePanel.SYNC_ICON = new ImageIcon(sync));
    (ProfilePanel.SYNC_ACTIVE_ICON = new ImageIcon(ImageUtil.recolorImage(sync, ColorScheme.BRAND_ORANGE)));
  }

  onActivate() {
    (this.active = true);
    this.reload();
  }

  onDeactivate() {
    (this.active = false);
    SwingUtil.fastRemoveAll(this.profilesList);
    this.cards.clear();
  }

  onProfileChanged(ev) {
    if ((!this.active))
    {
      return;
    }
    SwingUtilities.invokeLater(() => {
      for (const card of this.cards.values())
      {
        card.setActive(false);
      }
      let card = this.cards.get_(this.configManager.getProfile().getId());
      if ((card == null))
      {
        this.reload();
        return;
      }
      card.setActive(true);
});
  }

  onRuneScapeProfileChanged(ev) {
    if ((!this.active))
    {
      return;
    }
    this.reload();
  }

  onSessionOpen(sessionOpen) {
    if ((!this.active))
    {
      return;
    }
    this.reload();
  }

  onSessionClose(sessionClose) {
    if ((!this.active))
    {
      return;
    }
    this.reload();
  }

  reload(...__args) {
    if (__args.length === 0) {
      return this.reload$0(...__args);
    }
    if (__args.length === 1) {
      if (__args[0] instanceof List) return this.reload$1(...__args);
    }
  }

  reload$0() {
    this.executor.submit(() => {
      {
        const lock = this.profileManager.lock();
        try {
          this.reload(lock.getProfiles());
        }
        finally
        {
          lock.close();
        }
      }
});
  }

  reload$1(profiles) {
    SwingUtilities.invokeLater(() => {
      SwingUtil.fastRemoveAll(this.profilesList);
      let prevCards = this.cards;
      (this.cards = new HashMap());
      let activePanel = this.configManager.getProfile().getId();
      let rsProfileKey = this.configManager.getRSProfileKey();
      let limited = (profiles.stream().filter((v) => (!v.isInternal())).count() >= ProfilePanel.MAX_PROFILES);
      for (const profile of profiles)
      {
        if (profile.isInternal())
        {
          continue;
        }
        let prev = prevCards.get_(profile.getId());
        let id = profile.getId();
        let defaultForRsProfiles = profile.getDefaultForRsProfiles();
        let pc = new ProfileCard(profile, (activePanel == id), ((defaultForRsProfiles != null) && defaultForRsProfiles.contains(rsProfileKey)), limited, prev);
        this.cards.put(profile.getId(), pc);
        this.profilesList.add(pc);
      }
      this.addButton.setEnabled((!limited));
      this.importButton.setEnabled((!limited));
      this.profilesList.revalidate();
});
  }

  createProfile() {
    {
      const lock = this.profileManager.lock();
      try {
        let name = "New Profile";
        let number = 1;
        while ((lock.findProfile(name) != null))
        {
          (name = (("New Profile (" + (number++)) + ")"));
        }
        ProfilePanel.log.info("Creating new profile: {}", name);
        lock.createProfile(name);
        this.reload(lock.getProfiles());
      }
      finally
      {
        lock.close();
      }
    }
  }

  deleteProfile(profile) {
    ProfilePanel.log.info("Deleting profile {}", profile.getName());
    this.configManager.toggleSync(profile, false);
    {
      const lock = this.profileManager.lock();
      try {
        lock.removeProfile(profile.getId());
        this.reload(lock.getProfiles());
      }
      finally
      {
        lock.close();
      }
    }
  }

  renameProfile(id, name) {
    {
      const lock = this.profileManager.lock();
      try {
        let profile = lock.findProfile(id);
        if ((profile == null))
        {
          ProfilePanel.log.warn("rename for nonexistent profile {}", id);
          this.reload(lock.getProfiles());
          return;
        }
        ProfilePanel.log.info("Renaming profile {} ({}) to {}", profile, profile.getId(), name);
        lock.renameProfile(profile, name);
        this.configManager.renameProfile(profile, name);
        this.reload(lock.getProfiles());
      }
      finally
      {
        lock.close();
      }
    }
  }

  switchToProfile(id) {
    let profile;
    {
      const lock = this.profileManager.lock();
      try {
        (profile = lock.findProfile(id));
        if ((profile == null))
        {
          ProfilePanel.log.warn("change to nonexistent profile {}", id);
          this.reload(lock.getProfiles());
          return;
        }
        ProfilePanel.log.debug("Switching profile to {}", profile.getName());
        lock.getProfiles().forEach((p) => p.setActive(false));
        profile.setActive(true);
        lock.dirty();
      }
      finally
      {
        lock.close();
      }
    }
    this.executor.submit(() => this.configManager.switchProfile(profile));
  }

  unsetRsProfileDefaultProfile() {
    this.setRsProfileDefaultProfile((-1));
  }

  setRsProfileDefaultProfile(id) {
    this.executor.submit(() => {
      let switchProfile = false;
      {
        const lock = this.profileManager.lock();
        try {
          let rsProfileKey = this.configManager.getRSProfileKey();
          if ((rsProfileKey == null))
          {
            return;
          }
          for (const profile of lock.getProfiles())
          {
            let defaultForRsProfiles = profile.getDefaultForRsProfiles();
            if ((defaultForRsProfiles == null))
            {
              continue;
            }
            if (profile.getDefaultForRsProfiles().remove(rsProfileKey))
            {
              lock.dirty();
            }
          }
          if ((id == (-1)))
          {
            ProfilePanel.log.debug("Unsetting default profile for rsProfile {}", rsProfileKey);
          }
          else
          {
            let profile = lock.findProfile(id);
            if ((profile == null))
            {
              ProfilePanel.log.warn("setting nonexistent profile {} as default for rsprofile", id);
              this.reload(lock.getProfiles());
              return;
            }
            ProfilePanel.log.debug("Setting profile {} as default for rsProfile {}", profile.getName(), rsProfileKey);
            if ((profile.getDefaultForRsProfiles() == null))
            {
              profile.setDefaultForRsProfiles(new ArrayList());
            }
            profile.getDefaultForRsProfiles().add(rsProfileKey);
            (switchProfile = (!profile.isActive()));
            lock.dirty();
          }
          this.reload(lock.getProfiles());
        }
        finally
        {
          lock.close();
        }
      }
      if (switchProfile)
      {
        this.switchToProfile(id);
      }
});
  }

  exportProfile(profile, file) {
    ProfilePanel.log.info("Exporting profile {} to {}", profile.getName(), file);
    this.executor.execute(() => {
      this.configManager.sendConfig();
      let source = ProfileManager.profileConfigFile(profile);
      if ((!source.exists()))
      {
        SwingUtilities.invokeLater(() => JOptionPane.showMessageDialog(null, (("Profile '" + profile.getName()) + "' can not be exported because it has no settings.")));
        return;
      }
      try {
        Files.copy(source.toPath(), file.toPath(), StandardCopyOption.REPLACE_EXISTING);
      }
      catch (e)
      {
        ProfilePanel.log.error("error performing profile export", e);
      }
});
  }

  importProfile(file) {
    ProfilePanel.log.info("Importing profile from {}", file);
    this.executor.execute(() => {
      {
        const lock = this.profileManager.lock();
        try {
          let name = "Imported Profile";
          let number = 1;
          while ((lock.findProfile(name) != null))
          {
            (name = (("Imported Profile (" + (number++)) + ")"));
          }
          ProfilePanel.log.debug("selected new profile name: {}", name);
          let profile = lock.createProfile(name);
          this.reload(lock.getProfiles());
          this.configManager.importAndMigrate(lock, file, profile);
        }
        finally
        {
          lock.close();
        }
      }
});
  }

  cloneProfile(profile) {
    this.executor.execute(() => {
      this.configManager.sendConfig();
      {
        const lock = this.profileManager.lock();
        try {
          let num = 1;
          let name;
          do
          {
            (name = (((profile.getName() + " (") + (num++)) + ")"));
          }
          while ((lock.findProfile(name) != null));
          ProfilePanel.log.info("Cloning profile {} to {}", profile.getName(), name);
          let clonedProfile = lock.createProfile(name);
          this.reload(lock.getProfiles());
          let from = ProfileManager.profileConfigFile(profile);
          let to = ProfileManager.profileConfigFile(clonedProfile);
          if (from.exists())
          {
            try {
              Files.copy(from.toPath(), to.toPath());
            }
            catch (e)
            {
              ProfilePanel.log.error("error cloning profile", e);
            }
          }
        }
        finally
        {
          lock.close();
        }
      }
});
  }

  toggleSync(event, profile, sync) {
    ProfilePanel.log.info("{} sync for: {}", (sync ? "Enabling" : "Disabling"), profile.getName());
    this.configManager.toggleSync(profile, sync);
    event.getSource().setToolTipText((sync ? "Disable cloud sync" : "Enable cloud sync"));
  }

  handleDrag(component) {
    let c = component;
    let newPosition = this.profilesList.getPosition(component);
    ProfilePanel.log.debug("Drag profile {} to position {}", c.profile.getName(), newPosition);
    {
      const lock = this.profileManager.lock();
      try {
        let profiles = lock.getProfiles();
        profiles.sort(Comparator.comparing((p) => {
          let components = this.profilesList.getComponents();
          for (let idx = 0; (idx < components.length); (idx++))
          {
            let card = components[idx];
            if ((card.profile.getId() == p.getId()))
            {
              return idx;
            }
          }
          return (-1);
}));
        lock.dirty();
        this.reload(profiles);
      }
      finally
      {
        lock.close();
      }
    }
  }

}


export class ProfileCard extends JPanel {
  static __f_CARD_WIDTH_done = false;
  static get CARD_WIDTH() {
    if (!ProfileCard.__f_CARD_WIDTH_done) { ProfileCard.__f_CARD_WIDTH_done = true; ProfileCard.__f_CARD_WIDTH = 227; }
    return ProfileCard.__f_CARD_WIDTH;
  }
  static set CARD_WIDTH(v) { ProfileCard.__f_CARD_WIDTH = v; ProfileCard.__f_CARD_WIDTH_done = true; }
  static __f_LEFT_BORDER_WIDTH_done = false;
  static get LEFT_BORDER_WIDTH() {
    if (!ProfileCard.__f_LEFT_BORDER_WIDTH_done) { ProfileCard.__f_LEFT_BORDER_WIDTH_done = true; ProfileCard.__f_LEFT_BORDER_WIDTH = 4; }
    return ProfileCard.__f_LEFT_BORDER_WIDTH;
  }
  static set LEFT_BORDER_WIDTH(v) { ProfileCard.__f_LEFT_BORDER_WIDTH = v; ProfileCard.__f_LEFT_BORDER_WIDTH_done = true; }
  static __f_LEFT_GAP_done = false;
  static get LEFT_GAP() {
    if (!ProfileCard.__f_LEFT_GAP_done) { ProfileCard.__f_LEFT_GAP_done = true; ProfileCard.__f_LEFT_GAP = 4; }
    return ProfileCard.__f_LEFT_GAP;
  }
  static set LEFT_GAP(v) { ProfileCard.__f_LEFT_GAP = v; ProfileCard.__f_LEFT_GAP_done = true; }
  profile;
  delete_;
  name;
  activate;
  buttons;
  rename;
  expanded;
  active;

  static __ctorParams = {
    5: [{ type: "ConfigProfile", ctor: () => ConfigProfile }, { type: "boolean" }, { type: "boolean" }, { type: "boolean" }, { type: "ProfileCard" }],
  };

  constructor(profile, isActive, rsProfileDefault, limited, prev) {
    super(...arguments);
    (this.profile = profile);
    setBackground(ColorScheme.DARKER_GRAY_COLOR);
    (this.name = new JTextField());
    this.name.setText(profile.getName());
    this.name.setEditable(false);
    this.name.setEnabled(false);
    this.name.setOpaque(false);
    this.name.setBorder(null);
    this.name.addActionListener((ev) => this.stopRenaming(true));
    this.name.addKeyListener(new (class extends KeyAdapter { keyPressed(e) {
      if ((e.getKeyCode() == KeyEvent.VK_ESCAPE))
      {
        this.stopRenaming(false);
      }
}
 })());
    this.name.getDocument().setDocumentFilter(new (class extends DocumentFilter { insertString(fb, offset, string, attr) {
      super.insertString(fb, offset, filter(string), attr);
}
replace(fb, offset, length, text, attrs) {
      super.replace(fb, offset, length, filter(text), attrs);
}
filter(in_) {
      return CharMatcher.noneOf("/\\<>:\"|?*\r\n\u0000$").retainFrom(in_);
}
 })());
    (this.activate = new JButton(ARROW_RIGHT_ICON));
    this.activate.setDisabledIcon(ARROW_RIGHT_ICON);
    this.activate.addActionListener((ev) => switchToProfile(profile.getId()));
    SwingUtil.removeButtonDecorations(this.activate);
    {
      (this.buttons = new JPanel());
      this.buttons.setOpaque(false);
      this.buttons.setLayout(new GridLayout(1, 0, 0, 0));
      (this.rename = new JToggleButton(RENAME_ICON));
      this.rename.setSelectedIcon(RENAME_ACTIVE_ICON);
      this.rename.setToolTipText("Rename profile");
      SwingUtil.removeButtonDecorations(this.rename);
      this.rename.addActionListener((ev) => {
        if (this.rename.isSelected())
        {
          this.startRenaming();
        }
        else
        {
          this.stopRenaming(true);
        }
});
      this.buttons.add(this.rename);
      let clone = new JButton(CLONE_ICON);
      clone.setToolTipText("Duplicate profile");
      SwingUtil.removeButtonDecorations(clone);
      clone.addActionListener((ev) => cloneProfile(profile));
      clone.setEnabled((!limited));
      this.buttons.add(clone);
      let export_ = new JButton(EXPORT_ICON);
      export_.setToolTipText("Export profile");
      SwingUtil.removeButtonDecorations(export_);
      export_.addActionListener((ev) => {
        let fileChooser = new JFileChooser();
        fileChooser.setDialogTitle("Profile export");
        fileChooser.addChoosableFileFilter(new FileNameExtensionFilter("RuneLite properties", "properties"));
        fileChooser.setAcceptAllFileFilterUsed(false);
        fileChooser.setCurrentDirectory(lastFileChooserDirectory);
        fileChooser.setSelectedFile(new File(fileChooser.getCurrentDirectory(), (profile.getName() + ".properties")));
        let selection = fileChooser.showSaveDialog(this);
        if ((selection == JFileChooser.APPROVE_OPTION))
        {
          let file = fileChooser.getSelectedFile();
          (lastFileChooserDirectory = file.getParentFile());
          if ((!file.getName().endsWith(".properties")))
          {
            (file = new File(file.getParentFile(), (file.getName() + ".properties")));
          }
          exportProfile(profile, file);
        }
});
      this.buttons.add(export_);
      if ((configManager.getRSProfileKey() != null))
      {
        let defaultForRsProfile = new JToggleButton(LINK_ICON);
        SwingUtil.removeButtonDecorations(defaultForRsProfile);
        defaultForRsProfile.setSelectedIcon(LINK_ACTIVE_ICON);
        defaultForRsProfile.setSelected(rsProfileDefault);
        let defaultForRsProfiles = profile.getDefaultForRsProfiles();
        let tooltip = new StringBuilder("<html>");
        if (((defaultForRsProfiles == null) || __isEmpty(defaultForRsProfiles)))
        {
          tooltip.append("Set profile as default for the current RuneScape account");
          let currentType = configManager.getConfiguration(ConfigManager.RSPROFILE_GROUP, configManager.getRSProfileKey(), ConfigManager.RSPROFILE_TYPE, (RuneScapeProfileType).class);
          if (((currentType != null) && (currentType != RuneScapeProfileType.STANDARD)))
          {
            tooltip.append(" on ").append(Text.titleCase(currentType)).append(" worlds");
          }
        }
        else
        {
          tooltip.append("This profile is the default for the following RuneScape accounts:");
          for (const rsProfileKey of profile.getDefaultForRsProfiles())
          {
            let ign = configManager.getConfiguration(ConfigManager.RSPROFILE_GROUP, rsProfileKey, ConfigManager.RSPROFILE_DISPLAY_NAME);
            if (Strings.isNullOrEmpty(ign))
            {
              continue;
            }
            let worldType = configManager.getConfiguration(ConfigManager.RSPROFILE_GROUP, rsProfileKey, ConfigManager.RSPROFILE_TYPE, (RuneScapeProfileType).class);
            tooltip.append("<br>");
            tooltip.append(ign);
            if ((worldType != RuneScapeProfileType.STANDARD))
            {
              tooltip.append(" (").append(Text.titleCase(worldType)).append(41);
            }
          }
        }
        tooltip.append("</html>");
        defaultForRsProfile.setToolTipText(tooltip.toString());
        defaultForRsProfile.addActionListener((ev) => {
          if (rsProfileDefault)
          {
            unsetRsProfileDefaultProfile();
          }
          else
          {
            setRsProfileDefaultProfile(profile.getId());
          }
});
        this.buttons.add(defaultForRsProfile);
      }
      if ((sessionManager.getAccountSession() != null))
      {
        let sync = new JToggleButton(SYNC_ICON);
        SwingUtil.removeButtonDecorations(sync);
        sync.setSelectedIcon(SYNC_ACTIVE_ICON);
        sync.setToolTipText((profile.isSync() ? "Disable cloud sync" : "Enable cloud sync"));
        sync.setSelected(profile.isSync());
        sync.addActionListener((ev) => toggleSync(ev, profile, sync.isSelected()));
        this.buttons.add(sync);
      }
      (this.delete_ = new JButton(DELETE_ICON));
      this.delete_.setToolTipText("Delete profile");
      SwingUtil.removeButtonDecorations(this.delete_);
      this.delete_.addActionListener((ev) => {
        let confirm = JOptionPane.showConfirmDialog(ProfileCard.this_, "Are you sure you want to delete this profile?", "Warning", JOptionPane.OK_CANCEL_OPTION);
        if ((confirm == 0))
        {
          deleteProfile(profile);
        }
});
      this.buttons.add(this.delete_);
      let maxButtonsWidth = (((ProfileCard.CARD_WIDTH - ProfileCard.LEFT_BORDER_WIDTH) - ProfileCard.LEFT_GAP) - this.activate.getPreferredSize().width);
      if ((this.buttons.getPreferredSize().width > maxButtonsWidth))
      {
        this.buttons.setMinimumSize(new Dimension(maxButtonsWidth, this.buttons.getMinimumSize().height));
        this.buttons.setPreferredSize(new Dimension(maxButtonsWidth, this.buttons.getPreferredSize().height));
      }
    }
    {
      let layout = new GroupLayout(this);
      this.setLayout(layout);
      layout.setVerticalGroup(layout.createParallelGroup().addGroup(layout.createSequentialGroup().addComponent(this.name, 24, 24, 24).addComponent(this.buttons)).addComponent(this.activate, GroupLayout.DEFAULT_SIZE, GroupLayout.DEFAULT_SIZE, Short.MAX_VALUE));
      layout.setHorizontalGroup(layout.createSequentialGroup().addGap(ProfileCard.LEFT_GAP).addGroup(layout.createParallelGroup().addComponent(this.name).addComponent(this.buttons)).addComponent(this.activate));
    }
    let expandListener = new (class extends MouseDragEventForwarder { mouseClicked(ev) {
      if (disabled(ev))
      {
        if ((ev.getClickCount() == 2))
        {
          if ((!this.active))
          {
            switchToProfile(profile.getId());
          }
        }
        else
        {
          this.setExpanded((!this.expanded));
        }
      }
}
mouseEntered(ev) {
      if (disabled(ev))
      {
        setBackground(ColorScheme.DARK_GRAY_COLOR);
      }
}
mouseExited(ev) {
      if (disabled(ev))
      {
        setBackground(ColorScheme.DARKER_GRAY_COLOR);
      }
}
disabled(ev) {
      let target = ev.getComponent();
      if ((target instanceof JButton))
      {
        return (!target.isEnabled());
      }
      if ((target instanceof JTextField))
      {
        return (!target.isEditable());
      }
      return true;
}
 })(profilesList);
    addMouseListener(expandListener);
    addMouseMotionListener(expandListener);
    this.name.addMouseListener(expandListener);
    this.name.addMouseMotionListener(expandListener);
    this.activate.addMouseListener(expandListener);
    this.activate.addMouseMotionListener(expandListener);
    this.setActive(isActive);
    this.setExpanded(((prev != null) && prev.expanded));
  }

  static __clinitDone = false;
  static __clinit() {
    if (ProfileCard.__clinitDone) return;
    ProfileCard.__clinitDone = true;
  }

  setActive(active) {
    (this.active = active);
    setBorder(new MatteBorder(0, ProfileCard.LEFT_BORDER_WIDTH, 0, 0, (active ? ColorScheme.BRAND_ORANGE : ColorScheme.DARKER_GRAY_COLOR)));
    this.delete_.setEnabled((!active));
    this.activate.setEnabled((this.expanded && (!active)));
  }

  setExpanded(expanded) {
    (this.expanded = expanded);
    this.buttons.setVisible(expanded);
    this.activate.setEnabled((expanded && (!this.active)));
    if (this.rename.isSelected())
    {
      this.stopRenaming(true);
    }
    revalidate();
  }

  startRenaming() {
    this.name.setEnabled(true);
    this.name.setEditable(true);
    this.name.setOpaque(true);
    this.name.requestFocusInWindow();
    this.name.selectAll();
  }

  stopRenaming(save) {
    this.name.setEditable(false);
    this.name.setEnabled(false);
    this.name.setOpaque(false);
    this.rename.setSelected(false);
    if (save)
    {
      renameProfile(this.profile.getId(), this.name.getText().trim());
    }
    else
    {
      this.name.setText(this.profile.getName());
    }
  }

}

