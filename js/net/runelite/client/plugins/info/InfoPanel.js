import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { JRichTextPane } from './JRichTextPane.js';
import { MoreObjects } from '../../../../../../tools/runtime/com/google/common/base/MoreObjects.js';
import { Color } from '../../../../../../tools/runtime/java/awt/Color.js';
import { GridLayout } from '../../../../../../tools/runtime/java/awt/GridLayout.js';
import { JLabel } from '../../../../../../tools/runtime/javax/swing/JLabel.js';
import { JPanel } from '../../../../../../tools/runtime/javax/swing/JPanel.js';
import { Client } from '../../../api/Client.js';
import { RuneLiteProperties } from '../../RuneLiteProperties.js';
import { SessionManager } from '../../account/SessionManager.js';
import { EventBus } from '../../eventbus/EventBus.js';
import { SessionClose } from '../../events/SessionClose.js';
import { SessionOpen } from '../../events/SessionOpen.js';
import { ColorScheme } from '../../ui/ColorScheme.js';
import { FontManager } from '../../ui/FontManager.js';
import { PluginPanel } from '../../ui/PluginPanel.js';
import { ImageUtil } from '../../util/ImageUtil.js';
import { LinkBrowser } from '../../util/LinkBrowser.js';
import { Runnable } from '../../../../../../tools/runtime/java/lang/Runnable.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';

export class InfoPanel extends PluginPanel {
  static __f_RUNELITE_LOGIN_done = false;
  static get RUNELITE_LOGIN() {
    if (!InfoPanel.__f_RUNELITE_LOGIN_done) { InfoPanel.__f_RUNELITE_LOGIN_done = true; InfoPanel.__f_RUNELITE_LOGIN = "https://runelite_login/"; }
    return InfoPanel.__f_RUNELITE_LOGIN;
  }
  static set RUNELITE_LOGIN(v) { InfoPanel.__f_RUNELITE_LOGIN = v; InfoPanel.__f_RUNELITE_LOGIN_done = true; }
  static __f_ARROW_RIGHT_ICON;
  static get ARROW_RIGHT_ICON() {
    InfoPanel.__clinit();
    return InfoPanel.__f_ARROW_RIGHT_ICON;
  }
  static set ARROW_RIGHT_ICON(v) { InfoPanel.__clinit(); InfoPanel.__f_ARROW_RIGHT_ICON = v; }
  static __f_GITHUB_ICON;
  static get GITHUB_ICON() {
    InfoPanel.__clinit();
    return InfoPanel.__f_GITHUB_ICON;
  }
  static set GITHUB_ICON(v) { InfoPanel.__clinit(); InfoPanel.__f_GITHUB_ICON = v; }
  static __f_DISCORD_ICON;
  static get DISCORD_ICON() {
    InfoPanel.__clinit();
    return InfoPanel.__f_DISCORD_ICON;
  }
  static set DISCORD_ICON(v) { InfoPanel.__clinit(); InfoPanel.__f_DISCORD_ICON = v; }
  static __f_PATREON_ICON;
  static get PATREON_ICON() {
    InfoPanel.__clinit();
    return InfoPanel.__f_PATREON_ICON;
  }
  static set PATREON_ICON(v) { InfoPanel.__clinit(); InfoPanel.__f_PATREON_ICON = v; }
  static __f_WIKI_ICON;
  static get WIKI_ICON() {
    InfoPanel.__clinit();
    return InfoPanel.__f_WIKI_ICON;
  }
  static set WIKI_ICON(v) { InfoPanel.__clinit(); InfoPanel.__f_WIKI_ICON = v; }
  loggedLabel = new JLabel();
  emailLabel = new JRichTextPane();
  actionsContainer;
  client;
  eventBus;
  sessionManager;
  executor;
  runeliteVersion;
  githubLink;
  discordInvite;
  patreonLink;
  wikiLink;

  static __fieldAnns = {
    client: { type: "Client", anns: ["Inject"] },
    eventBus: { type: "EventBus", anns: ["Inject"], ctor: () => EventBus },
    sessionManager: { type: "SessionManager", anns: ["Inject"], ctor: () => SessionManager },
    executor: { type: "ScheduledExecutorService", anns: ["Inject"] },
    runeliteVersion: { type: "String", anns: ["Inject","Named(runelite.version)"], ctor: () => String },
    githubLink: { type: "String", anns: ["Inject","Named(runelite.github.link)"], ctor: () => String },
    discordInvite: { type: "String", anns: ["Inject","Named(runelite.discord.invite)"], ctor: () => String },
    patreonLink: { type: "String", anns: ["Inject","Named(runelite.patreon.link)"], ctor: () => String },
    wikiLink: { type: "String", anns: ["Inject","Named(runelite.wiki.link)"], ctor: () => String },
  };

  constructor() {
    super();
  }

  static __clinitDone = false;
  static __clinit() {
    if (InfoPanel.__clinitDone) return;
    InfoPanel.__clinitDone = true;
    (InfoPanel.ARROW_RIGHT_ICON = new ImageIcon(ImageUtil.loadImageResource((InfoPanel).class, "/util/arrow_right.png")));
    (InfoPanel.GITHUB_ICON = new ImageIcon(ImageUtil.loadImageResource((InfoPanel).class, "github_icon.png")));
    (InfoPanel.DISCORD_ICON = new ImageIcon(ImageUtil.loadImageResource((InfoPanel).class, "discord_icon.png")));
    (InfoPanel.PATREON_ICON = new ImageIcon(ImageUtil.loadImageResource((InfoPanel).class, "patreon_icon.png")));
    (InfoPanel.WIKI_ICON = new ImageIcon(ImageUtil.loadImageResource((InfoPanel).class, "wiki_icon.png")));
  }

  init() {
    setLayout(new BorderLayout());
    setBackground(ColorScheme.DARK_GRAY_COLOR);
    setBorder(new EmptyBorder(10, 10, 10, 10));
    let versionPanel = new JPanel();
    versionPanel.setBackground(ColorScheme.DARKER_GRAY_COLOR);
    versionPanel.setBorder(new EmptyBorder(10, 10, 10, 10));
    versionPanel.setLayout(new GridLayout(0, 1));
    let smallFont = FontManager.getRunescapeSmallFont();
    let version = new JLabel(InfoPanel.htmlLabel("RuneLite version: ", this.runeliteVersion));
    version.setFont(smallFont);
    let revision = new JLabel();
    revision.setFont(smallFont);
    let engineVer = (engineVer = String.format("Rev %d", this.client.getRevision()));
    revision.setText(InfoPanel.htmlLabel("Oldschool revision: ", engineVer));
    let launcher = new JLabel(InfoPanel.htmlLabel("Launcher version: ", MoreObjects.firstNonNull(RuneLiteProperties.getLauncherVersion(), "Unknown")));
    launcher.setFont(smallFont);
    this.loggedLabel.setForeground(ColorScheme.LIGHT_GRAY_COLOR);
    this.loggedLabel.setFont(smallFont);
    this.emailLabel.setForeground(Color.WHITE);
    this.emailLabel.setFont(smallFont);
    this.emailLabel.enableAutoLinkHandler(false);
    this.emailLabel.addHyperlinkListener((e) => {
      if ((__eq(HyperlinkEvent.EventType.ACTIVATED, e.getEventType()) && (e.getURL() != null)))
      {
        if (__eq(e.getURL().toString(), InfoPanel.RUNELITE_LOGIN))
        {
          this.executor.execute(__mref(this.sessionManager, "login"));
        }
      }
});
    versionPanel.add(version);
    versionPanel.add(revision);
    versionPanel.add(launcher);
    versionPanel.add(Box.createGlue());
    versionPanel.add(this.loggedLabel);
    versionPanel.add(this.emailLabel);
    (this.actionsContainer = new JPanel());
    this.actionsContainer.setBorder(new EmptyBorder(10, 0, 0, 0));
    this.actionsContainer.setLayout(new GridLayout(0, 1, 0, 10));
    this.actionsContainer.add(InfoPanel.buildLinkPanel(InfoPanel.GITHUB_ICON, "Report an issue or", "make a suggestion", this.githubLink));
    this.actionsContainer.add(InfoPanel.buildLinkPanel(InfoPanel.DISCORD_ICON, "Talk to us on our", "Discord server", this.discordInvite));
    this.actionsContainer.add(InfoPanel.buildLinkPanel(InfoPanel.PATREON_ICON, "Become a patron to", "help support RuneLite", this.patreonLink));
    this.actionsContainer.add(InfoPanel.buildLinkPanel(InfoPanel.WIKI_ICON, "Information about", "RuneLite and plugins", this.wikiLink));
    add(versionPanel, BorderLayout.NORTH);
    add(this.actionsContainer, BorderLayout.CENTER);
    this.updateLoggedIn();
    this.eventBus.register(this);
  }

  deinit() {
    this.eventBus.unregister(this);
  }

  static buildLinkPanel(...__args) {
    if (__args.length === 4) {
      if (typeof __args[1] === 'string' && typeof __args[2] === 'string' && typeof __args[3] === 'string') return InfoPanel.buildLinkPanel$4(...__args);
      if (typeof __args[1] === 'string' && typeof __args[2] === 'string' && __args[3] instanceof Runnable) return InfoPanel.buildLinkPanel$4(...__args);
    }
  }

  static buildLinkPanel$4(icon, topText, bottomText, url) {
    InfoPanel.__clinit();
    return InfoPanel.buildLinkPanel(icon, topText, bottomText, () => LinkBrowser.browse(url));
  }

  static buildLinkPanel$4(icon, topText, bottomText, callback) {
    InfoPanel.__clinit();
    let container = new JPanel();
    container.setBackground(ColorScheme.DARKER_GRAY_COLOR);
    container.setLayout(new BorderLayout());
    container.setBorder(new EmptyBorder(10, 10, 10, 10));
    let hoverColor = ColorScheme.DARKER_GRAY_HOVER_COLOR;
    let pressedColor = ColorScheme.DARKER_GRAY_COLOR.brighter();
    let iconLabel = new JLabel(icon);
    container.add(iconLabel, BorderLayout.WEST);
    let textContainer = new JPanel();
    textContainer.setBackground(ColorScheme.DARKER_GRAY_COLOR);
    textContainer.setLayout(new GridLayout(2, 1));
    textContainer.setBorder(new EmptyBorder(5, 10, 5, 10));
    container.addMouseListener(new (class extends MouseAdapter { mousePressed(mouseEvent) {
      container.setBackground(pressedColor);
      textContainer.setBackground(pressedColor);
}
mouseReleased(e) {
      callback.run();
      container.setBackground(hoverColor);
      textContainer.setBackground(hoverColor);
}
mouseEntered(e) {
      container.setBackground(hoverColor);
      textContainer.setBackground(hoverColor);
      container.setCursor(new Cursor(Cursor.HAND_CURSOR));
}
mouseExited(e) {
      container.setBackground(ColorScheme.DARKER_GRAY_COLOR);
      textContainer.setBackground(ColorScheme.DARKER_GRAY_COLOR);
      container.setCursor(new Cursor(Cursor.DEFAULT_CURSOR));
}
 })());
    let topLine = new JLabel(topText);
    topLine.setForeground(Color.WHITE);
    topLine.setFont(FontManager.getRunescapeSmallFont());
    let bottomLine = new JLabel(bottomText);
    bottomLine.setForeground(Color.WHITE);
    bottomLine.setFont(FontManager.getRunescapeSmallFont());
    textContainer.add(topLine);
    textContainer.add(bottomLine);
    container.add(textContainer, BorderLayout.CENTER);
    let arrowLabel = new JLabel(InfoPanel.ARROW_RIGHT_ICON);
    container.add(arrowLabel, BorderLayout.EAST);
    return container;
  }

  updateLoggedIn() {
    let name = ((this.sessionManager.getAccountSession() != null) ? this.sessionManager.getAccountSession().getUsername() : null);
    if ((name != null))
    {
      this.emailLabel.setContentType("text/plain");
      this.emailLabel.setText(name);
      this.loggedLabel.setText("Signed in as");
    }
    else
    {
      this.emailLabel.setContentType("text/html");
      this.emailLabel.setText((("<a href=\"" + InfoPanel.RUNELITE_LOGIN) + "\">Sign in</a> to sync settings to the cloud."));
      this.loggedLabel.setText("Not signed in");
    }
  }

  static htmlLabel(key, value_) {
    InfoPanel.__clinit();
    return (((("<html><body style = 'color:#a5a5a5'>" + key) + "<span style = 'color:white'>") + value_) + "</span></body></html>");
  }

  onSessionOpen(sessionOpen) {
    this.updateLoggedIn();
  }

  onSessionClose(e) {
    this.updateLoggedIn();
  }

}

