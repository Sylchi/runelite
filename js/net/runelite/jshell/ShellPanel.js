import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../java-runtime.js';
import { JShellAutocompleteProvider } from './JShellAutocompleteProvider.js';
import { RLShellExecutionControl } from './RLShellExecutionControl.js';
import { RemappingThrowable } from './RemappingThrowable.js';
import { TeeLogger } from './TeeLogger.js';
import { Strings } from '../../../../tools/runtime/com/google/common/base/Strings.js';
import { ImmutableSet } from '../../../../tools/runtime/com/google/common/collect/ImmutableSet.js';
import { Dimension } from '../../../../tools/runtime/java/awt/Dimension.js';
import { KeyEvent } from '../../../../tools/runtime/java/awt/event/KeyEvent.js';
import { IOException } from '../../../../tools/runtime/java/io/IOException.js';
import { StandardCharsets } from '../../../../tools/runtime/java/nio/charset/StandardCharsets.js';
import { ArrayList } from '../../../../tools/runtime/java/util/ArrayList.js';
import { HashMap } from '../../../../tools/runtime/java/util/HashMap.js';
import { List } from '../../../../tools/runtime/java/util/List.js';
import { Locale } from '../../../../tools/runtime/java/util/Locale.js';
import { Collectors } from '../../../../tools/runtime/java/util/stream/Collectors.js';
import { Stream } from '../../../../tools/runtime/java/util/stream/Stream.js';
import { JPanel } from '../../../../tools/runtime/javax/swing/JPanel.js';
import { Logger } from '../../../../tools/runtime/org/slf4j/Logger.js';
import { LoggerFactory } from '../../../../tools/runtime/org/slf4j/LoggerFactory.js';
import { Class } from '../../../../tools/runtime/java/lang/Class.js';
import { Exception } from '../../../../tools/runtime/java/lang/Exception.js';
import { Runnable } from '../../../../tools/runtime/java/lang/Runnable.js';
import { RuntimeException } from '../../../../tools/runtime/java/lang/RuntimeException.js';
import { String } from '../../../../tools/runtime/java/lang/String.js';

export class ShellPanel extends JPanel {
  executor;
  textArea;
  console = new JTextArea();
  shellLogger;
  cleanup = new ArrayList();
  exec;
  shell;
  prelude;
  injector;
  autoCompletion;
  static __f_INSTANCE;
  static get INSTANCE() {
    ShellPanel.__clinit();
    return ShellPanel.__f_INSTANCE;
  }
  static set INSTANCE(v) { ShellPanel.__clinit(); ShellPanel.__f_INSTANCE = v; }

  static log = {
    trace() {},
    debug() {},
    info() {},
    warn() {},
    error() {},
  };

  static __fieldAnns = {
    shellLogger: { type: "Logger", anns: ["Getter"], ctor: () => Logger },
  };

  static __ctorParams = {
    1: [{ type: "ScheduledExecutorService" }],
  };

  constructor(executor) {
    super(...arguments);
    (this.executor = executor);
    let codeFont = Stream.of_("Source code pro", "DejaVu Sans Code", "Consolas", Font.MONOSPACED).map((name) => new Font(name, Font.PLAIN, 12)).filter((f) => (!__eq("Dialog.plain", f.getFontName()))).findFirst().get_();
    setLayout(new BorderLayout());
    let topPanel = new JPanel();
    topPanel.setLayout(new FlowLayout(FlowLayout.RIGHT));
    let run = new JButton("⯈");
    run.setToolTipText("Run");
    run.addActionListener((ev) => run());
    topPanel.add(run);
    let clear = new JButton("🗑");
    clear.setToolTipText("Clear console");
    clear.addActionListener((ev) => this.console.setText(""));
    topPanel.add(clear);
    add(topPanel, BorderLayout.NORTH);
    (this.textArea = new RSyntaxTextArea());
    try {
      let map = new HashMap();
      map.put(RenderingHints.KEY_TEXT_ANTIALIASING, RenderingHints.VALUE_TEXT_ANTIALIAS_ON);
      let f = (RSyntaxTextArea).class.getDeclaredField("aaHints");
      f.setAccessible(true);
      f.set_(this.textArea, map);
    }
    catch (e)
    {
      throw new RuntimeException(e);
    }
    this.textArea.setFont(codeFont);
    this.textArea.setSyntaxEditingStyle(SyntaxConstants.SYNTAX_STYLE_JAVA);
    this.textArea.setAutoIndentEnabled(true);
    this.textArea.setPaintTabLines(true);
    this.textArea.setShowMatchedBracketPopup(true);
    this.textArea.setCloseCurlyBraces(false);
    this.textArea.setTabSize(2);
    this.textArea.setMarkOccurrences(true);
    this.textArea.setMarkOccurrencesDelay(200);
    this.textArea.addKeyListener(new (class extends KeyAdapter { keyPressed(e) {
      if (((e.getKeyCode() == KeyEvent.VK_R) && ((e.getModifiersEx() & KeyEvent.CTRL_DOWN_MASK) != 0)))
      {
        run();
        e.consume();
      }
      if ((e.getKeyCode() == KeyEvent.VK_F10))
      {
        run();
        e.consume();
      }
}
 })());
    let textScrollArea = new RTextScrollPane(this.textArea);
    try {
      Theme.load((ShellPanel).class.getResourceAsStream("darcula.xml"), codeFont).apply(this.textArea);
      {
        const is = (ShellPanel).class.getResourceAsStream("default.jsh");
        try {
          this.textArea.setText(new String(is.readAllBytes(), StandardCharsets.UTF_8));
        }
        finally
        {
          is.close();
        }
      }
    }
    catch (e)
    {
      throw new RuntimeException(e);
    }
    this.console.setFont(codeFont);
    this.console.setEditable(false);
    this.console.setOpaque(false);
    let split = new JSplitPane(JSplitPane.VERTICAL_SPLIT, textScrollArea, new JScrollPane(this.console));
    split.setResizeWeight(0.8);
    split.setPreferredSize(new Dimension(800, 800));
    add(split, BorderLayout.CENTER);
    (this.shellLogger = new TeeLogger(LoggerFactory.getLogger("Shell"), __mref(this, "logToConsole")));
    (ShellPanel.INSTANCE = this);
    JShell.builder();
  }

  static __clinitDone = false;
  static __clinit() {
    if (ShellPanel.__clinitDone) return;
    ShellPanel.__clinitDone = true;
  }

  switchContext(injector) {
    this.freeContext();
    (this.injector = injector);
    (this.exec = new (class extends RLShellExecutionControl { invoke(doitMethod) {
      let result = new AtomicReference();
      let sema = new Semaphore(0);
      this.invokeOnClientThread(() => {
        try {
          result.set_(super.invoke(doitMethod));
        }
        catch (e)
        {
          result.set_(e);
        }
        finally
        {
          sema.release();
        }
  });
      sema.acquire();
      if ((result.get_() instanceof String))
      {
        return result.get_();
      }
      throw result.get_();
}
 })());
    (this.shell = JShell.builder().executionEngine(this.exec, null).build());
    let preludeStr;
    {
      const is = (ShellPanel).class.getResourceAsStream("prelude.jsh");
      try {
        (preludeStr = new String(is.readAllBytes(), StandardCharsets.UTF_8));
      }
      catch (e)
      {
        throw new RuntimeException(e);
      }
      finally
      {
        is.close();
      }
    }
    (this.prelude = ImmutableSet.copyOf(this.eval(preludeStr, false)));
    let cp = new JShellAutocompleteProvider(this.shell);
    (this.autoCompletion = new AutoCompletion(cp));
    this.autoCompletion.setAutoActivationDelay(200);
    this.autoCompletion.setAutoActivationEnabled(true);
    this.autoCompletion.setAutoCompleteSingleChoices(false);
    this.autoCompletion.install(this.textArea);
  }

  logToConsole(message) {
    SwingUtilities.invokeLater(() => {
      try {
        let doc = this.console.getDocument();
        if ((doc.getLength() > 100000))
        {
          let seg = new Segment();
          let i = (doc.getLength() - 75000);
          for (; (i < doc.getLength()); (i++))
          {
            doc.getText(i, 1, seg);
            if ((seg.array[0] == 10))
            {
              break;
            }
          }
          doc.remove(0, i);
        }
        doc.insertString(doc.getLength(), (message + "\n"), null);
        this.console.setCaretPosition(doc.getLength());
      }
      catch (e)
      {
        throw new RuntimeException(e);
      }
});
  }

  eval(src, isUserCode) {
    let out = new ArrayList();
    let offsets = new HashMap();
    let output = null;
    evaluation:
    for (let offset = 0; (offset < src.length); )
    {
      for (; (src.charCodeAt(offset) == 10); (offset++))
      ;
      let ci = this.shell.sourceCodeAnalysis().analyzeCompletion(src.substring(offset));
      let thisOffset = offset;
      (offset = (src.length - ci.remaining().length));
      if ((ci.completeness() == SourceCodeAnalysis.Completeness.EMPTY))
      {
        break;
      }
      let evs = this.shell.eval(ci.source());
      for (const ev of evs)
      {
        let snip = ev.snippet();
        offsets.put(("#" + snip.id()), thisOffset);
        if ((ev.status() != Snippet.Status.VALID))
        {
          let handled = false;
          let diags = this.shell.diagnostics(snip).collect(Collectors.toList());
          for (const diag of diags)
          {
            (handled = true);
            let msg = this.toStringDiagnostic(src, thisOffset, diag);
            if (isUserCode)
            {
              this.logToConsole(msg);
            }
            else
            {
              throw new RuntimeException(("prelude error: " + msg));
            }
          }
          if ((snip instanceof DeclarationSnippet))
          {
            let unresolved = this.shell.unresolvedDependencies(snip).collect(Collectors.toList());
            for (const ident of unresolved)
            {
              (handled = true);
              this.logToConsole(("Unresolved symbol: " + ident));
            }
          }
          if ((!handled))
          {
            this.logToConsole(("bad snippet" + ev.status()));
          }
          if ((ev.status() != Snippet.Status.RECOVERABLE_DEFINED))
          {
            break;
            evaluation;
          }
        }
        if ((ev.exception() != null))
        {
          if (isUserCode)
          {
            this.shellLogger.error("", new RemappingThrowable(src, offsets, ev.exception()));
          }
          else
          {
            throw new RuntimeException("prelude error", ev.exception());
          }
        }
        (output = ev.value_());
        out.add(snip);
      }
    }
    if ((isUserCode && (!Strings.isNullOrEmpty(output))))
    {
      this.logToConsole(("[OUTPUT] " + output));
    }
    return out;
  }

  toStringDiagnostic(source, offset, diag) {
    let line = 1;
    let column = 1;
    (offset += ((diag.getPosition()) | 0));
    for (let i = 0; ((i < offset) && (i < source.length)); (i++))
    {
      if ((source.charCodeAt(i) == 10))
      {
        (line++);
        (column = 1);
      }
      else
      {
        (column++);
      }
    }
    return ((((line + ":") + column) + ": ") + diag.getMessage(Locale.getDefault()));
  }

  run() {
    let text = this.textArea.getText();
    this.executor.submit(() => {
      this.shell.snippets().filter((v) => (!this.prelude.contains(v))).forEach(__mref(this.shell, "drop"));
      this.cleanup();
      this.eval(text, true);
});
  }

  freeContext() {
    this.cleanup();
    (this.exec = null);
    (this.shell = null);
    (this.prelude = null);
    (this.injector = null);
    if ((this.autoCompletion != null))
    {
      this.autoCompletion.uninstall();
    }
    (this.autoCompletion = null);
    this.console.setText("");
  }

  cleanup(...__args) {
    if (__args.length === 0) {
      return this.cleanup$0(...__args);
    }
    if (__args.length === 1) {
      if (__args[0] instanceof Runnable) return this.cleanup$1(...__args);
    }
  }

  cleanup$0() {
    let todo = new ArrayList(this.cleanup);
    this.cleanup.clear();
    this.invokeOnClientThread(() => {
      for (const c of todo)
      {
        try {
          c.run();
        }
        catch (e)
        {
          this.shellLogger.error("Cleanup threw:", e);
        }
      }
});
  }

  cleanup$1(r) {
    this.cleanup.add(r);
  }

  invokeOnClientThread(r) {
  }

  inject(clazz) {
    return this.injector.getInstance(clazz);
  }

}

