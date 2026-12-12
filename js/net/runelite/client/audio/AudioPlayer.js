import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../java-runtime.js';
import { BufferedInputStream } from '../../../../../tools/runtime/java/io/BufferedInputStream.js';
import { File } from '../../../../../tools/runtime/java/io/File.js';
import { FileInputStream } from '../../../../../tools/runtime/java/io/FileInputStream.js';
import { IOException } from '../../../../../tools/runtime/java/io/IOException.js';
import { InputStream } from '../../../../../tools/runtime/java/io/InputStream.js';
import { Filepath } from '../util/Filepath.js';
import { Class } from '../../../../../tools/runtime/java/lang/Class.js';
import { Exception } from '../../../../../tools/runtime/java/lang/Exception.js';
import { String } from '../../../../../tools/runtime/java/lang/String.js';

export class AudioPlayer {
  prevLine;

  static log = {
    trace() {},
    debug() {},
    info() {},
    warn() {},
    error() {},
  };

  static __clinitDone = false;
  static __clinit() {
    if (AudioPlayer.__clinitDone) return;
    AudioPlayer.__clinitDone = true;
  }

  play(...__args) {
    if (__args.length === 2) {
      if (__args[0] instanceof File && typeof __args[1] === 'number') return this.play$2(...__args);
      if (__args[0] instanceof Filepath && typeof __args[1] === 'number') return this.play$2(...__args);
      if (__args[0] instanceof InputStream && typeof __args[1] === 'number') return this.play$2(...__args);
    }
    if (__args.length === 3) {
      if (__args[0] instanceof Class && typeof __args[1] === 'string' && typeof __args[2] === 'number') return this.play$3(...__args);
    }
  }

  play$2(file, gain) {
    {
      const stream = new BufferedInputStream(new FileInputStream(file));
      try {
        this.play(stream, gain);
      }
      finally
      {
        stream.close();
      }
    }
  }

  play$2(file, gain) {
    {
      const stream = new BufferedInputStream(file.openInputStream());
      try {
        this.play(stream, gain);
      }
      finally
      {
        stream.close();
      }
    }
  }

  play$3(c, path, gain) {
    {
      const stream = new BufferedInputStream(c.getResourceAsStream(path));
      try {
        this.play(stream, gain);
      }
      finally
      {
        stream.close();
      }
    }
  }

  play$2(stream, gain) {
    {
      const audio = AudioSystem.getAudioInputStream(stream);
      try {
        let line = this.getSelfClosingLine(audio);
        if ((gain != 0))
        {
          this.trySetGain(line, gain);
        }
        line.start();
      }
      finally
      {
        audio.close();
      }
    }
  }

  getSelfClosingLine(stream) {
    let clip = AudioSystem.getClip();
    try {
      clip.open(stream);
    }
    catch (e)
    {
      clip.close();
      throw e;
    }
    clip.addLineListener((event) => {
      if ((event.getType() != LineEvent.Type.STOP))
      {
        return;
      }
      {
        if ((this.prevLine != null))
        {
          this.prevLine.close();
        }
        (this.prevLine = clip);
      }
});
    return clip;
  }

  trySetGain(line, gain) {
    try {
      let control = line.getControl(FloatControl.Type.MASTER_GAIN);
      control.setValue(gain);
    }
    catch (e)
    {
      AudioPlayer.log.warn("Failed to set gain: {}", e.getMessage());
    }
  }

}

