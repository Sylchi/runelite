import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { PartyMemberBox } from './PartyMemberBox.js';
import { HashMap } from '../../../../../../tools/runtime/java/util/HashMap.js';
import { Locale } from '../../../../../../tools/runtime/java/util/Locale.js';
import { JPanel } from '../../../../../../tools/runtime/javax/swing/JPanel.js';
import { ClientThread } from '../../callback/ClientThread.js';
import { PartyService } from '../../party/PartyService.js';
import { PartyMemberData } from './data/PartyMemberData.js';
import { ColorScheme } from '../../ui/ColorScheme.js';
import { PluginPanel } from '../../ui/PluginPanel.js';
import { DragAndDropReorderPane } from '../../ui/components/DragAndDropReorderPane.js';
import { PluginErrorPanel } from '../../ui/components/PluginErrorPanel.js';
import { Character } from '../../../../../../tools/runtime/java/lang/Character.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';
import { PartyConfig } from './PartyConfig.js';
import { PartyPlugin } from './PartyPlugin.js';

export class PartyPanel extends PluginPanel {
  static __f_BTN_CREATE_TEXT_done = false;
  static get BTN_CREATE_TEXT() {
    if (!PartyPanel.__f_BTN_CREATE_TEXT_done) { PartyPanel.__f_BTN_CREATE_TEXT_done = true; PartyPanel.__f_BTN_CREATE_TEXT = "Create party"; }
    return PartyPanel.__f_BTN_CREATE_TEXT;
  }
  static set BTN_CREATE_TEXT(v) { PartyPanel.__f_BTN_CREATE_TEXT = v; PartyPanel.__f_BTN_CREATE_TEXT_done = true; }
  static __f_BTN_LEAVE_TEXT_done = false;
  static get BTN_LEAVE_TEXT() {
    if (!PartyPanel.__f_BTN_LEAVE_TEXT_done) { PartyPanel.__f_BTN_LEAVE_TEXT_done = true; PartyPanel.__f_BTN_LEAVE_TEXT = "Leave"; }
    return PartyPanel.__f_BTN_LEAVE_TEXT;
  }
  static set BTN_LEAVE_TEXT(v) { PartyPanel.__f_BTN_LEAVE_TEXT = v; PartyPanel.__f_BTN_LEAVE_TEXT_done = true; }
  plugin;
  party;
  config;
  memberBoxes = new HashMap();
  startButton = new JButton();
  joinPartyButton = new JButton();
  rejoinPartyButton = new JButton();
  copyPartyIdButton = new JButton();
  noPartyPanel = new PluginErrorPanel();
  partyEmptyPanel = new PluginErrorPanel();
  memberBoxPanel = new DragAndDropReorderPane();

  static __ctorParams = {
    4: [{ type: "ClientThread", ctor: () => ClientThread }, { type: "PartyPlugin", ctor: () => PartyPlugin }, { type: "PartyConfig", ctor: () => PartyConfig }, { type: "PartyService", ctor: () => PartyService }],
  };

  constructor(clientThread, plugin, config, party) {
    super(...arguments);
    (this.plugin = plugin);
    (this.party = party);
    (this.config = config);
    setBorder(new EmptyBorder(10, 10, 10, 10));
    setBackground(ColorScheme.DARK_GRAY_COLOR);
    setLayout(new BorderLayout());
    let layoutPanel = new JPanel();
    let boxLayout = new BoxLayout(layoutPanel, BoxLayout.Y_AXIS);
    layoutPanel.setLayout(boxLayout);
    add(layoutPanel, BorderLayout.NORTH);
    let topPanel = new JPanel();
    topPanel.setBorder(new EmptyBorder(0, 0, 4, 0));
    topPanel.setLayout(new GridBagLayout());
    let c = new GridBagConstraints();
    (c.fill = GridBagConstraints.HORIZONTAL);
    (c.insets = new Insets(0, 2, 4, 2));
    (c.gridx = 0);
    (c.gridy = 0);
    topPanel.add(this.startButton, c);
    (c.gridx = 1);
    (c.gridy = 0);
    topPanel.add(this.joinPartyButton, c);
    (c.gridx = 1);
    (c.gridy = 0);
    topPanel.add(this.copyPartyIdButton, c);
    (c.gridx = 0);
    (c.gridy = 1);
    (c.gridwidth = 2);
    topPanel.add(this.rejoinPartyButton, c);
    layoutPanel.add(topPanel);
    layoutPanel.add(this.memberBoxPanel);
    this.startButton.setText((party.isInParty() ? PartyPanel.BTN_LEAVE_TEXT : PartyPanel.BTN_CREATE_TEXT));
    this.startButton.setFocusable(false);
    this.joinPartyButton.setText("Join party");
    this.joinPartyButton.setFocusable(false);
    this.rejoinPartyButton.setText("Join previous party");
    this.rejoinPartyButton.setFocusable(false);
    this.copyPartyIdButton.setText("Copy passphrase");
    this.copyPartyIdButton.setFocusable(false);
    this.startButton.addActionListener((e) => {
      if (party.isInParty())
      {
        let result = JOptionPane.showOptionDialog(this.startButton, "Are you sure you want to leave the party?", "Leave party?", JOptionPane.YES_NO_OPTION, JOptionPane.WARNING_MESSAGE, null, ["Yes", "No"], "No");
        if ((result == JOptionPane.YES_OPTION))
        {
          plugin.leaveParty();
        }
      }
      else
      {
        clientThread.invokeLater(() => party.changeParty(party.generatePassphrase()));
      }
});
    this.joinPartyButton.addActionListener((e) => {
      if ((!party.isInParty()))
      {
        let s = JOptionPane.showInputDialog(this.joinPartyButton, "Please enter the party passphrase:", "Party Passphrase", JOptionPane.PLAIN_MESSAGE, null, null, "");
        if ((s == null))
        {
          return;
        }
        (s = s.toLowerCase(Locale.US));
        for (let i = 0; (i < s.length); (i++))
        {
          let ch = s.charCodeAt(i);
          if ((((!Character.isLetter(ch)) && (!Character.isDigit(ch))) && (ch != 45)))
          {
            JOptionPane.showMessageDialog(this.joinPartyButton, "Party passphrase must be a combination of alphanumeric or hyphen characters.", "Invalid party passphrase", JOptionPane.ERROR_MESSAGE);
            return;
          }
        }
        party.changeParty(s);
      }
});
    this.rejoinPartyButton.addActionListener((e) => {
      if ((!party.isInParty()))
      {
        party.changeParty(config.previousPartyId());
      }
});
    this.copyPartyIdButton.addActionListener((e) => {
      if (party.isInParty())
      {
        let clipboard = Toolkit.getDefaultToolkit().getSystemClipboard();
        clipboard.setContents(new StringSelection(party.getPartyPassphrase()), null);
      }
});
    this.noPartyPanel.setContent("Not in a party", "Create a party to begin.");
    this.updateParty();
  }

  static __clinitDone = false;
  static __clinit() {
    if (PartyPanel.__clinitDone) return;
    PartyPanel.__clinitDone = true;
  }

  updateParty() {
    remove(this.noPartyPanel);
    remove(this.partyEmptyPanel);
    this.startButton.setText((this.party.isInParty() ? PartyPanel.BTN_LEAVE_TEXT : PartyPanel.BTN_CREATE_TEXT));
    this.joinPartyButton.setVisible((!this.party.isInParty()));
    this.rejoinPartyButton.setVisible((!this.party.isInParty()));
    this.copyPartyIdButton.setVisible(this.party.isInParty());
    if ((!this.party.isInParty()))
    {
      add(this.noPartyPanel);
    }
    else
    if ((this.plugin.getPartyDataMap().size() <= 1))
    {
      this.partyEmptyPanel.setContent("Party created", (("You can now invite friends!<br/>Your party passphrase is: " + this.party.getPartyPassphrase()) + "."));
      add(this.partyEmptyPanel);
    }
  }

  addMember(partyData) {
    if ((!this.memberBoxes.containsKey(partyData.getMemberId())))
    {
      let partyMemberBox = new PartyMemberBox(this.config, this.memberBoxPanel, partyData, this.party);
      this.memberBoxes.put(partyData.getMemberId(), partyMemberBox);
      this.memberBoxPanel.add(partyMemberBox);
      this.memberBoxPanel.revalidate();
    }
    this.updateParty();
  }

  removeAllMembers() {
    this.memberBoxes.forEach((key, value_) => this.memberBoxPanel.remove(value_));
    this.memberBoxPanel.revalidate();
    this.memberBoxes.clear();
    this.updateParty();
  }

  removeMember(memberId) {
    let memberBox = this.memberBoxes.remove(memberId);
    if ((memberBox != null))
    {
      this.memberBoxPanel.remove(memberBox);
      this.memberBoxPanel.revalidate();
    }
    this.updateParty();
  }

  updateMember(userId) {
    let memberBox = this.memberBoxes.get_(userId);
    if ((memberBox != null))
    {
      memberBox.update();
    }
  }

  updateAll() {
    this.memberBoxes.forEach((key, value_) => value_.update());
  }

}

