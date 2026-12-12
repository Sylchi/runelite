import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../java-runtime.js';
import { OSType } from './OSType.js';
import { Strings } from '../../../../../tools/runtime/com/google/common/base/Strings.js';
import { File } from '../../../../../tools/runtime/java/io/File.js';
import { IOException } from '../../../../../tools/runtime/java/io/IOException.js';
import { IllegalArgumentException } from '../../../../../tools/runtime/java/lang/IllegalArgumentException.js';
import { InterruptedException } from '../../../../../tools/runtime/java/lang/InterruptedException.js';
import { String } from '../../../../../tools/runtime/java/lang/String.js';
import { Thread } from '../../../../../tools/runtime/java/lang/Thread.js';

export class LinkBrowser {
  static __f_shouldAttemptXdg_done = false;
  static get shouldAttemptXdg() {
    if (!LinkBrowser.__f_shouldAttemptXdg_done) { LinkBrowser.__f_shouldAttemptXdg_done = true; LinkBrowser.__f_shouldAttemptXdg = (OSType.getOSType() == OSType.Linux); }
    return LinkBrowser.__f_shouldAttemptXdg;
  }
  static set shouldAttemptXdg(v) { LinkBrowser.__f_shouldAttemptXdg = v; LinkBrowser.__f_shouldAttemptXdg_done = true; }

  static log = {
    trace() {},
    debug() {},
    info() {},
    warn() {},
    error() {},
  };

  static __clinitDone = false;
  static __clinit() {
    if (LinkBrowser.__clinitDone) return;
    LinkBrowser.__clinitDone = true;
  }

  static browse(urlString) {
    LinkBrowser.__clinit();
    let uri = URI.create(urlString);
    if ((!(__eqIgnoreCase("https", uri.getScheme()) || __eqIgnoreCase("http", uri.getScheme()))))
    {
      throw new IllegalArgumentException(("Unsupported scheme " + uri.getScheme()));
    }
    new Thread(() => {
      if ((LinkBrowser.shouldAttemptXdg && LinkBrowser.attemptXdgOpen(uri.toString())))
      {
        LinkBrowser.log.debug("Opened url through xdg-open to {}", uri);
        return;
      }
      if (LinkBrowser.attemptDesktopBrowse(uri))
      {
        LinkBrowser.log.debug("Opened url through Desktop#browse to {}", uri);
        return;
      }
      LinkBrowser.log.warn("LinkBrowser.browse() could not open {}", uri);
      LinkBrowser.showMessageBox("Unable to open link. Press 'OK' and the link will be copied to your clipboard.", uri.toString());
}).start();
  }

  static open(directory) {
    LinkBrowser.__clinit();
    new Thread(() => {
      if (Strings.isNullOrEmpty(directory))
      {
        LinkBrowser.log.warn("LinkBrowser.open() called with invalid input");
        return;
      }
      if ((LinkBrowser.shouldAttemptXdg && LinkBrowser.attemptXdgOpen(directory)))
      {
        LinkBrowser.log.debug("Opened directory through xdg-open to {}", directory);
        return;
      }
      if (LinkBrowser.attemptDesktopOpen(directory))
      {
        LinkBrowser.log.debug("Opened directory through Desktop#open to {}", directory);
        return;
      }
      LinkBrowser.log.warn("LinkBrowser.open() could not open {}", directory);
      LinkBrowser.showMessageBox("Unable to open folder. Press 'OK' and the folder directory will be copied to your clipboard.", directory);
}).start();
  }

  static attemptXdgOpen(resource) {
    LinkBrowser.__clinit();
    try {
      let exec = Runtime.getRuntime().exec(["xdg-open", resource]);
      exec.waitFor();
      let ret = exec.exitValue();
      if ((ret == 0))
      {
        return true;
      }
      LinkBrowser.log.warn("xdg-open {} returned with error code {}", resource, ret);
      return false;
    }
    catch (ex) {
      if (ex instanceof IOException)
      {
        (LinkBrowser.shouldAttemptXdg = false);
        return false;
      }
      else if (ex instanceof InterruptedException)
      {
        LinkBrowser.log.warn("Interrupted while waiting for xdg-open {} to execute", resource);
        return false;
      }
      else throw ex;
    }
  }

  static attemptDesktopBrowse(url) {
    LinkBrowser.__clinit();
    if ((!Desktop.isDesktopSupported()))
    {
      return false;
    }
    let desktop = Desktop.getDesktop();
    if ((!desktop.isSupported(Desktop.Action.BROWSE)))
    {
      return false;
    }
    try {
      desktop.browse(url);
      return true;
    }
    catch (ex)
    {
      LinkBrowser.log.warn("Failed to open Desktop#browse {}", url, ex);
      return false;
    }
  }

  static attemptDesktopOpen(directory) {
    LinkBrowser.__clinit();
    if ((!Desktop.isDesktopSupported()))
    {
      return false;
    }
    let desktop = Desktop.getDesktop();
    if ((!desktop.isSupported(Desktop.Action.OPEN)))
    {
      return false;
    }
    try {
      desktop.open(new File(directory));
      return true;
    }
    catch (ex)
    {
      LinkBrowser.log.warn("Failed to open Desktop#open {}", directory, ex);
      return false;
    }
  }

  static showMessageBox(message, data) {
    LinkBrowser.__clinit();
    SwingUtilities.invokeLater(() => {
      let result = JOptionPane.showConfirmDialog(null, message, "Message", JOptionPane.OK_CANCEL_OPTION);
      if ((result == JOptionPane.OK_OPTION))
      {
        let stringSelection = new StringSelection(data);
        Toolkit.getDefaultToolkit().getSystemClipboard().setContents(stringSelection, null);
      }
});
  }

}

