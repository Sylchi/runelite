import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { ArrayList } from '../../../../../../tools/runtime/java/util/ArrayList.js';
import { Collection } from '../../../../../../tools/runtime/java/util/Collection.js';
import { HashMap } from '../../../../../../tools/runtime/java/util/HashMap.js';
import { List } from '../../../../../../tools/runtime/java/util/List.js';
import { Pattern } from '../../../../../../tools/runtime/java/util/regex/Pattern.js';
import { Client } from '../../../api/Client.js';
import { FontTypeFace } from '../../../api/FontTypeFace.js';
import { ScriptID } from '../../../api/ScriptID.js';
import { WidgetLoaded } from '../../../api/events/WidgetLoaded.js';
import { InterfaceID } from '../../../api/gameval/InterfaceID.js';
import { Widget } from '../../../api/widgets/Widget.js';
import { ClientThread } from '../../callback/ClientThread.js';
import { Plugin } from '../Plugin.js';
import { ArdougneDiaryRequirement } from './diaries/ArdougneDiaryRequirement.js';
import { DesertDiaryRequirement } from './diaries/DesertDiaryRequirement.js';
import { FaladorDiaryRequirement } from './diaries/FaladorDiaryRequirement.js';
import { FremennikDiaryRequirement } from './diaries/FremennikDiaryRequirement.js';
import { KandarinDiaryRequirement } from './diaries/KandarinDiaryRequirement.js';
import { KaramjaDiaryRequirement } from './diaries/KaramjaDiaryRequirement.js';
import { KourendDiaryRequirement } from './diaries/KourendDiaryRequirement.js';
import { LumbridgeDiaryRequirement } from './diaries/LumbridgeDiaryRequirement.js';
import { MorytaniaDiaryRequirement } from './diaries/MorytaniaDiaryRequirement.js';
import { VarrockDiaryRequirement } from './diaries/VarrockDiaryRequirement.js';
import { WesternDiaryRequirement } from './diaries/WesternDiaryRequirement.js';
import { WildernessDiaryRequirement } from './diaries/WildernessDiaryRequirement.js';
import { Text } from '../../util/Text.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';
import { StringBuilder } from '../../../../../../tools/runtime/java/lang/StringBuilder.js';
import { DiaryRequirement } from './DiaryRequirement.js';
import { GenericDiaryRequirement } from './GenericDiaryRequirement.js';
import { Requirement } from './Requirement.js';

export class DiaryRequirementsPlugin extends Plugin {
  static __f_AND_JOINER_done = false;
  static get AND_JOINER() {
    if (!DiaryRequirementsPlugin.__f_AND_JOINER_done) { DiaryRequirementsPlugin.__f_AND_JOINER_done = true; DiaryRequirementsPlugin.__f_AND_JOINER = ", "; }
    return DiaryRequirementsPlugin.__f_AND_JOINER;
  }
  static set AND_JOINER(v) { DiaryRequirementsPlugin.__f_AND_JOINER = v; DiaryRequirementsPlugin.__f_AND_JOINER_done = true; }
  static __f_AND_JOINER_PATTERN_done = false;
  static get AND_JOINER_PATTERN() {
    if (!DiaryRequirementsPlugin.__f_AND_JOINER_PATTERN_done) { DiaryRequirementsPlugin.__f_AND_JOINER_PATTERN_done = true; DiaryRequirementsPlugin.__f_AND_JOINER_PATTERN = Pattern.compile("(?<=, )"); }
    return DiaryRequirementsPlugin.__f_AND_JOINER_PATTERN;
  }
  static set AND_JOINER_PATTERN(v) { DiaryRequirementsPlugin.__f_AND_JOINER_PATTERN = v; DiaryRequirementsPlugin.__f_AND_JOINER_PATTERN_done = true; }
  client;
  clientThread;

  static log = {
    trace() {},
    debug() {},
    info() {},
    warn() {},
    error() {},
  };

  static __fieldAnns = {
    client: { type: "Client", anns: ["Inject"] },
    clientThread: { type: "ClientThread", anns: ["Inject"], ctor: () => ClientThread },
  };

  constructor() {
    super();
  }

  static __clinitDone = false;
  static __clinit() {
    if (DiaryRequirementsPlugin.__clinitDone) return;
    DiaryRequirementsPlugin.__clinitDone = true;
  }

  onWidgetLoaded(event) {
    if ((event.getGroupId() == InterfaceID.JOURNALSCROLL))
    {
      let widgetTitle = Text.removeTags(this.client.getWidget(InterfaceID.Journalscroll.TITLE).getText()).replace(32, 95).toUpperCase();
      if (widgetTitle.startsWith("ACHIEVEMENT_DIARY"))
      {
        this.showDiaryRequirements();
      }
    }
  }

  showDiaryRequirements() {
    let widget = this.client.getWidget(InterfaceID.Journalscroll.TEXTLAYER);
    let children = widget.getStaticChildren();
    let titleWidget = children[0];
    if ((titleWidget == null))
    {
      return;
    }
    let font = titleWidget.getFont();
    let maxWidth = titleWidget.getWidth();
    let originalAchievements = this.getOriginalAchievements(children);
    let newRequirements = new ArrayList(originalAchievements);
    let requirements = this.getRequirementsForTitle(titleWidget.getText());
    if ((requirements == null))
    {
      DiaryRequirementsPlugin.log.debug("Unknown achievement diary {}", titleWidget.getText());
      return;
    }
    let skillRequirements = this.buildRequirements(requirements.getRequirements());
    if ((skillRequirements == null))
    {
      return;
    }
    let offset = 0;
    let taskBuffer = "";
    for (let i = 0; (i < originalAchievements.size()); (i++))
    {
      let rowText = Text.removeTags(originalAchievements.get_(i));
      if ((skillRequirements.get_(((taskBuffer + " ") + rowText)) != null))
      {
        (taskBuffer = ((taskBuffer + " ") + rowText));
      }
      else
      {
        (taskBuffer = rowText);
      }
      if ((skillRequirements.get_(taskBuffer) != null))
      {
        let levelRequirement = skillRequirements.get_(taskBuffer);
        let task = originalAchievements.get_(i);
        let taskWidth = font.getTextWidth(task);
        let ourWidth = font.getTextWidth(levelRequirement);
        let strike = (task.startsWith("<str>") ? "<str>" : "");
        if (((ourWidth + taskWidth) < maxWidth))
        {
          newRequirements.set_((i + offset), (task + levelRequirement));
        }
        else
        if ((ourWidth < maxWidth))
        {
          newRequirements.add((i + (offset++)), (strike + levelRequirement));
        }
        else
        {
          let b = new StringBuilder();
          b.append(task);
          let runningWidth = font.getTextWidth(b.toString());
          for (const word of DiaryRequirementsPlugin.AND_JOINER_PATTERN.split(levelRequirement))
          {
            let wordWidth = font.getTextWidth(word);
            if (((runningWidth == 0) || ((wordWidth + runningWidth) < maxWidth)))
            {
              (runningWidth += wordWidth);
              b.append(word);
            }
            else
            {
              newRequirements.add((i + (offset++)), b.toString());
              b.delete_(0, b.length);
              (runningWidth = wordWidth);
              b.append(strike);
              b.append(word);
            }
          }
          newRequirements.set_((i + offset), b.toString());
        }
      }
    }
    let lastLine = 0;
    for (let i = 0; ((i < newRequirements.size()) && (i < children.length)); (i++))
    {
      let achievementWidget = children[i];
      let text = newRequirements.get_(i);
      achievementWidget.setText(text);
      if (((text != null) && (!__isEmpty(text))))
      {
        (lastLine = i);
      }
    }
    let numLines = lastLine;
    this.clientThread.invokeLater(() => this.client.runScript(ScriptID.DIARY_UPDATE_LINECOUNT, 1, numLines));
  }

  getOriginalAchievements(children) {
    let preloadedRequirements = new ArrayList(children.length);
    for (const requirementWidget of children)
    {
      preloadedRequirements.add(requirementWidget.getText());
    }
    return preloadedRequirements;
  }

  getRequirementsForTitle(title) {
    let diaryName = Text.removeTags(title.replace(" ", "_").toUpperCase());
    let diaryRequirementContainer;
    switch (diaryName) {
      case "ARDOUGNE_AREA_TASKS":
      case "DESERT_TASKS":
      case "FALADOR_AREA_TASKS":
      case "FREMENNIK_TASKS":
      case "KANDARIN_TASKS":
      case "KARAMJA_AREA_TASKS":
      case "KOUREND_&_KEBOS_TASKS":
      case "LUMBRIDGE_&_DRAYNOR_TASKS":
      case "MORYTANIA_TASKS":
      case "VARROCK_TASKS":
      case "WESTERN_AREA_TASKS":
      case "WILDERNESS_AREA_TASKS":
      default:
    }
    return diaryRequirementContainer;
  }

  buildRequirements(requirements) {
    let reqs = new HashMap();
    for (const req of requirements)
    {
      let b = new StringBuilder();
      b.append("<col=ffffff>(");
      (!__isEmpty(req.getRequirements()));
      for (const ireq of req.getRequirements())
      {
        let satifisfied = ireq.satisfiesRequirement(this.client);
        b.append((satifisfied ? "<col=000080><str>" : "<col=800000>"));
        b.append(ireq.toString());
        b.append((satifisfied ? "</str>" : "<col=000080>"));
        b.append(DiaryRequirementsPlugin.AND_JOINER);
      }
      b.delete_((b.length - DiaryRequirementsPlugin.AND_JOINER.length), b.length);
      b.append("<col=ffffff>)");
      reqs.put(req.getTask(), b.toString());
    }
    return reqs;
  }

}

