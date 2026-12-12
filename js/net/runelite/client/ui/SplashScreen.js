import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../java-runtime.js';
import { ClientUI } from './ClientUI.js';
import { ColorScheme } from './ColorScheme.js';
import { Color } from '../../../../../tools/runtime/java/awt/Color.js';
import { BufferedImage } from '../../../../../tools/runtime/java/awt/image/BufferedImage.js';
import { Arrays } from '../../../../../tools/runtime/java/util/Arrays.js';
import { JFrame } from '../../../../../tools/runtime/javax/swing/JFrame.js';
import { JLabel } from '../../../../../tools/runtime/javax/swing/JLabel.js';
import { RuneLiteLAF } from './laf/RuneLiteLAF.js';
import { ImageUtil } from '../util/ImageUtil.js';
import { Exception } from '../../../../../tools/runtime/java/lang/Exception.js';
import { RuntimeException } from '../../../../../tools/runtime/java/lang/RuntimeException.js';
import { String } from '../../../../../tools/runtime/java/lang/String.js';

export class SplashScreen extends JFrame {
  static __f_WIDTH_done = false;
  static get WIDTH() {
    if (!SplashScreen.__f_WIDTH_done) { SplashScreen.__f_WIDTH_done = true; SplashScreen.__f_WIDTH = 200; }
    return SplashScreen.__f_WIDTH;
  }
  static set WIDTH(v) { SplashScreen.__f_WIDTH = v; SplashScreen.__f_WIDTH_done = true; }
  static __f_PAD_done = false;
  static get PAD() {
    if (!SplashScreen.__f_PAD_done) { SplashScreen.__f_PAD_done = true; SplashScreen.__f_PAD = 10; }
    return SplashScreen.__f_PAD;
  }
  static set PAD(v) { SplashScreen.__f_PAD = v; SplashScreen.__f_PAD_done = true; }
  static __f_INSTANCE;
  static get INSTANCE() {
    SplashScreen.__clinit();
    return SplashScreen.__f_INSTANCE;
  }
  static set INSTANCE(v) { SplashScreen.__clinit(); SplashScreen.__f_INSTANCE = v; }
  action = new JLabel("Loading");
  progress = new JProgressBar();
  subAction = new JLabel();
  timer;
  overallProgress = 0;
  actionText = "Loading";
  subActionText = "";
  progressText = null;

  static log = {
    trace() {},
    debug() {},
    info() {},
    warn() {},
    error() {},
  };

  static __ctorParams = {
    0: [],
  };

  constructor() {
    super(...arguments);
    setTitle("RuneLite Launcher");
    setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE);
    setUndecorated(true);
    setIconImages(Arrays.asList(ClientUI.ICON_128, ClientUI.ICON_16));
    setLayout(null);
    let pane = getContentPane();
    pane.setBackground(ColorScheme.DARKER_GRAY_COLOR);
    let font = new Font(Font.DIALOG, Font.PLAIN, 12);
    let logo = ImageUtil.loadImageResource((SplashScreen).class, "runelite_splash.png");
    let logoLabel = new JLabel(new ImageIcon(logo));
    pane.add(logoLabel);
    logoLabel.setBounds(0, 0, SplashScreen.WIDTH, SplashScreen.WIDTH);
    let y = SplashScreen.WIDTH;
    pane.add(this.action);
    this.action.setForeground(Color.WHITE);
    this.action.setBounds(0, y, SplashScreen.WIDTH, 16);
    this.action.setHorizontalAlignment(SwingConstants.CENTER);
    this.action.setFont(font);
    (y += (this.action.getHeight() + SplashScreen.PAD));
    pane.add(this.progress);
    this.progress.setForeground(ColorScheme.BRAND_ORANGE);
    this.progress.setBackground(ColorScheme.BRAND_ORANGE.darker().darker());
    this.progress.setBorder(new EmptyBorder(0, 0, 0, 0));
    this.progress.setBounds(0, y, SplashScreen.WIDTH, 14);
    this.progress.setFont(font);
    this.progress.setUI(new (class extends BasicProgressBarUI { getSelectionBackground() {
      return Color.BLACK;
}
getSelectionForeground() {
      return Color.BLACK;
}
 })());
    (y += (12 + SplashScreen.PAD));
    pane.add(this.subAction);
    this.subAction.setForeground(Color.LIGHT_GRAY);
    this.subAction.setBounds(0, y, SplashScreen.WIDTH, 16);
    this.subAction.setHorizontalAlignment(SwingConstants.CENTER);
    this.subAction.setFont(font);
    (y += (this.subAction.getHeight() + SplashScreen.PAD));
    setSize(SplashScreen.WIDTH, y);
    setLocationRelativeTo(null);
    (this.timer = new Timer(100, this));
    this.timer.setRepeats(true);
    this.timer.start();
    setVisible(true);
  }

  static __clinitDone = false;
  static __clinit() {
    if (SplashScreen.__clinitDone) return;
    SplashScreen.__clinitDone = true;
  }

  actionPerformed(e) {
    this.action.setText(this.actionText);
    this.subAction.setText(this.subActionText);
    this.progress.setMaximum(1000);
    this.progress.setValue((((this.overallProgress * 1000)) | 0));
    let progressText = this.progressText;
    if ((progressText == null))
    {
      this.progress.setStringPainted(false);
    }
    else
    {
      this.progress.setStringPainted(true);
      this.progress.setString(progressText);
    }
  }

  static isOpen() {
    SplashScreen.__clinit();
    return (SplashScreen.INSTANCE != null);
  }

  static init() {
    SplashScreen.__clinit();
    try {
      SwingUtilities.invokeAndWait(() => {
        if ((SplashScreen.INSTANCE != null))
        {
          return;
        }
        try {
          let hasLAF = (UIManager.getLookAndFeel() instanceof RuneLiteLAF);
          if ((!hasLAF))
          {
            UIManager.setLookAndFeel(UIManager.getCrossPlatformLookAndFeelClassName());
          }
          (SplashScreen.INSTANCE = new SplashScreen());
        }
        catch (e)
        {
          SplashScreen.log.warn("Unable to start splash screen", e);
        }
});
    }
    catch (__e)
    {
      throw new RuntimeException(bs);
    }
  }

  static stop() {
    SplashScreen.__clinit();
    SwingUtilities.invokeLater(() => {
      if ((SplashScreen.INSTANCE == null))
      {
        return;
      }
      SplashScreen.INSTANCE.timer.stop();
      SplashScreen.INSTANCE.setDefaultCloseOperation(JFrame.DO_NOTHING_ON_CLOSE);
      SplashScreen.INSTANCE.dispose();
      (SplashScreen.INSTANCE = null);
});
  }

  static stage(...__args) {
    if (__args.length === 3) {
      if (typeof __args[0] === 'number' && typeof __args[1] === 'string' && typeof __args[2] === 'string') return SplashScreen.stage$3(...__args);
    }
    if (__args.length === 7) {
      if (typeof __args[0] === 'number' && typeof __args[1] === 'number' && typeof __args[2] === 'string' && typeof __args[3] === 'string' && typeof __args[4] === 'number' && typeof __args[5] === 'number' && typeof __args[6] === 'boolean') return SplashScreen.stage$7(...__args);
    }
    if (__args.length === 4) {
      if (typeof __args[0] === 'number' && typeof __args[1] === 'string' && typeof __args[2] === 'string' && typeof __args[3] === 'string') return SplashScreen.stage$4(...__args);
    }
  }

  static stage$3(overallProgress, actionText, subActionText) {
    SplashScreen.__clinit();
    SplashScreen.stage(overallProgress, actionText, subActionText, null);
  }

  static stage$7(startProgress, endProgress, actionText, subActionText, done, total, mib) {
    SplashScreen.__clinit();
    let progress;
    if (mib)
    {
      let MiB = (1024 * 1024);
      let CEIL = (1 / 10);
      (progress = String.format("%.1f / %.1f MiB", (Math.trunc(done / MiB)), ((Math.trunc(total / MiB)) + CEIL)));
    }
    else
    {
      (progress = ((done + " / ") + total));
    }
    SplashScreen.stage((startProgress + (Math.trunc(((endProgress - startProgress) * done) / total))), actionText, subActionText, progress);
  }

  static stage$4(overallProgress, actionText, subActionText, progressText) {
    SplashScreen.__clinit();
    if ((SplashScreen.INSTANCE != null))
    {
      (SplashScreen.INSTANCE.overallProgress = overallProgress);
      if ((actionText != null))
      {
        (SplashScreen.INSTANCE.actionText = actionText);
      }
      (SplashScreen.INSTANCE.subActionText = subActionText);
      (SplashScreen.INSTANCE.progressText = progressText);
    }
  }

}

