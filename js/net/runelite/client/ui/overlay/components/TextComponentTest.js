import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../../java-runtime.js';
import { TextComponent } from './TextComponent.js';
import { Color } from '../../../../../../../tools/runtime/java/awt/Color.js';
import { FontMetrics } from '../../../../../../../tools/runtime/java/awt/FontMetrics.js';
import { Graphics2D } from '../../../../../../../tools/runtime/java/awt/Graphics2D.js';
import { anyInt } from '../../../../../../../tools/runtime/org/mockito/ArgumentMatchers.js';
import { eq } from '../../../../../../../tools/runtime/org/mockito/ArgumentMatchers.js';
import { inOrder } from '../../../../../../../tools/runtime/org/mockito/Mockito.js';
import { mock } from '../../../../../../../tools/runtime/org/mockito/Mockito.js';
import { times } from '../../../../../../../tools/runtime/org/mockito/Mockito.js';
import { verify } from '../../../../../../../tools/runtime/org/mockito/Mockito.js';
import { when } from '../../../../../../../tools/runtime/org/mockito/Mockito.js';

export class TextComponentTest {
  graphics;

  static __fieldAnns = {
    graphics: { type: "Graphics2D", anns: ["Mock"], ctor: () => Graphics2D },
  };

  static __clinitDone = false;
  static __clinit() {
    if (TextComponentTest.__clinitDone) return;
    TextComponentTest.__clinitDone = true;
  }

  before() {
    when(this.graphics.getFontMetrics()).thenReturn(mock((FontMetrics).class));
  }

  testRender() {
    let textComponent = new TextComponent();
    textComponent.setText("test");
    textComponent.setColor(Color.RED);
    textComponent.render(this.graphics);
    verify(this.graphics, times(2)).drawString(eq("test"), anyInt(), anyInt());
    verify(this.graphics).setColor(Color.RED);
  }

  testRender2() {
    let textComponent = new TextComponent();
    textComponent.setText("<col=0000ff>test");
    textComponent.render(this.graphics);
    verify(this.graphics, times(2)).drawString(eq("test"), anyInt(), anyInt());
    verify(this.graphics).setColor(Color.BLUE);
  }

  testRender3() {
    let textComponent = new TextComponent();
    textComponent.setText("<col=0000ff>test<col=00ff00> test");
    textComponent.render(this.graphics);
    verify(this.graphics, times(2)).drawString(eq("test"), anyInt(), anyInt());
    verify(this.graphics, times(2)).drawString(eq(" test"), anyInt(), anyInt());
    verify(this.graphics).setColor(Color.BLUE);
    verify(this.graphics).setColor(Color.GREEN);
  }

  testRender4() {
    let textComponent = new TextComponent();
    textComponent.setText("test<col=0000ff>test2");
    textComponent.render(this.graphics);
    let g = inOrder(this.graphics);
    g.verify(this.graphics).setColor(Color.BLACK);
    g.verify(this.graphics).drawString(eq("test"), anyInt(), anyInt());
    g.verify(this.graphics).setColor(Color.WHITE);
    g.verify(this.graphics).drawString(eq("test"), anyInt(), anyInt());
    g.verify(this.graphics).setColor(Color.BLACK);
    g.verify(this.graphics).drawString(eq("test2"), anyInt(), anyInt());
    g.verify(this.graphics).setColor(Color.BLUE);
    g.verify(this.graphics).drawString(eq("test2"), anyInt(), anyInt());
  }

}

