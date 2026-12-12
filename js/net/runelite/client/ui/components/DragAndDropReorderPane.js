import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { Component } from '../../../../../../tools/runtime/java/awt/Component.js';
import { Point } from '../../../../../../tools/runtime/java/awt/Point.js';
import { Rectangle } from '../../../../../../tools/runtime/java/awt/Rectangle.js';
import { ArrayList } from '../../../../../../tools/runtime/java/util/ArrayList.js';
import { List } from '../../../../../../tools/runtime/java/util/List.js';
import { IllegalArgumentException } from '../../../../../../tools/runtime/java/lang/IllegalArgumentException.js';
import { Math } from '../../../../../../tools/runtime/java/lang/Math.js';

export class DragAndDropReorderPane extends JLayeredPane {
  dragStartPoint;
  draggingComponent;
  dragYOffset = 0;
  dragIndex = (-1);
  dragListeners = new ArrayList(0);

  static __ctorParams = {
    0: [],
  };

  constructor() {
    super();
    this.setLayout(new DragAndDropReorderLayoutManager());
    let mouseAdapter = new DragAndDropReorderMouseAdapter();
    addMouseListener(mouseAdapter);
    addMouseMotionListener(mouseAdapter);
  }

  static __clinitDone = false;
  static __clinit() {
    if (DragAndDropReorderPane.__clinitDone) return;
    DragAndDropReorderPane.__clinitDone = true;
  }

  setLayout(layoutManager) {
    if (((layoutManager != null) && (!(layoutManager instanceof DragAndDropReorderLayoutManager))))
    {
      throw new IllegalArgumentException("DragAndDropReorderPane only supports DragAndDropReorderLayoutManager");
    }
    super.setLayout(layoutManager);
  }

  addDragListener(dragListener) {
    this.dragListeners.add(dragListener);
  }

  removeDragListener(dragListener) {
    this.dragListeners.remove(dragListener);
  }

  startDragging(point) {
    (this.draggingComponent = this.getDefaultLayerComponentAt(this.dragStartPoint));
    if ((this.draggingComponent == null))
    {
      (this.dragStartPoint = null);
      return;
    }
    (this.dragYOffset = SwingUtilities.convertPoint(this, this.dragStartPoint, this.draggingComponent).y);
    (this.dragIndex = getPosition(this.draggingComponent));
    setLayer(this.draggingComponent, DRAG_LAYER);
    this.moveDraggingComponent(point);
  }

  drag(point) {
    this.moveDraggingComponent(point);
    let component = this.getIntersectingComponent(this.draggingComponent.getBounds());
    if ((component != null))
    {
      (component != this.draggingComponent);
      let targetMidY = (component.getY() + (Math.trunc(component.getHeight() / 2)));
      let index = getPosition(component);
      let dragUp = (index < this.dragIndex);
      let newIndex;
      if ((dragUp && (this.draggingComponent.getY() < targetMidY)))
      {
        (newIndex = index);
      }
      else
      if (((!dragUp) && ((this.draggingComponent.getY() + this.draggingComponent.getHeight()) > targetMidY)))
      {
        (newIndex = (index + 1));
      }
      else
      {
        return;
      }
      (newIndex != this.dragIndex);
      (this.dragIndex = newIndex);
      revalidate();
    }
  }

  finishDragging() {
    if ((this.draggingComponent != null))
    {
      let draggedComponent = this.draggingComponent;
      setLayer(this.draggingComponent, DEFAULT_LAYER, this.dragIndex);
      (this.draggingComponent = null);
      (this.dragYOffset = 0);
      (this.dragIndex = (-1));
      revalidate();
      this.dragListeners.forEach((dl) => dl.onDrag(draggedComponent));
    }
    (this.dragStartPoint = null);
  }

  moveDraggingComponent(point) {
    let y = (point.y - this.dragYOffset);
    (y = Math.max(y, 0));
    (y = Math.min(y, (getHeight() - this.draggingComponent.getHeight())));
    this.draggingComponent.setLocation(new Point(0, y));
  }

  getDefaultLayerComponentAt(point) {
    for (const component of getComponentsInLayer(DEFAULT_LAYER))
    {
      if (component.contains((point.x - component.getX()), (point.y - component.getY())))
      {
        return component;
      }
    }
    return null;
  }

  getIntersectingComponent(bounds) {
    for (const component of getComponentsInLayer(DEFAULT_LAYER))
    {
      if (bounds.intersects(component.getBounds()))
      {
        return component;
      }
    }
    return null;
  }

}


export class DragListener {
  static __clinitDone = false;
  static __clinit() {
    if (DragListener.__clinitDone) return;
    DragListener.__clinitDone = true;
  }

  onDrag(component) {
  }

}


export class DragAndDropReorderLayoutManager extends BoxLayout {
  static __ctorParams = {
    0: [],
  };

  constructor() {
    super(DragAndDropReorderPane.this_, BoxLayout.Y_AXIS);
  }

  static __clinitDone = false;
  static __clinit() {
    if (DragAndDropReorderLayoutManager.__clinitDone) return;
    DragAndDropReorderLayoutManager.__clinitDone = true;
  }

  layoutContainer(target) {
    if ((draggingComponent != null))
    {
      let location = draggingComponent.getLocation();
      setLayer(draggingComponent, DEFAULT_LAYER, dragIndex);
      revalidate();
      super.layoutContainer(target);
      setLayer(draggingComponent, DRAG_LAYER);
      draggingComponent.setLocation(location);
    }
    else
    {
      super.layoutContainer(target);
    }
  }

}


export class DragAndDropReorderMouseAdapter extends MouseAdapter {
  constructor() {
    super();
  }

  static __clinitDone = false;
  static __clinit() {
    if (DragAndDropReorderMouseAdapter.__clinitDone) return;
    DragAndDropReorderMouseAdapter.__clinitDone = true;
  }

  mousePressed(e) {
    if ((SwingUtilities.isLeftMouseButton(e) && (getComponentCount() > 1)))
    {
      (dragStartPoint = e.getPoint());
    }
  }

  mouseDragged(e) {
    if ((SwingUtilities.isLeftMouseButton(e) && (dragStartPoint != null)))
    {
      let point = e.getPoint();
      if ((draggingComponent != null))
      {
        drag(point);
      }
      else
      if ((point.distance(dragStartPoint) > DragSource.getDragThreshold()))
      {
        startDragging(point);
      }
    }
  }

  mouseReleased(e) {
    if (SwingUtilities.isLeftMouseButton(e))
    {
      finishDragging();
    }
  }

}

