import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../java-runtime.js';
import { DataInputStream } from '../../../../../tools/runtime/java/io/DataInputStream.js';
import { IOException } from '../../../../../tools/runtime/java/io/IOException.js';
import { InputStream } from '../../../../../tools/runtime/java/io/InputStream.js';
import { HashSet } from '../../../../../tools/runtime/java/util/HashSet.js';

export class OverlayIndex {
  static __f_overlays_done = false;
  static get overlays() {
    if (!OverlayIndex.__f_overlays_done) { OverlayIndex.__f_overlays_done = true; OverlayIndex.__f_overlays = new HashSet(); }
    return OverlayIndex.__f_overlays;
  }
  static set overlays(v) { OverlayIndex.__f_overlays = v; OverlayIndex.__f_overlays_done = true; }

  static log = {
    trace() {},
    debug() {},
    info() {},
    warn() {},
    error() {},
  };

  static __clinitDone = false;
  static __clinit() {
    if (OverlayIndex.__clinitDone) return;
    OverlayIndex.__clinitDone = true;
    {
      const indexStream = (OverlayIndex).class.getResourceAsStream("/runelite/index");
      const in_ = new DataInputStream(indexStream);
      try {
        let id;
        while (((id = in_.readInt()) != (-1)))
        {
          OverlayIndex.overlays.add(id);
        }
      }
      catch (ex)
      {
        OverlayIndex.log.warn("unable to load overlay index", ex);
      }
      finally
      {
        indexStream.close();
        in_.close();
      }
    }
  }

  static hasOverlay(indexId, archiveId) {
    OverlayIndex.__clinit();
    return OverlayIndex.overlays.contains(((indexId << 16) | archiveId));
  }

}

