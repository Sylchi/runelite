import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { ConfigPanel } from './ConfigPanel.js';
import { FixedWidthPanel } from './FixedWidthPanel.js';
import { Ints } from '../../../../../../tools/runtime/com/google/common/primitives/Ints.js';
import { Color } from '../../../../../../tools/runtime/java/awt/Color.js';
import { Component } from '../../../../../../tools/runtime/java/awt/Component.js';
import { Dimension } from '../../../../../../tools/runtime/java/awt/Dimension.js';
import { TrayIcon } from '../../../../../../tools/runtime/java/awt/TrayIcon.js';
import { File } from '../../../../../../tools/runtime/java/io/File.js';
import { ArrayList } from '../../../../../../tools/runtime/java/util/ArrayList.js';
import { Arrays } from '../../../../../../tools/runtime/java/util/Arrays.js';
import { Collections } from '../../../../../../tools/runtime/java/util/Collections.js';
import { Objects } from '../../../../../../tools/runtime/java/util/Objects.js';
import { Collectors } from '../../../../../../tools/runtime/java/util/stream/Collectors.js';
import { JLabel } from '../../../../../../tools/runtime/javax/swing/JLabel.js';
import { JPanel } from '../../../../../../tools/runtime/javax/swing/JPanel.js';
import { RuneLite } from '../../RuneLite.js';
import { ConfigDescriptor } from '../../config/ConfigDescriptor.js';
import { ConfigItemDescriptor } from '../../config/ConfigItemDescriptor.js';
import { ConfigManager } from '../../config/ConfigManager.js';
import { FlashNotification } from '../../config/FlashNotification.js';
import { Notification } from '../../config/Notification.js';
import { NotificationSound } from '../../config/NotificationSound.js';
import { RequestFocusType } from '../../config/RequestFocusType.js';
import { RuneLiteConfig } from '../../config/RuneLiteConfig.js';
import { ColorScheme } from '../../ui/ColorScheme.js';
import { DynamicGridLayout } from '../../ui/DynamicGridLayout.js';
import { PluginPanel } from '../../ui/PluginPanel.js';
import { UnitFormatterFactory } from '../../ui/UnitFormatterFactory.js';
import { ColorJButton } from '../../ui/components/ColorJButton.js';
import { TitleCaseListCellRenderer } from '../../ui/components/TitleCaseListCellRenderer.js';
import { ColorPickerManager } from '../../ui/components/colorpicker/ColorPickerManager.js';
import { RuneliteColorPicker } from '../../ui/components/colorpicker/RuneliteColorPicker.js';
import { ColorUtil } from '../../util/ColorUtil.js';
import { SwingUtil } from '../../util/SwingUtil.js';
import { Text } from '../../util/Text.js';
import { Integer } from '../../../../../../tools/runtime/java/lang/Integer.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';
import { PluginListPanel } from './PluginListPanel.js';

export class NotificationPanel extends PluginPanel {
  configManager;
  colorPickerManager;
  title;
  mainPanel;
  enabled;
  configDescriptor;
  configItemDescriptor;

  static log = {
    trace() {},
    debug() {},
    info() {},
    warn() {},
    error() {},
  };

  static __ctorParams = {
    4: [{ type: "ConfigManager", ctor: () => ConfigManager }, { type: "ColorPickerManager", ctor: () => ColorPickerManager }, { type: "RuneLiteConfig" }, { type: "PluginListPanel", ctor: () => PluginListPanel }],
  };

  constructor(configManager, colorPickerManager, runeLiteConfig, pluginList) {
    super(false);
    (this.configManager = configManager);
    (this.colorPickerManager = colorPickerManager);
    setLayout(new BorderLayout());
    setBackground(ColorScheme.DARK_GRAY_COLOR);
    let topPanel = new JPanel();
    topPanel.setBorder(new EmptyBorder(10, 10, 10, 10));
    topPanel.setLayout(new BorderLayout(0, BORDER_OFFSET));
    add(topPanel, BorderLayout.NORTH);
    (this.mainPanel = new FixedWidthPanel());
    this.mainPanel.setBorder(new EmptyBorder(8, 10, 10, 10));
    this.mainPanel.setLayout(new DynamicGridLayout(0, 1, 0, 5));
    this.mainPanel.setAlignmentX(Component.LEFT_ALIGNMENT);
    let contentsPanel = new FixedWidthPanel();
    contentsPanel.setLayout(new BorderLayout());
    contentsPanel.add(this.mainPanel, BorderLayout.NORTH);
    let scrollPane = new JScrollPane(contentsPanel);
    scrollPane.setHorizontalScrollBarPolicy(ScrollPaneConstants.HORIZONTAL_SCROLLBAR_NEVER);
    add(scrollPane, BorderLayout.CENTER);
    let topPanelBackButton = new JButton(ConfigPanel.BACK_ICON);
    SwingUtil.removeButtonDecorations(topPanelBackButton);
    topPanelBackButton.setPreferredSize(new Dimension(22, 0));
    topPanelBackButton.setBorder(new EmptyBorder(0, 0, 0, 5));
    topPanelBackButton.addActionListener((e) => pluginList.getMuxer().popState());
    topPanelBackButton.setToolTipText("Back");
    topPanel.add(topPanelBackButton, BorderLayout.WEST);
    (this.title = new JLabel());
    this.title.setForeground(Color.WHITE);
    topPanel.add(this.title, BorderLayout.CENTER);
    (this.enabled = new JCheckBox());
    this.enabled.addActionListener((l) => {
      let notif = this.loadNotification();
      if ((this.enabled.isSelected() && (!notif.isInitialized())))
      {
        NotificationPanel.log.debug("Initializing notification {}.{}", this.configDescriptor.getGroup().value_(), this.configItemDescriptor.getItem().name());
        (notif = new Notification(true, true, true, runeLiteConfig.enableTrayNotifications(), TrayIcon.MessageType.NONE, runeLiteConfig.notificationRequestFocus(), runeLiteConfig.notificationSound(), null, runeLiteConfig.notificationVolume(), runeLiteConfig.notificationTimeout(), runeLiteConfig.enableGameMessageNotification(), runeLiteConfig.flashNotification(), runeLiteConfig.notificationFlashColor(), runeLiteConfig.sendNotificationsWhenFocused()));
      }
      else
      {
        (notif = notif.withOverride(this.enabled.isSelected()));
      }
      this.saveNotification(notif);
      this.rebuild(notif);
});
  }

  static __clinitDone = false;
  static __clinit() {
    if (NotificationPanel.__clinitDone) return;
    NotificationPanel.__clinitDone = true;
  }

  item(name, description, component) {
    let item = new JPanel();
    item.setLayout(new BorderLayout());
    item.setMinimumSize(new Dimension(PANEL_WIDTH, 0));
    let configEntryName = new JLabel(name);
    configEntryName.setForeground(Color.WHITE);
    if ((!__eq("", description)))
    {
      configEntryName.setToolTipText((((("<html>" + name) + ":<br>") + description) + "</html>"));
    }
    item.add(configEntryName, BorderLayout.CENTER);
    item.add(component, BorderLayout.EAST);
    this.mainPanel.add(item);
  }

  checkbox(selected) {
    let checkbox = new JCheckBox();
    checkbox.setSelected(selected);
    return checkbox;
  }

  combobox(options, value_) {
    let box = new JComboBox(options);
    box.setRenderer(new TitleCaseListCellRenderer());
    box.setPreferredSize(new Dimension(box.getPreferredSize().width, 22));
    box.setSelectedItem(value_);
    box.setToolTipText(((value_ instanceof Enum) ? Text.titleCase(value_) : value_.toString()));
    box.addItemListener((e) => {
      if ((e.getStateChange() == ItemEvent.SELECTED))
      {
        box.setToolTipText(((box.getSelectedItem() instanceof Enum) ? Text.titleCase(box.getSelectedItem()) : box.getSelectedItem().toString()));
      }
});
    return box;
  }

  createIntSpinner(min, max, value_, unit) {
    (value_ = Ints.constrainToRange(value_, min, max));
    let model = new SpinnerNumberModel(value_, min, max, 1);
    let spinner = new JSpinner(model);
    let editor = spinner.getEditor();
    let spinnerTextField = editor.getTextField();
    spinnerTextField.setColumns(6);
    spinnerTextField.setFormatterFactory(new UnitFormatterFactory(spinnerTextField.getFormatterFactory(), unit));
    return spinner;
  }

  createColorPicker(name, existing, onClose) {
    let colorPickerBtn;
    if ((existing == null))
    {
      (colorPickerBtn = new ColorJButton("Pick a color", Color.BLACK));
    }
    else
    {
      let colorHex = ("#" + ColorUtil.colorToAlphaHexCode(existing).toUpperCase());
      (colorPickerBtn = new ColorJButton(colorHex, existing));
    }
    colorPickerBtn.setFocusable(false);
    colorPickerBtn.addMouseListener(new (class extends MouseAdapter { mouseClicked(e) {
      let colorPicker = this.colorPickerManager.create(NotificationPanel.this_, colorPickerBtn.getColor(), name, false);
      colorPicker.setLocationRelativeTo(colorPickerBtn);
      colorPicker.setOnColorChange((c) => {
        colorPickerBtn.setColor(c);
        colorPickerBtn.setText(("#" + ColorUtil.colorToAlphaHexCode(c).toUpperCase()));
  });
      colorPicker.setOnClose(onClose);
      colorPicker.setVisible(true);
}
 })());
    return colorPickerBtn;
  }

  init(cd, cid) {
    this.title.setText(cid.name());
    (this.configDescriptor = cd);
    (this.configItemDescriptor = cid);
    let notif = this.loadNotification();
    this.enabled.setSelected(notif.isOverride());
    this.rebuild(notif);
  }

  rebuild(notif) {
    this.mainPanel.removeAll();
    this.mainPanel.add(this.enabled);
    this.item("Customize notification", "", this.enabled);
    if (notif.isOverride())
    {
      let checkboxTray = this.checkbox(notif.isTray());
      checkboxTray.addActionListener((ae) => {
        let n = this.loadNotification();
        this.saveNotification(n.withTray(checkboxTray.isSelected()));
});
      this.item("Tray notification", "Enables tray notifications.", checkboxTray);
      let comboboxRequestFocus = this.combobox((RequestFocusType).class.getEnumConstants(), notif.getRequestFocus());
      comboboxRequestFocus.addItemListener((e) => {
        if ((e.getStateChange() == ItemEvent.SELECTED))
        {
          let n = this.loadNotification();
          this.saveNotification(n.withRequestFocus(comboboxRequestFocus.getSelectedItem()));
        }
});
      this.item("Request focus", "Configures the window focus request type on notification.", comboboxRequestFocus);
      {
        let options = Arrays.stream(NotificationSound.values()).map((ns) => new NotificationOption(ns, null, ns.toString())).collect(Collectors.toCollection(__mref(ArrayList, "new")));
        options.addAll(NotificationPanel.loadCustomNotifications());
        let existing = options.stream().filter((no) => ((no.type == notif.getSound()) && __eq(Objects, no.soundName, notif.getSoundName()))).findAny().orElse(null);
        if ((existing == null))
        {
          let optionName = notif.getSoundName().substring(0, (notif.getSoundName().length - ".wav".length));
          options.add(new NotificationOption(notif.getSound(), notif.getSoundName(), (("<html><font color=red>" + optionName) + "</font></html>")));
        }
        let comboboxSound = this.combobox(options.toArray(new Array(0)), existing);
        comboboxSound.addItemListener((e) => {
          if ((e.getStateChange() == ItemEvent.SELECTED))
          {
            let selected = comboboxSound.getSelectedItem();
            let sound = selected.type;
            let soundName = selected.soundName;
            NotificationPanel.log.debug("Notification changed to {} ({})", sound, ((soundName != null) ? soundName : "no file"));
            let n = this.loadNotification().withSound(sound).withSoundName(soundName);
            this.saveNotification(n);
          }
});
        this.item("Notification sound", "Enables the playing of a sound when notifications are displayed.", comboboxSound);
      }
      let spinnerVolume = this.createIntSpinner(0, 100, notif.getVolume(), "%");
      spinnerVolume.addChangeListener((ce) => {
        let n = this.loadNotification();
        this.saveNotification(n.withVolume(((spinnerVolume.getValue()) | 0)));
});
      this.item("Notification volume", "Configures the volume of custom notifications (does not control native volume).", spinnerVolume);
      let spinnerTimeout = this.createIntSpinner(0, Integer.MAX_VALUE, notif.getTimeout(), "ms");
      spinnerTimeout.addChangeListener((ce) => {
        let n = this.loadNotification();
        this.saveNotification(n.withTimeout(((spinnerTimeout.getValue()) | 0)));
});
      this.item("Notification timeout", "How long notification will be shown in milliseconds. A value of 0 will make it use the system configuration. (Linux only)", spinnerTimeout);
      let checkboxGameMessage = this.checkbox(notif.isGameMessage());
      checkboxGameMessage.addActionListener((ae) => {
        let n = this.loadNotification();
        this.saveNotification(n.withGameMessage(checkboxGameMessage.isSelected()));
});
      this.item("Game message notification", "Adds a notification message to the chatbox.", checkboxGameMessage);
      let comboboxFlash = this.combobox((FlashNotification).class.getEnumConstants(), notif.getFlash());
      comboboxFlash.addItemListener((e) => {
        if ((e.getStateChange() == ItemEvent.SELECTED))
        {
          let n = this.loadNotification();
          this.saveNotification(n.withFlash(comboboxFlash.getSelectedItem()));
        }
});
      this.item("Flash", "Flashes the game frame as a notification.", comboboxFlash);
      let colorpickerFlashColor = this.createColorPicker("Flash color", notif.getFlashColor(), (c) => {
        let n = this.loadNotification();
        this.saveNotification(n.withFlashColor(c));
});
      this.item("Flash color", "The color of the notification flashes.", colorpickerFlashColor);
      let checkboxSendWhenFocused = this.checkbox(notif.isSendWhenFocused());
      checkboxSendWhenFocused.addActionListener((ae) => {
        let n = this.loadNotification();
        this.saveNotification(n.withSendWhenFocused(checkboxSendWhenFocused.isSelected()));
});
      this.item("Send notifications when focused", "Send the notification even when the client is focused.", checkboxSendWhenFocused);
      let resetButton = new JButton("Reset");
      resetButton.addActionListener((e) => {
        let result = JOptionPane.showOptionDialog(resetButton, "Are you sure you want to reset this notification configuration?", "Are you sure?", JOptionPane.YES_NO_OPTION, JOptionPane.WARNING_MESSAGE, null, ["Yes", "No"], "No");
        if ((result == JOptionPane.YES_OPTION))
        {
          this.enabled.setSelected(false);
          let n = new Notification().withEnabled(true);
          this.saveNotification(n);
          this.rebuild(n);
        }
});
      this.mainPanel.add(resetButton);
    }
    else
    {
      let infoPanel = new JPanel();
      infoPanel.setLayout(new BorderLayout());
      this.mainPanel.add(infoPanel);
      infoPanel.setBorder(new EmptyBorder(10, 0, 0, 0));
      infoPanel.add(new JLabel("<html>Notification settings can be customized for each type of notification. Notifications without custom settings use the default settings found in the 'RuneLite' configuration under 'Notification Settings'.</html>"));
    }
  }

  loadNotification() {
    return this.configManager.getConfiguration(this.configDescriptor.getGroup().value_(), this.configItemDescriptor.getItem().keyName(), (Notification).class);
  }

  saveNotification(notification) {
    this.configManager.setConfiguration(this.configDescriptor.getGroup().value_(), this.configItemDescriptor.getItem().keyName(), notification);
  }

  static loadCustomNotifications() {
    NotificationPanel.__clinit();
    let files = RuneLite.NOTIFICATIONS_DIR.listFiles();
    if ((files == null))
    {
      return Collections.emptyList();
    }
    return Arrays.stream(files).filter((f) => f.getName().endsWith(".wav")).map((f) => new NotificationOption(NotificationSound.CUSTOM, f.getName(), f.getName().substring(0, (f.getName().length - ".wav".length)))).collect(Collectors.toList());
  }

}


export class NotificationOption {
  type;
  soundName;
  optionName;

  static __clinitDone = false;
  static __clinit() {
    if (NotificationOption.__clinitDone) return;
    NotificationOption.__clinitDone = true;
  }

  toString() {
    return this.optionName;
  }

}

