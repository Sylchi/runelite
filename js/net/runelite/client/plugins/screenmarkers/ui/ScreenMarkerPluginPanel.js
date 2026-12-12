import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../../java-runtime.js';
import { ScreenMarkerCreationPanel } from './ScreenMarkerCreationPanel.js';
import { ScreenMarkerPanel } from './ScreenMarkerPanel.js';
import { Color } from '../../../../../../../tools/runtime/java/awt/Color.js';
import { Dimension } from '../../../../../../../tools/runtime/java/awt/Dimension.js';
import { BufferedImage } from '../../../../../../../tools/runtime/java/awt/image/BufferedImage.js';
import { JLabel } from '../../../../../../../tools/runtime/javax/swing/JLabel.js';
import { JPanel } from '../../../../../../../tools/runtime/javax/swing/JPanel.js';
import { ScreenMarkerOverlay } from '../ScreenMarkerOverlay.js';
import { ScreenMarkerPlugin } from '../ScreenMarkerPlugin.js';
import { ColorScheme } from '../../../ui/ColorScheme.js';
import { PluginPanel } from '../../../ui/PluginPanel.js';
import { PluginErrorPanel } from '../../../ui/components/PluginErrorPanel.js';
import { ImageUtil } from '../../../util/ImageUtil.js';

export class ScreenMarkerPluginPanel extends PluginPanel {
  static __f_ADD_ICON;
  static get ADD_ICON() {
    ScreenMarkerPluginPanel.__clinit();
    return ScreenMarkerPluginPanel.__f_ADD_ICON;
  }
  static set ADD_ICON(v) { ScreenMarkerPluginPanel.__clinit(); ScreenMarkerPluginPanel.__f_ADD_ICON = v; }
  static __f_ADD_HOVER_ICON;
  static get ADD_HOVER_ICON() {
    ScreenMarkerPluginPanel.__clinit();
    return ScreenMarkerPluginPanel.__f_ADD_HOVER_ICON;
  }
  static set ADD_HOVER_ICON(v) { ScreenMarkerPluginPanel.__clinit(); ScreenMarkerPluginPanel.__f_ADD_HOVER_ICON = v; }
  static __f_DEFAULT_BORDER_COLOR_done = false;
  static get DEFAULT_BORDER_COLOR() {
    if (!ScreenMarkerPluginPanel.__f_DEFAULT_BORDER_COLOR_done) { ScreenMarkerPluginPanel.__f_DEFAULT_BORDER_COLOR_done = true; ScreenMarkerPluginPanel.__f_DEFAULT_BORDER_COLOR = Color.GREEN; }
    return ScreenMarkerPluginPanel.__f_DEFAULT_BORDER_COLOR;
  }
  static set DEFAULT_BORDER_COLOR(v) { ScreenMarkerPluginPanel.__f_DEFAULT_BORDER_COLOR = v; ScreenMarkerPluginPanel.__f_DEFAULT_BORDER_COLOR_done = true; }
  static __f_DEFAULT_FILL_COLOR_done = false;
  static get DEFAULT_FILL_COLOR() {
    if (!ScreenMarkerPluginPanel.__f_DEFAULT_FILL_COLOR_done) { ScreenMarkerPluginPanel.__f_DEFAULT_FILL_COLOR_done = true; ScreenMarkerPluginPanel.__f_DEFAULT_FILL_COLOR = new Color(0, 255, 0, 0); }
    return ScreenMarkerPluginPanel.__f_DEFAULT_FILL_COLOR;
  }
  static set DEFAULT_FILL_COLOR(v) { ScreenMarkerPluginPanel.__f_DEFAULT_FILL_COLOR = v; ScreenMarkerPluginPanel.__f_DEFAULT_FILL_COLOR_done = true; }
  static __f_DEFAULT_BORDER_THICKNESS_done = false;
  static get DEFAULT_BORDER_THICKNESS() {
    if (!ScreenMarkerPluginPanel.__f_DEFAULT_BORDER_THICKNESS_done) { ScreenMarkerPluginPanel.__f_DEFAULT_BORDER_THICKNESS_done = true; ScreenMarkerPluginPanel.__f_DEFAULT_BORDER_THICKNESS = 3; }
    return ScreenMarkerPluginPanel.__f_DEFAULT_BORDER_THICKNESS;
  }
  static set DEFAULT_BORDER_THICKNESS(v) { ScreenMarkerPluginPanel.__f_DEFAULT_BORDER_THICKNESS = v; ScreenMarkerPluginPanel.__f_DEFAULT_BORDER_THICKNESS_done = true; }
  static __f_SELECTED_COLOR_done = false;
  static get SELECTED_COLOR() {
    if (!ScreenMarkerPluginPanel.__f_SELECTED_COLOR_done) { ScreenMarkerPluginPanel.__f_SELECTED_COLOR_done = true; ScreenMarkerPluginPanel.__f_SELECTED_COLOR = ScreenMarkerPluginPanel.DEFAULT_BORDER_COLOR; }
    return ScreenMarkerPluginPanel.__f_SELECTED_COLOR;
  }
  static set SELECTED_COLOR(v) { ScreenMarkerPluginPanel.__f_SELECTED_COLOR = v; ScreenMarkerPluginPanel.__f_SELECTED_COLOR_done = true; }
  static __f_SELECTED_FILL_COLOR_done = false;
  static get SELECTED_FILL_COLOR() {
    if (!ScreenMarkerPluginPanel.__f_SELECTED_FILL_COLOR_done) { ScreenMarkerPluginPanel.__f_SELECTED_FILL_COLOR_done = true; ScreenMarkerPluginPanel.__f_SELECTED_FILL_COLOR = ScreenMarkerPluginPanel.DEFAULT_FILL_COLOR; }
    return ScreenMarkerPluginPanel.__f_SELECTED_FILL_COLOR;
  }
  static set SELECTED_FILL_COLOR(v) { ScreenMarkerPluginPanel.__f_SELECTED_FILL_COLOR = v; ScreenMarkerPluginPanel.__f_SELECTED_FILL_COLOR_done = true; }
  static __f_SELECTED_BORDER_THICKNESS_done = false;
  static get SELECTED_BORDER_THICKNESS() {
    if (!ScreenMarkerPluginPanel.__f_SELECTED_BORDER_THICKNESS_done) { ScreenMarkerPluginPanel.__f_SELECTED_BORDER_THICKNESS_done = true; ScreenMarkerPluginPanel.__f_SELECTED_BORDER_THICKNESS = ScreenMarkerPluginPanel.DEFAULT_BORDER_THICKNESS; }
    return ScreenMarkerPluginPanel.__f_SELECTED_BORDER_THICKNESS;
  }
  static set SELECTED_BORDER_THICKNESS(v) { ScreenMarkerPluginPanel.__f_SELECTED_BORDER_THICKNESS = v; ScreenMarkerPluginPanel.__f_SELECTED_BORDER_THICKNESS_done = true; }
  addMarker = new JLabel(ScreenMarkerPluginPanel.ADD_ICON);
  title = new JLabel();
  noMarkersPanel = new PluginErrorPanel();
  markerView = new JPanel(new GridBagLayout());
  plugin;
  creationPanel;

  static __fieldAnns = {
    creationPanel: { type: "ScreenMarkerCreationPanel", anns: ["Getter"], ctor: () => ScreenMarkerCreationPanel },
  };

  static __ctorParams = {
    1: [{ type: "ScreenMarkerPlugin", ctor: () => ScreenMarkerPlugin }],
  };

  constructor(screenMarkerPlugin) {
    super(...arguments);
    (this.plugin = screenMarkerPlugin);
    setLayout(new BorderLayout());
    setBorder(new EmptyBorder(10, 10, 10, 10));
    let northPanel = new JPanel(new BorderLayout());
    northPanel.setBorder(new EmptyBorder(1, 0, 10, 0));
    this.title.setText("Screen Markers");
    this.title.setForeground(Color.WHITE);
    northPanel.add(this.title, BorderLayout.WEST);
    northPanel.add(this.addMarker, BorderLayout.EAST);
    let centerPanel = new JPanel(new BorderLayout());
    centerPanel.setBackground(ColorScheme.DARK_GRAY_COLOR);
    this.markerView.setBackground(ColorScheme.DARK_GRAY_COLOR);
    let constraints = new GridBagConstraints();
    (constraints.fill = GridBagConstraints.HORIZONTAL);
    (constraints.weightx = 1);
    (constraints.gridx = 0);
    (constraints.gridy = 0);
    this.noMarkersPanel.setContent("Screen Markers", "Highlight a region on your screen.");
    this.noMarkersPanel.setVisible(false);
    this.markerView.add(this.noMarkersPanel, constraints);
    (constraints.gridy++);
    (this.creationPanel = new ScreenMarkerCreationPanel(this.plugin));
    this.creationPanel.setVisible(false);
    this.markerView.add(this.creationPanel, constraints);
    (constraints.gridy++);
    this.addMarker.setToolTipText("Add new screen marker");
    this.addMarker.addMouseListener(new (class extends MouseAdapter { mousePressed(mouseEvent) {
      this.setCreation(true);
}
mouseEntered(mouseEvent) {
      this.addMarker.setIcon(ScreenMarkerPluginPanel.ADD_HOVER_ICON);
}
mouseExited(mouseEvent) {
      this.addMarker.setIcon(ScreenMarkerPluginPanel.ADD_ICON);
}
 })());
    centerPanel.add(this.markerView, BorderLayout.CENTER);
    add(northPanel, BorderLayout.NORTH);
    add(centerPanel, BorderLayout.CENTER);
  }

  static __clinitDone = false;
  static __clinit() {
    if (ScreenMarkerPluginPanel.__clinitDone) return;
    ScreenMarkerPluginPanel.__clinitDone = true;
    let addIcon = ImageUtil.loadImageResource((ScreenMarkerPlugin).class, "add_icon.png");
    (ScreenMarkerPluginPanel.ADD_ICON = new ImageIcon(addIcon));
    (ScreenMarkerPluginPanel.ADD_HOVER_ICON = new ImageIcon(ImageUtil.alphaOffset(addIcon, 0.53)));
  }

  rebuild() {
    let constraints = new GridBagConstraints();
    (constraints.fill = GridBagConstraints.HORIZONTAL);
    (constraints.weightx = 1);
    (constraints.gridx = 0);
    (constraints.gridy = 0);
    this.markerView.removeAll();
    for (const marker of this.plugin.getScreenMarkers())
    {
      this.markerView.add(new ScreenMarkerPanel(this.plugin, marker), constraints);
      (constraints.gridy++);
      this.markerView.add(Box.createRigidArea(new Dimension(0, 10)), constraints);
      (constraints.gridy++);
    }
    let empty = (constraints.gridy == 0);
    this.noMarkersPanel.setVisible(empty);
    this.title.setVisible((!empty));
    this.markerView.add(this.noMarkersPanel, constraints);
    (constraints.gridy++);
    this.markerView.add(this.creationPanel, constraints);
    (constraints.gridy++);
    repaint();
    revalidate();
  }

  setCreation(on) {
    if (on)
    {
      this.noMarkersPanel.setVisible(false);
      this.title.setVisible(true);
    }
    else
    {
      let empty = __isEmpty(this.plugin.getScreenMarkers());
      this.noMarkersPanel.setVisible(empty);
      this.title.setVisible((!empty));
    }
    this.creationPanel.setVisible(on);
    this.addMarker.setVisible((!on));
    if (on)
    {
      this.creationPanel.lockConfirm();
      this.plugin.setMouseListenerEnabled(true);
      this.plugin.setCreatingScreenMarker(true);
    }
  }

}

