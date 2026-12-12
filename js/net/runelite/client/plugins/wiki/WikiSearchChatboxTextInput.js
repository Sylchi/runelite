import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { WikiPlugin } from './WikiPlugin.js';
import { ImmutableList } from '../../../../../../tools/runtime/com/google/common/collect/ImmutableList.js';
import { KeyEvent } from '../../../../../../tools/runtime/java/awt/event/KeyEvent.js';
import { IOException } from '../../../../../../tools/runtime/java/io/IOException.js';
import { List } from '../../../../../../tools/runtime/java/util/List.js';
import { JavaScriptCallback } from '../../../api/widgets/JavaScriptCallback.js';
import { Widget } from '../../../api/widgets/Widget.js';
import { WidgetPositionMode } from '../../../api/widgets/WidgetPositionMode.js';
import { WidgetSizeMode } from '../../../api/widgets/WidgetSizeMode.js';
import { WidgetTextAlignment } from '../../../api/widgets/WidgetTextAlignment.js';
import { WidgetType } from '../../../api/widgets/WidgetType.js';
import { ClientThread } from '../../callback/ClientThread.js';
import { ChatboxPanelManager } from '../../game/chatbox/ChatboxPanelManager.js';
import { ChatboxTextInput } from '../../game/chatbox/ChatboxTextInput.js';
import { JagexColors } from '../../ui/JagexColors.js';
import { LinkBrowser } from '../../util/LinkBrowser.js';
import { HttpUrl } from '../../../../../../tools/runtime/okhttp3/HttpUrl.js';
import { OkHttpClient } from '../../../../../../tools/runtime/okhttp3/OkHttpClient.js';
import { Boolean } from '../../../../../../tools/runtime/java/lang/Boolean.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';

export class WikiSearchChatboxTextInput extends ChatboxTextInput {
  static __f_LINE_HEIGHT_done = false;
  static get LINE_HEIGHT() {
    if (!WikiSearchChatboxTextInput.__f_LINE_HEIGHT_done) { WikiSearchChatboxTextInput.__f_LINE_HEIGHT_done = true; WikiSearchChatboxTextInput.__f_LINE_HEIGHT = 20; }
    return WikiSearchChatboxTextInput.__f_LINE_HEIGHT;
  }
  static set LINE_HEIGHT(v) { WikiSearchChatboxTextInput.__f_LINE_HEIGHT = v; WikiSearchChatboxTextInput.__f_LINE_HEIGHT_done = true; }
  static __f_CHATBOX_HEIGHT_done = false;
  static get CHATBOX_HEIGHT() {
    if (!WikiSearchChatboxTextInput.__f_CHATBOX_HEIGHT_done) { WikiSearchChatboxTextInput.__f_CHATBOX_HEIGHT_done = true; WikiSearchChatboxTextInput.__f_CHATBOX_HEIGHT = 120; }
    return WikiSearchChatboxTextInput.__f_CHATBOX_HEIGHT;
  }
  static set CHATBOX_HEIGHT(v) { WikiSearchChatboxTextInput.__f_CHATBOX_HEIGHT = v; WikiSearchChatboxTextInput.__f_CHATBOX_HEIGHT_done = true; }
  static __f_MAX_NUM_PREDICTIONS_done = false;
  static get MAX_NUM_PREDICTIONS() {
    if (!WikiSearchChatboxTextInput.__f_MAX_NUM_PREDICTIONS_done) { WikiSearchChatboxTextInput.__f_MAX_NUM_PREDICTIONS_done = true; WikiSearchChatboxTextInput.__f_MAX_NUM_PREDICTIONS = ((Math.trunc(WikiSearchChatboxTextInput.CHATBOX_HEIGHT / WikiSearchChatboxTextInput.LINE_HEIGHT)) - 2); }
    return WikiSearchChatboxTextInput.__f_MAX_NUM_PREDICTIONS;
  }
  static set MAX_NUM_PREDICTIONS(v) { WikiSearchChatboxTextInput.__f_MAX_NUM_PREDICTIONS = v; WikiSearchChatboxTextInput.__f_MAX_NUM_PREDICTIONS_done = true; }
  static __f_PREDICTION_DEBOUNCE_DELAY_MS_done = false;
  static get PREDICTION_DEBOUNCE_DELAY_MS() {
    if (!WikiSearchChatboxTextInput.__f_PREDICTION_DEBOUNCE_DELAY_MS_done) { WikiSearchChatboxTextInput.__f_PREDICTION_DEBOUNCE_DELAY_MS_done = true; WikiSearchChatboxTextInput.__f_PREDICTION_DEBOUNCE_DELAY_MS = 200; }
    return WikiSearchChatboxTextInput.__f_PREDICTION_DEBOUNCE_DELAY_MS;
  }
  static set PREDICTION_DEBOUNCE_DELAY_MS(v) { WikiSearchChatboxTextInput.__f_PREDICTION_DEBOUNCE_DELAY_MS = v; WikiSearchChatboxTextInput.__f_PREDICTION_DEBOUNCE_DELAY_MS_done = true; }
  chatboxPanelManager;
  runningRequest = null;
  predictions = ImmutableList.of_();
  selectedPrediction = (-1);
  offPrediction = null;

  static log = {
    trace() {},
    debug() {},
    info() {},
    warn() {},
    error() {},
  };

  static __ctorParams = {
    6: [{ type: "ChatboxPanelManager", ctor: () => ChatboxPanelManager }, { type: "ClientThread", ctor: () => ClientThread }, { type: "ScheduledExecutorService" }, { type: "boolean" }, { type: "OkHttpClient", ctor: () => OkHttpClient }, { type: "Gson" }],
  };

  constructor(chatboxPanelManager, clientThread, scheduledExecutorService, developerMode, okHttpClient, gson) {
    super(this.chatboxPanelManager, clientThread);
    (this.chatboxPanelManager = chatboxPanelManager);
    lines(1);
    prompt("OSRS Wiki Search");
    onDone((string) => {
      if (((string != null) && (string.length > 0)))
      {
        this.search(string);
      }
});
    onChanged((searchString) => {
      (this.selectedPrediction = (-1));
      let rr = this.runningRequest;
      if ((rr != null))
      {
        rr.cancel(false);
      }
      if ((searchString.length <= 1))
      {
        (this.runningRequest = null);
        clientThread.invokeLater(() => {
          (this.predictions = ImmutableList.of_());
          this.update();
  });
        return;
      }
      (this.runningRequest = scheduledExecutorService.schedule(() => {
        let url = WikiPlugin.WIKI_API.newBuilder().addQueryParameter("action", "opensearch").addQueryParameter("search", searchString).addQueryParameter("redirects", "resolve").addQueryParameter("format", "json").addQueryParameter("warningsaserror", Boolean.toString(developerMode)).build();
        let req = new Request.Builder().url(url).build();
        okHttpClient.newCall(req).enqueue(new (class extends Callback { onFailure(call, e) {
          WikiSearchChatboxTextInput.log.warn("error searching wiki", e);
    }
    onResponse(call, response) {
          let body = response.body().string();
          {
            const response = response;
            try {
              let jar = new JsonParser().parse(body).getAsJsonArray();
              let apredictions = gson.fromJson(jar.get_(1), new TypeToken().getType());
              if ((apredictions.size() > WikiSearchChatboxTextInput.MAX_NUM_PREDICTIONS))
              {
                (apredictions = apredictions.subList(0, WikiSearchChatboxTextInput.MAX_NUM_PREDICTIONS));
              }
              let bpredictions = apredictions;
              clientThread.invokeLater(() => {
                (this.predictions = bpredictions);
                this.update();
      });
            }
            catch (__e)
            {
              WikiSearchChatboxTextInput.log.warn("error parsing wiki response {}", body, e);
            }
            finally
            {
              response.close();
            }
          }
    }
     })());
        (this.runningRequest = null);
  }, WikiSearchChatboxTextInput.PREDICTION_DEBOUNCE_DELAY_MS, TimeUnit.MILLISECONDS));
});
  }

  static __clinitDone = false;
  static __clinit() {
    if (WikiSearchChatboxTextInput.__clinitDone) return;
    WikiSearchChatboxTextInput.__clinitDone = true;
  }

  update() {
    let container = this.chatboxPanelManager.getContainerWidget();
    container.deleteAllChildren();
    let promptWidget = container.createChild((-1), WidgetType.TEXT);
    promptWidget.setText(getPrompt());
    promptWidget.setTextColor(8388608);
    promptWidget.setFontId(getFontID());
    promptWidget.setXPositionMode(WidgetPositionMode.ABSOLUTE_CENTER);
    promptWidget.setOriginalX(0);
    promptWidget.setYPositionMode(WidgetPositionMode.ABSOLUTE_TOP);
    promptWidget.setOriginalY(5);
    promptWidget.setOriginalHeight(WikiSearchChatboxTextInput.LINE_HEIGHT);
    promptWidget.setXTextAlignment(WidgetTextAlignment.CENTER);
    promptWidget.setYTextAlignment(WidgetTextAlignment.CENTER);
    promptWidget.setWidthMode(WidgetSizeMode.MINUS);
    promptWidget.revalidate();
    buildEdit(0, (5 + WikiSearchChatboxTextInput.LINE_HEIGHT), container.getWidth(), WikiSearchChatboxTextInput.LINE_HEIGHT);
    let separator = container.createChild((-1), WidgetType.LINE);
    separator.setXPositionMode(WidgetPositionMode.ABSOLUTE_CENTER);
    separator.setOriginalX(0);
    separator.setYPositionMode(WidgetPositionMode.ABSOLUTE_TOP);
    separator.setOriginalY((4 + (WikiSearchChatboxTextInput.LINE_HEIGHT * 2)));
    separator.setOriginalHeight(0);
    separator.setOriginalWidth(16);
    separator.setWidthMode(WidgetSizeMode.MINUS);
    separator.revalidate();
    for (let i = 0; (i < this.predictions.size()); (i++))
    {
      let pred = this.predictions.get_(i);
      let y = (6 + (WikiSearchChatboxTextInput.LINE_HEIGHT * (2 + i)));
      let bg = container.createChild((-1), WidgetType.RECTANGLE);
      bg.setTextColor(4474077);
      bg.setFilled(true);
      bg.setXPositionMode(WidgetPositionMode.ABSOLUTE_CENTER);
      bg.setOriginalX(1);
      bg.setYPositionMode(WidgetPositionMode.ABSOLUTE_TOP);
      bg.setOriginalY(y);
      bg.setOriginalHeight(WikiSearchChatboxTextInput.LINE_HEIGHT);
      bg.setOriginalWidth(16);
      bg.setWidthMode(WidgetSizeMode.MINUS);
      bg.revalidate();
      bg.setName((JagexColors.MENU_TARGET_TAG + pred));
      bg.setAction(0, "Open");
      bg.setHasListener(true);
      bg.setOnOpListener((ev) => this.search(pred));
      let text = container.createChild((-1), WidgetType.TEXT);
      text.setText(pred);
      text.setFontId(getFontID());
      text.setXPositionMode(WidgetPositionMode.ABSOLUTE_CENTER);
      text.setOriginalX(0);
      text.setYPositionMode(WidgetPositionMode.ABSOLUTE_TOP);
      text.setOriginalY(y);
      text.setOriginalHeight(WikiSearchChatboxTextInput.LINE_HEIGHT);
      text.setXTextAlignment(WidgetTextAlignment.CENTER);
      text.setYTextAlignment(WidgetTextAlignment.CENTER);
      text.setWidthMode(WidgetSizeMode.MINUS);
      text.revalidate();
      if ((i == this.selectedPrediction))
      {
        text.setTextColor(16777215);
      }
      else
      {
        bg.setOpacity(255);
        text.setTextColor(0);
        bg.setOnMouseRepeatListener((ev) => text.setTextColor(16777215));
        bg.setOnMouseLeaveListener((ev) => text.setTextColor(0));
      }
    }
  }

  keyPressed(ev) {
    if ((!this.chatboxPanelManager.shouldTakeInput()))
    {
      return;
    }
    switch (ev.getKeyCode()) {
      case KeyEvent.VK_UP:
      case KeyEvent.VK_DOWN:
      default:
    }
  }

  search(search) {
    LinkBrowser.browse(WikiPlugin.WIKI_BASE.newBuilder().addQueryParameter("search", search).addQueryParameter(WikiPlugin.UTM_SOURCE_KEY, WikiPlugin.UTM_SOURCE_VALUE).build().toString());
    this.chatboxPanelManager.close();
  }

}

