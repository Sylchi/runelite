import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { KeyEvent } from '../../../../../../tools/runtime/java/awt/event/KeyEvent.js';
import { KeyListener } from '../../../../../../tools/runtime/java/awt/event/KeyListener.js';
import { Arrays } from '../../../../../../tools/runtime/java/util/Arrays.js';
import { Objects } from '../../../../../../tools/runtime/java/util/Objects.js';
import { Pattern } from '../../../../../../tools/runtime/java/util/regex/Pattern.js';
import { Client } from '../../../api/Client.js';
import { FriendsChatManager } from '../../../api/FriendsChatManager.js';
import { Nameable } from '../../../api/Nameable.js';
import { NameableContainer } from '../../../api/NameableContainer.js';
import { Player } from '../../../api/Player.js';
import { WorldView } from '../../../api/WorldView.js';
import { ClanID } from '../../../api/clan/ClanID.js';
import { ClanMember } from '../../../api/clan/ClanMember.js';
import { ClanSettings } from '../../../api/clan/ClanSettings.js';
import { Character } from '../../../../../../tools/runtime/java/lang/Character.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';
import { HiscoreConfig } from './HiscoreConfig.js';

export class NameAutocompleter {
  static __f_NBSP_done = false;
  static get NBSP() {
    if (!NameAutocompleter.__f_NBSP_done) { NameAutocompleter.__f_NBSP_done = true; NameAutocompleter.__f_NBSP = Character.toString(((160) & 0xffff)); }
    return NameAutocompleter.__f_NBSP;
  }
  static set NBSP(v) { NameAutocompleter.__f_NBSP = v; NameAutocompleter.__f_NBSP_done = true; }
  static __f_INVALID_CHARS_done = false;
  static get INVALID_CHARS() {
    if (!NameAutocompleter.__f_INVALID_CHARS_done) { NameAutocompleter.__f_INVALID_CHARS_done = true; NameAutocompleter.__f_INVALID_CHARS = Pattern.compile("[^a-zA-Z0-9_ -]"); }
    return NameAutocompleter.__f_INVALID_CHARS;
  }
  static set INVALID_CHARS(v) { NameAutocompleter.__f_INVALID_CHARS = v; NameAutocompleter.__f_INVALID_CHARS_done = true; }
  static __f_MAX_SEARCH_HISTORY_done = false;
  static get MAX_SEARCH_HISTORY() {
    if (!NameAutocompleter.__f_MAX_SEARCH_HISTORY_done) { NameAutocompleter.__f_MAX_SEARCH_HISTORY_done = true; NameAutocompleter.__f_MAX_SEARCH_HISTORY = 25; }
    return NameAutocompleter.__f_MAX_SEARCH_HISTORY;
  }
  static set MAX_SEARCH_HISTORY(v) { NameAutocompleter.__f_MAX_SEARCH_HISTORY = v; NameAutocompleter.__f_MAX_SEARCH_HISTORY_done = true; }
  client;
  hiscoreConfig;
  searchHistory = EvictingQueue.create(NameAutocompleter.MAX_SEARCH_HISTORY);
  autocompleteName;
  autocompleteNamePattern;

  static log = {
    trace() {},
    debug() {},
    info() {},
    warn() {},
    error() {},
  };

  static __ctorParams = {
    2: [{ type: "Client" }, { type: "HiscoreConfig", ctor: () => HiscoreConfig }],
  };

  constructor(client, hiscoreConfig) {
    (this.client = client);
    (this.hiscoreConfig = hiscoreConfig);
  }

  static __clinitDone = false;
  static __clinit() {
    if (NameAutocompleter.__clinitDone) return;
    NameAutocompleter.__clinitDone = true;
  }

  keyPressed(e) {
  }

  keyReleased(e) {
  }

  keyTyped(e) {
    if ((!this.hiscoreConfig.autocomplete()))
    {
      return;
    }
    let input = e.getSource();
    let inputText = input.getText();
    if ((input.getSelectionEnd() != inputText.length))
    {
      return;
    }
    let charToInsert = Character.toString(e.getKeyChar());
    if ((NameAutocompleter.INVALID_CHARS.matcher(charToInsert).find() || NameAutocompleter.INVALID_CHARS.matcher(inputText).find()))
    {
      return;
    }
    if (((this.autocompleteName != null) && this.autocompleteNamePattern.matcher(inputText).matches()))
    {
      if (this.isExpectedNext(input, charToInsert))
      {
        try {
          let insertIndex = input.getSelectionStart();
          let doc = input.getDocument();
          doc.remove(insertIndex, 1);
          doc.insertString(insertIndex, charToInsert, null);
          input.select((insertIndex + 1), input.getSelectionEnd());
        }
        catch (ex)
        {
          NameAutocompleter.log.warn("Could not insert character.", ex);
        }
        e.consume();
      }
      else
      {
        this.newAutocomplete(e);
      }
    }
    else
    {
      this.newAutocomplete(e);
    }
  }

  newAutocomplete(e) {
    let input = e.getSource();
    let inputText = input.getText();
    let nameStart = (inputText.substring(0, input.getSelectionStart()) + e.getKeyChar());
    if (this.findAutocompleteName(nameStart))
    {
      let name = this.autocompleteName;
      SwingUtilities.invokeLater(() => {
        try {
          input.getDocument().insertString(nameStart.length, name.substring(nameStart.length), null);
          input.select(nameStart.length, name.length);
        }
        catch (ex)
        {
          NameAutocompleter.log.warn("Could not autocomplete name.", ex);
        }
});
    }
  }

  findAutocompleteName(nameStart) {
    let pattern;
    let autocompleteName;
    (pattern = Pattern.compile((("(?i)^" + nameStart.replaceAll("[ _-]", (("[ _" + NameAutocompleter.NBSP) + "-]"))) + ".+?")));
    (autocompleteName = this.searchHistory.stream().filter((n) => pattern.matcher(n).matches()).findFirst());
    if ((!autocompleteName.isPresent()))
    {
      let friendContainer = this.client.getFriendContainer();
      if ((friendContainer != null))
      {
        (autocompleteName = Arrays.stream(friendContainer.getMembers()).map(__mref(Nameable, "getName")).filter((n) => pattern.matcher(n).matches()).findFirst());
      }
    }
    if ((!autocompleteName.isPresent()))
    {
      let friendsChatManager = this.client.getFriendsChatManager();
      if ((friendsChatManager != null))
      {
        (autocompleteName = Arrays.stream(friendsChatManager.getMembers()).map(__mref(Nameable, "getName")).filter((n) => pattern.matcher(n).matches()).findFirst());
      }
    }
    if ((!autocompleteName.isPresent()))
    {
      let clanSettings = [this.client.getClanSettings(ClanID.CLAN), this.client.getClanSettings(ClanID.GROUP_IRONMAN), this.client.getGuestClanSettings()];
      (autocompleteName = Arrays.stream(clanSettings).filter(__mref(Objects, "nonNull")).flatMap((cs) => cs.getMembers().stream()).map(__mref(ClanMember, "getName")).filter((n) => pattern.matcher(n).matches()).findFirst());
    }
    if ((!autocompleteName.isPresent()))
    {
      let wv = this.client.getTopLevelWorldView();
      (autocompleteName = wv.players().stream().filter(__mref(Objects, "nonNull")).map(__mref(Player, "getName")).filter(__mref(Objects, "nonNull")).filter((n) => pattern.matcher(n).matches()).findFirst());
    }
    if (autocompleteName.isPresent())
    {
      (this.autocompleteName = autocompleteName.get_().replace(NameAutocompleter.NBSP, " "));
      (this.autocompleteNamePattern = Pattern.compile((("(?i)^" + this.autocompleteName.replaceAll("[ _-]", "[ _-]")) + "$")));
    }
    else
    {
      (this.autocompleteName = null);
      (this.autocompleteNamePattern = null);
    }
    return autocompleteName.isPresent();
  }

  addToSearchHistory(name) {
    if ((!this.searchHistory.contains(name)))
    {
      this.searchHistory.offer(name);
    }
  }

  isExpectedNext(input, nextChar) {
    let expected;
    if ((input.getSelectionStart() < input.getSelectionEnd()))
    {
      try {
        (expected = input.getText(input.getSelectionStart(), 1));
      }
      catch (ex)
      {
        NameAutocompleter.log.warn("Could not get first character from input selection.", ex);
        return false;
      }
    }
    else
    {
      (expected = "");
    }
    return __eqIgnoreCase(nextChar, expected);
  }

}

