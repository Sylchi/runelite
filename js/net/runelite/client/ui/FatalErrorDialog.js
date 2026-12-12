import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../java-runtime.js';
import { ClientUI } from './ClientUI.js';
import { ColorScheme } from './ColorScheme.js';
import { SplashScreen } from './SplashScreen.js';
import { Color } from '../../../../../tools/runtime/java/awt/Color.js';
import { Component } from '../../../../../tools/runtime/java/awt/Component.js';
import { Dimension } from '../../../../../tools/runtime/java/awt/Dimension.js';
import { BufferedImage } from '../../../../../tools/runtime/java/awt/image/BufferedImage.js';
import { Arrays } from '../../../../../tools/runtime/java/util/Arrays.js';
import { JDialog } from '../../../../../tools/runtime/javax/swing/JDialog.js';
import { JLabel } from '../../../../../tools/runtime/javax/swing/JLabel.js';
import { JPanel } from '../../../../../tools/runtime/javax/swing/JPanel.js';
import { RuneLite } from '../RuneLite.js';
import { RuneLiteProperties } from '../RuneLiteProperties.js';
import { ImageUtil } from '../util/ImageUtil.js';
import { LinkBrowser } from '../util/LinkBrowser.js';
import { VerificationException } from '../util/VerificationException.js';
import { IllegalStateException } from '../../../../../tools/runtime/java/lang/IllegalStateException.js';
import { Integer } from '../../../../../tools/runtime/java/lang/Integer.js';
import { Runnable } from '../../../../../tools/runtime/java/lang/Runnable.js';
import { RuntimeException } from '../../../../../tools/runtime/java/lang/RuntimeException.js';
import { String } from '../../../../../tools/runtime/java/lang/String.js';
import { System } from '../../../../../tools/runtime/java/lang/System.js';

export class FatalErrorDialog extends JDialog {
  static __f_alreadyOpen_done = false;
  static get alreadyOpen() {
    if (!FatalErrorDialog.__f_alreadyOpen_done) { FatalErrorDialog.__f_alreadyOpen_done = true; FatalErrorDialog.__f_alreadyOpen = new AtomicBoolean(false); }
    return FatalErrorDialog.__f_alreadyOpen;
  }
  static set alreadyOpen(v) { FatalErrorDialog.__f_alreadyOpen = v; FatalErrorDialog.__f_alreadyOpen_done = true; }
  rightColumn = new JPanel();
  font = new Font(Font.DIALOG, Font.PLAIN, 12);
  title;

  static log = {
    trace() {},
    debug() {},
    info() {},
    warn() {},
    error() {},
  };

  static __ctorParams = {
    1: [{ type: "String", ctor: () => String }],
  };

  constructor(message) {
    super(...arguments);
    if (FatalErrorDialog.alreadyOpen.getAndSet(true))
    {
      throw new IllegalStateException(("Fatal error during fatal error: " + message));
    }
    try {
      setIconImages(Arrays.asList(ClientUI.ICON_128, ClientUI.ICON_16));
      let logo = ImageUtil.loadImageResource((FatalErrorDialog).class, "runelite_splash.png");
      let runelite = new JLabel();
      runelite.setIcon(new ImageIcon(logo));
      runelite.setAlignmentX(Component.CENTER_ALIGNMENT);
      runelite.setBackground(ColorScheme.DARK_GRAY_COLOR);
      runelite.setOpaque(true);
      this.rightColumn.add(runelite);
    }
    catch (e)
    {
    }
    addWindowListener(new (class extends WindowAdapter { windowClosing(e) {
      System.exit((-1));
}
 })());
    this.setTitle("Fatal error starting RuneLite");
    setLayout(new BorderLayout());
    let pane = getContentPane();
    pane.setBackground(ColorScheme.DARKER_GRAY_COLOR);
    let leftPane = new JPanel();
    leftPane.setBackground(ColorScheme.DARKER_GRAY_COLOR);
    leftPane.setLayout(new BorderLayout());
    (this.title = new JLabel("There was a fatal error starting RuneLite"));
    this.title.setForeground(Color.WHITE);
    this.title.setFont(this.font.deriveFont(16));
    this.title.setBorder(new EmptyBorder(10, 10, 10, 10));
    leftPane.add(this.title, BorderLayout.NORTH);
    leftPane.setPreferredSize(new Dimension(400, 200));
    let textArea = new JTextArea(message);
    textArea.setFont(this.font);
    textArea.setBackground(ColorScheme.DARKER_GRAY_COLOR);
    textArea.setForeground(Color.LIGHT_GRAY);
    textArea.setLineWrap(true);
    textArea.setWrapStyleWord(true);
    textArea.setBorder(new EmptyBorder(10, 10, 10, 10));
    textArea.setEditable(false);
    textArea.setOpaque(false);
    leftPane.add(textArea, BorderLayout.CENTER);
    pane.add(leftPane, BorderLayout.CENTER);
    this.rightColumn.setLayout(new BoxLayout(this.rightColumn, BoxLayout.Y_AXIS));
    this.rightColumn.setBackground(ColorScheme.DARK_GRAY_COLOR);
    this.rightColumn.setMaximumSize(new Dimension(200, Integer.MAX_VALUE));
    pane.add(this.rightColumn, BorderLayout.EAST);
  }

  static __clinitDone = false;
  static __clinit() {
    if (FatalErrorDialog.__clinitDone) return;
    FatalErrorDialog.__clinitDone = true;
  }

  open() {
    this.addButton("Exit", () => System.exit((-1)));
    pack();
    setLocationRelativeTo(null);
    SplashScreen.stop();
    setVisible(true);
  }

  addButton(message, action) {
    let button = new JButton(message);
    button.addActionListener((e) => action.run());
    button.setFont(this.font);
    button.setBackground(ColorScheme.DARK_GRAY_COLOR);
    button.setForeground(Color.LIGHT_GRAY);
    button.setBorder(BorderFactory.createCompoundBorder(BorderFactory.createMatteBorder(1, 0, 0, 0, ColorScheme.DARK_GRAY_COLOR.brighter()), new EmptyBorder(4, 4, 4, 4)));
    button.setAlignmentX(Component.CENTER_ALIGNMENT);
    button.setMaximumSize(new Dimension(Integer.MAX_VALUE, Integer.MAX_VALUE));
    button.setFocusPainted(false);
    button.addChangeListener((ev) => {
      if (button.getModel().isPressed())
      {
        button.setBackground(ColorScheme.DARKER_GRAY_COLOR);
      }
      else
      if (button.getModel().isRollover())
      {
        button.setBackground(ColorScheme.DARK_GRAY_HOVER_COLOR);
      }
      else
      {
        button.setBackground(ColorScheme.DARK_GRAY_COLOR);
      }
});
    this.rightColumn.add(button);
    this.rightColumn.revalidate();
    return this;
  }

  setTitle(windowTitle, header) {
    super.setTitle(windowTitle);
    this.title.setText(header);
    return this;
  }

  addHelpButtons() {
    return this.addButton("Open logs folder", () => LinkBrowser.open(RuneLite.LOGS_DIR.toString())).addButton("Get help on Discord", () => LinkBrowser.browse(RuneLiteProperties.getDiscordInvite())).addButton("Troubleshooting steps", () => LinkBrowser.browse(RuneLiteProperties.getTroubleshootingLink()));
  }

  addBuildingGuide() {
    return this.addButton("Building guide", () => LinkBrowser.browse(RuneLiteProperties.getBuildingLink()));
  }

  static showNetErrorWindow(action, err) {
    FatalErrorDialog.__clinit();
    if (((err instanceof VerificationException) || (err instanceof GeneralSecurityException)))
    {
      new FatalErrorDialog(((("RuneLite was unable to verify the security of its connection to the internet while " + action) + ". You may have a misbehaving antivirus, internet service provider, a proxy, or an incomplete") + " java installation.")).addHelpButtons().open();
      return;
    }
    if ((err instanceof ConnectException))
    {
      new FatalErrorDialog(((("RuneLite is unable to connect to a required server while " + action) + ". ") + "Please check your internet connection")).addHelpButtons().open();
      return;
    }
    if ((err instanceof UnknownHostException))
    {
      new FatalErrorDialog((((("RuneLite is unable to resolve the address of a required server while " + action) + ". ") + "Your DNS resolver may be misconfigured, pointing to an inaccurate resolver, or your internet connection may ") + "be down. ")).addHelpButtons().addButton("Change your DNS resolver", () => LinkBrowser.browse(RuneLiteProperties.getDNSChangeLink())).open();
      return;
    }
    new FatalErrorDialog((("RuneLite encountered a fatal error while " + action) + ".")).addHelpButtons().open();
  }

}

