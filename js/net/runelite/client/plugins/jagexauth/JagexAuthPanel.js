import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { MoreObjects } from '../../../../../../tools/runtime/com/google/common/base/MoreObjects.js';
import { GridLayout } from '../../../../../../tools/runtime/java/awt/GridLayout.js';
import { List } from '../../../../../../tools/runtime/java/util/List.js';
import { JLabel } from '../../../../../../tools/runtime/javax/swing/JLabel.js';
import { JPanel } from '../../../../../../tools/runtime/javax/swing/JPanel.js';
import { Account } from '../../rs/auth/Account.js';
import { JagexAuthService } from '../../rs/auth/JagexAuthService.js';
import { Session } from '../../rs/auth/Session.js';
import { ColorScheme } from '../../ui/ColorScheme.js';
import { DynamicGridLayout } from '../../ui/DynamicGridLayout.js';
import { FontManager } from '../../ui/FontManager.js';
import { PluginPanel } from '../../ui/PluginPanel.js';
import { ImageUtil } from '../../util/ImageUtil.js';
import { SwingUtil } from '../../util/SwingUtil.js';
import { Exception } from '../../../../../../tools/runtime/java/lang/Exception.js';
import { Long } from '../../../../../../tools/runtime/java/lang/Long.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';
import { Thread } from '../../../../../../tools/runtime/java/lang/Thread.js';

export class JagexAuthPanel extends PluginPanel {
  static __f_DELETE_ICON_done = false;
  static get DELETE_ICON() {
    if (!JagexAuthPanel.__f_DELETE_ICON_done) { JagexAuthPanel.__f_DELETE_ICON_done = true; JagexAuthPanel.__f_DELETE_ICON = new ImageIcon(ImageUtil.loadImageResource((JagexAuthPanel).class, "/net/runelite/client/plugins/config/mdi_delete.png")); }
    return JagexAuthPanel.__f_DELETE_ICON;
  }
  static set DELETE_ICON(v) { JagexAuthPanel.__f_DELETE_ICON = v; JagexAuthPanel.__f_DELETE_ICON_done = true; }
  static __f_JAGEX_ACCOUNT_ICON_done = false;
  static get JAGEX_ACCOUNT_ICON() {
    if (!JagexAuthPanel.__f_JAGEX_ACCOUNT_ICON_done) { JagexAuthPanel.__f_JAGEX_ACCOUNT_ICON_done = true; JagexAuthPanel.__f_JAGEX_ACCOUNT_ICON = new ImageIcon(ImageUtil.resizeImage(ImageUtil.loadImageResource((JagexAuthPanel).class, "icon.png"), 16, 16)); }
    return JagexAuthPanel.__f_JAGEX_ACCOUNT_ICON;
  }
  static set JAGEX_ACCOUNT_ICON(v) { JagexAuthPanel.__f_JAGEX_ACCOUNT_ICON = v; JagexAuthPanel.__f_JAGEX_ACCOUNT_ICON_done = true; }
  jagexAuthService;
  sessionList = new JPanel(new DynamicGridLayout(0, 1, 0, 8));
  actions = new JPanel(new GridLayout(0, 1, 0, 4));
  addAccountButton = new JButton("Add Jagex Account");
  infoLabel = new JLabel();

  static log = {
    trace() {},
    debug() {},
    info() {},
    warn() {},
    error() {},
  };

  static __ctorParams = {
    1: [{ type: "JagexAuthService", ctor: () => JagexAuthService }],
  };

  constructor(jagexAuthService) {
    super(...arguments);
    (this.jagexAuthService = jagexAuthService);
    setBorder(new EmptyBorder(10, 10, 10, 10));
    setLayout(new DynamicGridLayout(0, 1, 0, 10));
    this.sessionList.setOpaque(false);
    this.addAccountButton.setToolTipText("Log in to a Jagex account");
    this.addAccountButton.addActionListener((e) => this.addAccount());
    let legacyAccountButton = new JButton("Use Legacy Account");
    legacyAccountButton.setToolTipText("Log in with a non-Jagex account");
    legacyAccountButton.addActionListener((e) => jagexAuthService.switchJagexAccount(null, null, null));
    this.actions.setOpaque(false);
    this.actions.add(this.addAccountButton);
    this.actions.add(legacyAccountButton);
  }

  static __clinitDone = false;
  static __clinit() {
    if (JagexAuthPanel.__clinitDone) return;
    JagexAuthPanel.__clinitDone = true;
  }

  rebuild() {
    let sessions = this.jagexAuthService.getSessions();
    removeAll();
    this.sessionList.removeAll();
    for (const session of sessions)
    {
      this.sessionList.add(this.createSessionCard(session));
    }
    this.infoLabel.setText((__isEmpty(sessions) ? "<html>You can create a Jagex account with the Jagex Launcher.</html>" : "<html>Click a character to switch to it. New characters can be created with the Jagex Launcher.</html>"));
    if ((!__isEmpty(sessions)))
    {
      add(this.sessionList);
    }
    add(this.actions);
    add(this.infoLabel);
    revalidate();
    repaint();
  }

  addAccount() {
    this.addAccountButton.setEnabled(false);
    new Thread(() => {
      try {
        this.jagexAuthService.performJagexAuthFlow();
      }
      catch (ex)
      {
        JagexAuthPanel.log.error("Unable to add Jagex account", ex);
      }
      finally
      {
        SwingUtilities.invokeLater(() => {
          this.addAccountButton.setEnabled(true);
          this.rebuild();
  });
      }
}, "JagexAuth").start();
  }

  removeSession(session) {
    this.jagexAuthService.removeSession(session);
    this.rebuild();
  }

  createSessionCard(session) {
    let title = new JLabel(session.getNickname(), JagexAuthPanel.JAGEX_ACCOUNT_ICON, SwingConstants.LEADING);
    title.setIconTextGap(6);
    title.setFont(FontManager.getRunescapeBoldFont());
    title.setForeground(ColorScheme.BRAND_ORANGE);
    let removeButton = new JButton(JagexAuthPanel.DELETE_ICON);
    SwingUtil.removeButtonDecorations(removeButton);
    removeButton.setToolTipText("Remove account");
    removeButton.addActionListener((e) => this.removeSession(session));
    let header = new JPanel(new BorderLayout(4, 0));
    header.setOpaque(false);
    header.setBorder(new CompoundBorder(new MatteBorder(0, 0, 1, 0, ColorScheme.DARK_GRAY_COLOR), new EmptyBorder(2, 10, 2, 0)));
    header.add(title, BorderLayout.CENTER);
    header.add(removeButton, BorderLayout.EAST);
    let characters = new JPanel(new DynamicGridLayout(0, 1));
    characters.setOpaque(false);
    characters.setBorder(new EmptyBorder(2, 0, 2, 0));
    let accounts = this.jagexAuthService.getAccounts(session.getSessionId());
    if (((accounts == null) || (accounts.length == 0)))
    {
      let empty = new JLabel("No characters");
      empty.setForeground(ColorScheme.LIGHT_GRAY_COLOR);
      empty.setBorder(new EmptyBorder(6, 10, 6, 10));
      characters.add(empty);
    }
    else
    {
      for (const account of accounts)
      {
        let displayName = account.getDisplayName();
        let button = JagexAuthPanel.createCharacterButton(MoreObjects.firstNonNull(displayName, "<New Character>"));
        button.addActionListener((e) => this.jagexAuthService.switchJagexAccount(session.getSessionId(), Long.toString(account.getAccountId()), displayName));
        characters.add(button);
      }
    }
    let card = new JPanel(new BorderLayout());
    card.setBackground(ColorScheme.DARKER_GRAY_COLOR);
    card.add(header, BorderLayout.NORTH);
    card.add(characters, BorderLayout.CENTER);
    return card;
  }

  static createCharacterButton(text) {
    JagexAuthPanel.__clinit();
    let button = new JButton(text);
    button.setBackground(ColorScheme.DARKER_GRAY_COLOR);
    button.setBorder(new EmptyBorder(6, 10, 6, 10));
    button.setHorizontalAlignment(SwingConstants.LEADING);
    return button;
  }

}

