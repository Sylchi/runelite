import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { OverlayLayer } from './OverlayLayer.js';
import { OverlayOrigin } from './OverlayOrigin.js';
import { OverlayOriginX } from './OverlayOriginX.js';
import { OverlayOriginY } from './OverlayOriginY.js';
import { OverlayPosition } from './OverlayPosition.js';
import { OverlayUtil } from './OverlayUtil.js';
import { MoreObjects } from '../../../../../../tools/runtime/com/google/common/base/MoreObjects.js';
import { Ints } from '../../../../../../tools/runtime/com/google/common/primitives/Ints.js';
import { Color } from '../../../../../../tools/runtime/java/awt/Color.js';
import { Dimension } from '../../../../../../tools/runtime/java/awt/Dimension.js';
import { Graphics2D } from '../../../../../../tools/runtime/java/awt/Graphics2D.js';
import { Point } from '../../../../../../tools/runtime/java/awt/Point.js';
import { Rectangle } from '../../../../../../tools/runtime/java/awt/Rectangle.js';
import { Collection } from '../../../../../../tools/runtime/java/util/Collection.js';
import { Collections } from '../../../../../../tools/runtime/java/util/Collections.js';
import { List } from '../../../../../../tools/runtime/java/util/List.js';
import { ChatMessageType } from '../../../api/ChatMessageType.js';
import { Client } from '../../../api/Client.js';
import { GameState } from '../../../api/GameState.js';
import { KeyCode } from '../../../api/KeyCode.js';
import { BeforeRender } from '../../../api/events/BeforeRender.js';
import { CommandExecuted } from '../../../api/events/CommandExecuted.js';
import { FocusChanged } from '../../../api/events/FocusChanged.js';
import { MenuOpened } from '../../../api/events/MenuOpened.js';
import { PostMenuSort } from '../../../api/events/PostMenuSort.js';
import { Widget } from '../../../api/widgets/Widget.js';
import { ChatMessageManager } from '../../chat/ChatMessageManager.js';
import { QueuedMessage } from '../../chat/QueuedMessage.js';
import { RuneLiteConfig } from '../../config/RuneLiteConfig.js';
import { EventBus } from '../../eventbus/EventBus.js';
import { OverlayMenuClicked } from '../../events/OverlayMenuClicked.js';
import { KeyManager } from '../../input/KeyManager.js';
import { MouseAdapter } from '../../input/MouseAdapter.js';
import { MouseManager } from '../../input/MouseManager.js';
import { ClientUI } from '../ClientUI.js';
import { JagexColors } from '../JagexColors.js';
import { ColorUtil } from '../../util/ColorUtil.js';
import { HotkeyListener } from '../../util/HotkeyListener.js';
import { MarkerFactory } from '../../../../../../tools/runtime/org/slf4j/MarkerFactory.js';
import { Exception } from '../../../../../../tools/runtime/java/lang/Exception.js';
import { Math } from '../../../../../../tools/runtime/java/lang/Math.js';
import { Overlay } from './Overlay.js';
import { OverlayManager } from './OverlayManager.js';
import { OverlayMenuEntry } from './OverlayMenuEntry.js';
import { SnapCorner } from './SnapCorner.js';
import { SnapCorners } from './SnapCorners.js';

export class OverlayRenderer extends MouseAdapter {
  static __f_DEDUPLICATE_done = false;
  static get DEDUPLICATE() {
    if (!OverlayRenderer.__f_DEDUPLICATE_done) { OverlayRenderer.__f_DEDUPLICATE_done = true; OverlayRenderer.__f_DEDUPLICATE = MarkerFactory.getMarker("DEDUPLICATE"); }
    return OverlayRenderer.__f_DEDUPLICATE;
  }
  static set DEDUPLICATE(v) { OverlayRenderer.__f_DEDUPLICATE = v; OverlayRenderer.__f_DEDUPLICATE_done = true; }
  static __f_PADDING_done = false;
  static get PADDING() {
    if (!OverlayRenderer.__f_PADDING_done) { OverlayRenderer.__f_PADDING_done = true; OverlayRenderer.__f_PADDING = 2; }
    return OverlayRenderer.__f_PADDING;
  }
  static set PADDING(v) { OverlayRenderer.__f_PADDING = v; OverlayRenderer.__f_PADDING_done = true; }
  static __f_OVERLAY_RESIZE_TOLERANCE_done = false;
  static get OVERLAY_RESIZE_TOLERANCE() {
    if (!OverlayRenderer.__f_OVERLAY_RESIZE_TOLERANCE_done) { OverlayRenderer.__f_OVERLAY_RESIZE_TOLERANCE_done = true; OverlayRenderer.__f_OVERLAY_RESIZE_TOLERANCE = 5; }
    return OverlayRenderer.__f_OVERLAY_RESIZE_TOLERANCE;
  }
  static set OVERLAY_RESIZE_TOLERANCE(v) { OverlayRenderer.__f_OVERLAY_RESIZE_TOLERANCE = v; OverlayRenderer.__f_OVERLAY_RESIZE_TOLERANCE_done = true; }
  static __f_MOVING_OVERLAY_COLOR_done = false;
  static get MOVING_OVERLAY_COLOR() {
    if (!OverlayRenderer.__f_MOVING_OVERLAY_COLOR_done) { OverlayRenderer.__f_MOVING_OVERLAY_COLOR_done = true; OverlayRenderer.__f_MOVING_OVERLAY_COLOR = new Color(255, 255, 0, 100); }
    return OverlayRenderer.__f_MOVING_OVERLAY_COLOR;
  }
  static set MOVING_OVERLAY_COLOR(v) { OverlayRenderer.__f_MOVING_OVERLAY_COLOR = v; OverlayRenderer.__f_MOVING_OVERLAY_COLOR_done = true; }
  static __f_MOVING_OVERLAY_ACTIVE_COLOR_done = false;
  static get MOVING_OVERLAY_ACTIVE_COLOR() {
    if (!OverlayRenderer.__f_MOVING_OVERLAY_ACTIVE_COLOR_done) { OverlayRenderer.__f_MOVING_OVERLAY_ACTIVE_COLOR_done = true; OverlayRenderer.__f_MOVING_OVERLAY_ACTIVE_COLOR = new Color(255, 255, 0, 200); }
    return OverlayRenderer.__f_MOVING_OVERLAY_ACTIVE_COLOR;
  }
  static set MOVING_OVERLAY_ACTIVE_COLOR(v) { OverlayRenderer.__f_MOVING_OVERLAY_ACTIVE_COLOR = v; OverlayRenderer.__f_MOVING_OVERLAY_ACTIVE_COLOR_done = true; }
  static __f_MOVING_OVERLAY_TARGET_COLOR_done = false;
  static get MOVING_OVERLAY_TARGET_COLOR() {
    if (!OverlayRenderer.__f_MOVING_OVERLAY_TARGET_COLOR_done) { OverlayRenderer.__f_MOVING_OVERLAY_TARGET_COLOR_done = true; OverlayRenderer.__f_MOVING_OVERLAY_TARGET_COLOR = Color.RED; }
    return OverlayRenderer.__f_MOVING_OVERLAY_TARGET_COLOR;
  }
  static set MOVING_OVERLAY_TARGET_COLOR(v) { OverlayRenderer.__f_MOVING_OVERLAY_TARGET_COLOR = v; OverlayRenderer.__f_MOVING_OVERLAY_TARGET_COLOR_done = true; }
  static __f_MOVING_OVERLAY_RESIZING_COLOR_done = false;
  static get MOVING_OVERLAY_RESIZING_COLOR() {
    if (!OverlayRenderer.__f_MOVING_OVERLAY_RESIZING_COLOR_done) { OverlayRenderer.__f_MOVING_OVERLAY_RESIZING_COLOR_done = true; OverlayRenderer.__f_MOVING_OVERLAY_RESIZING_COLOR = new Color(255, 0, 255, 200); }
    return OverlayRenderer.__f_MOVING_OVERLAY_RESIZING_COLOR;
  }
  static set MOVING_OVERLAY_RESIZING_COLOR(v) { OverlayRenderer.__f_MOVING_OVERLAY_RESIZING_COLOR = v; OverlayRenderer.__f_MOVING_OVERLAY_RESIZING_COLOR_done = true; }
  client;
  overlayManager;
  runeLiteConfig;
  clientUI;
  eventBus;
  chatMessageManager;
  snapCorners;
  font;
  font;
  font;
  overlayOffset = new Point();
  mousePosition = new Point();
  currentManagedOverlay;
  dragTargetOverlay;
  currentManagedBounds;
  inOverlayManagingMode;
  inOverlayResizingMode;
  inOverlayDraggingMode;
  startedMovingOverlay;
  curHoveredOverlay;
  lastHoveredOverlay;
  dragWarn;

  static log = {
    trace() {},
    debug() {},
    info() {},
    warn() {},
    error() {},
  };

  static __ctorParams = {
    9: [{ type: "Client" }, { type: "OverlayManager", ctor: () => OverlayManager }, { type: "RuneLiteConfig" }, { type: "MouseManager", ctor: () => MouseManager }, { type: "KeyManager", ctor: () => KeyManager }, { type: "ClientUI", ctor: () => ClientUI }, { type: "EventBus", ctor: () => EventBus }, { type: "ChatMessageManager", ctor: () => ChatMessageManager }, { type: "SnapCorners", ctor: () => SnapCorners }],
  };

  constructor(client, overlayManager, runeLiteConfig, mouseManager, keyManager, clientUI, eventBus, chatMessageManager, snapCorners) {
    super(...arguments);
    (this.client = client);
    (this.overlayManager = overlayManager);
    (this.runeLiteConfig = runeLiteConfig);
    (this.clientUI = clientUI);
    (this.eventBus = eventBus);
    (this.chatMessageManager = chatMessageManager);
    (this.snapCorners = snapCorners);
    let hotkeyListener = new (class extends HotkeyListener { hotkeyPressed() {
      (this.inOverlayManagingMode = true);
      snapCorners.getSnapCorners().forEach((s) => {
        (s.overlay = s.CornerOverlay());
        overlayManager.saveOverlay(s.overlay);
        overlayManager.add(s.overlay);
  });
}
hotkeyReleased() {
      if (this.inOverlayManagingMode)
      {
        (this.inOverlayManagingMode = false);
        snapCorners.getSnapCorners().forEach((s) => {
          overlayManager.remove(s.overlay);
          (s.overlay = null);
          snapCorners.saveSnapcorner(s);
  });
        this.resetOverlayManagementMode();
      }
}
 })(__mref(runeLiteConfig, "dragHotkey"));
    keyManager.registerKeyListener(hotkeyListener);
    mouseManager.registerMouseListener(this);
    eventBus.register(this);
  }

  static __clinitDone = false;
  static __clinit() {
    if (OverlayRenderer.__clinitDone) return;
    OverlayRenderer.__clinitDone = true;
  }

  onFocusChanged(event) {
    if ((!event.isFocused()))
    {
      if (this.inOverlayManagingMode)
      {
        (this.inOverlayManagingMode = false);
        this.resetOverlayManagementMode();
      }
      (this.curHoveredOverlay = null);
    }
  }

  onMenuOpened(event) {
    if ((this.client.isKeyPressed(KeyCode.KC_SHIFT) && (this.curHoveredOverlay != null)))
    {
      this.overlayManager.addOriginMenu(this.curHoveredOverlay);
    }
  }

  onPostMenuSort(event) {
    (this.lastHoveredOverlay = this.curHoveredOverlay);
    let overlay = this.curHoveredOverlay;
    if (((overlay == null) || this.client.isMenuOpen()))
    {
      return;
    }
    let shift = this.client.isKeyPressed(KeyCode.KC_SHIFT);
    if ((!shift))
    {
      return;
    }
    let menuEntries = overlay.getMenuEntries();
    if (__isEmpty(menuEntries))
    {
      return;
    }
    for (let i = (menuEntries.size() - 1); (i >= 0); (i--))
    {
      let overlayMenuEntry = menuEntries.get_(i);
      this.client.createMenuEntry((-2)).setOption(overlayMenuEntry.getOption()).setTarget(ColorUtil.wrapWithColorTag(overlayMenuEntry.getTarget(), JagexColors.MENU_TARGET)).setType(overlayMenuEntry.getMenuAction()).onClick(MoreObjects.firstNonNull(overlayMenuEntry.callback, (e) => this.eventBus.post(new OverlayMenuClicked(overlayMenuEntry, overlay))));
    }
  }

  onBeforeRender(event) {
    (this.curHoveredOverlay = null);
    if ((this.client.getGameState() == GameState.LOGGED_IN))
    {
      this.positionSnapcorners();
    }
  }

  onCommandExecuted(evt) {
    if (__eq(evt.getCommand(), "resetanchors"))
    {
      this.snapCorners.reset();
    }
  }

  renderOverlayLayer(graphics, layer) {
    let overlays = this.overlayManager.getLayer(layer);
    this.renderOverlays(graphics, overlays, layer);
  }

  renderAfterInterface(graphics, interfaceId, widgetItems) {
    let overlays = this.overlayManager.getForInterface(interfaceId);
    this.overlayManager.setWidgetItems(widgetItems);
    this.renderOverlays(graphics, overlays, OverlayLayer.ABOVE_WIDGETS);
    this.overlayManager.setWidgetItems(Collections.emptyList());
  }

  renderAfterLayer(graphics, layer, widgetItems) {
    let overlays = this.overlayManager.getForLayer(layer.getId());
    this.overlayManager.setWidgetItems(widgetItems);
    this.renderOverlays(graphics, overlays, OverlayLayer.ABOVE_WIDGETS);
    this.overlayManager.setWidgetItems(Collections.emptyList());
  }

  renderOverlays(graphics, overlays, layer) {
    if ((((overlays == null) || __isEmpty(overlays)) || (this.client.getGameState() != GameState.LOGGED_IN)))
    {
      return;
    }
    OverlayUtil.setGraphicProperties(graphics);
    let transform = graphics.getTransform();
    let stroke = graphics.getStroke();
    let composite = graphics.getComposite();
    let paint = graphics.getPaint();
    let renderingHints = graphics.getRenderingHints();
    let background = graphics.getBackground();
    (this.font = this.runeLiteConfig.dynamicOverlayFont().getFont());
    (this.tooltipFont = this.runeLiteConfig.tooltipFont().getFont());
    (this.interfaceFont = this.runeLiteConfig.interfaceFont().getFont());
    let clip = this.clipBounds(layer);
    graphics.setClip(clip);
    let location = new Point();
    for (const overlay of overlays)
    {
      let overlayPosition = this.getCorrectedOverlayPosition(overlay);
      let bounds = overlay.getBounds();
      let preferredLocation = overlay.getPreferredLocation();
      let snapCorner = null;
      if (((((overlayPosition != OverlayPosition.DYNAMIC) && (overlayPosition != OverlayPosition.TOOLTIP)) && (overlayPosition != OverlayPosition.DETACHED)) && (preferredLocation == null)))
      {
        (snapCorner = this.snapCorners.forPosition(overlayPosition));
        snapCorner.getNextDrawPosition(bounds, location);
      }
      else
      if ((preferredLocation != null))
      {
        this.overlayManager.computeAbsolutePosition(overlay.getOrigin(), overlay.getOriginX(), overlay.getOriginY(), overlay.getPreferredLocation(), location);
      }
      else
      {
        location.setLocation(bounds.x, bounds.y);
      }
      this.clampOverlayLocation(location.x, location.y, bounds.width, bounds.height, overlay.getParentBounds(), location);
      if ((overlay.getPreferredSize() != null))
      {
        bounds.setSize(overlay.getPreferredSize());
      }
      this.safeRender(overlay, graphics, location);
      if (((snapCorner != null) && ((bounds.width + bounds.height) > 0)))
      {
        snapCorner.shift(bounds, OverlayRenderer.PADDING);
      }
      graphics.setTransform(transform);
      graphics.setStroke(stroke);
      graphics.setComposite(composite);
      graphics.setPaint(paint);
      graphics.setRenderingHints(renderingHints);
      graphics.setBackground(background);
      if ((!__eq(graphics.getClip(), clip)))
      {
        graphics.setClip(clip);
      }
      if ((!__isEmpty(bounds)))
      {
        if ((this.inOverlayManagingMode && overlay.isMovable()))
        {
          let boundsColor;
          if ((this.inOverlayResizingMode && (this.currentManagedOverlay == overlay)))
          {
            (boundsColor = OverlayRenderer.MOVING_OVERLAY_RESIZING_COLOR);
          }
          else
          if ((this.inOverlayDraggingMode && (this.currentManagedOverlay == overlay)))
          {
            (boundsColor = OverlayRenderer.MOVING_OVERLAY_ACTIVE_COLOR);
          }
          else
          if ((((this.inOverlayDraggingMode && overlay.isDragTargetable()) && this.currentManagedOverlay.isDragTargetable()) && this.currentManagedOverlay.getBounds().intersects(bounds)))
          {
            (boundsColor = OverlayRenderer.MOVING_OVERLAY_TARGET_COLOR);
            (this.currentManagedOverlay != overlay);
            (this.dragTargetOverlay = overlay);
          }
          else
          {
            (boundsColor = OverlayRenderer.MOVING_OVERLAY_COLOR);
          }
          graphics.setColor(boundsColor);
          graphics.draw(bounds);
          graphics.setPaint(paint);
        }
        if ((((!this.client.isMenuOpen()) && (!this.client.isWidgetSelected())) && bounds.contains(this.mousePosition)))
        {
          if (((this.curHoveredOverlay == null) || ((bounds.width * bounds.height) <= (this.curHoveredOverlay.getBounds().width * this.curHoveredOverlay.getBounds().height))))
          {
            (this.curHoveredOverlay = overlay);
          }
          overlay.onMouseOver();
        }
      }
    }
  }

  mousePressed(mouseEvent) {
    let mousePoint = mouseEvent.getPoint();
    this.mousePosition.setLocation(mousePoint);
    if ((!this.inOverlayManagingMode))
    {
      return mouseEvent;
    }
    (this.currentManagedOverlay = this.lastHoveredOverlay);
    if (((this.currentManagedOverlay == null) || (!this.currentManagedOverlay.isMovable())))
    {
      return mouseEvent;
    }
    if (SwingUtilities.isRightMouseButton(mouseEvent))
    {
      if (this.currentManagedOverlay.isResettable())
      {
        this.overlayManager.resetOverlay(this.currentManagedOverlay);
      }
    }
    else
    if (SwingUtilities.isLeftMouseButton(mouseEvent))
    {
      let offset = new Point(mousePoint.x, mousePoint.y);
      offset.translate((-this.currentManagedOverlay.getBounds().x), (-this.currentManagedOverlay.getBounds().y));
      this.overlayOffset.setLocation(offset);
      (this.inOverlayResizingMode = (((this.currentManagedOverlay != null) && this.currentManagedOverlay.isResizable()) && (this.clientUI.getCurrentCursor() != this.clientUI.getDefaultCursor())));
      (this.inOverlayDraggingMode = (!this.inOverlayResizingMode));
      (this.startedMovingOverlay = true);
      (this.currentManagedBounds = new Rectangle(this.currentManagedOverlay.getBounds()));
      this.snapCorners.setInDragMode(this.inOverlayDraggingMode);
    }
    else
    {
      return mouseEvent;
    }
    mouseEvent.consume();
    return mouseEvent;
  }

  mouseMoved(mouseEvent) {
    let mousePoint = mouseEvent.getPoint();
    this.mousePosition.setLocation(mousePoint);
    if ((!this.inOverlayManagingMode))
    {
      return mouseEvent;
    }
    if (((!this.inOverlayResizingMode) && (!this.inOverlayDraggingMode)))
    {
      (this.currentManagedOverlay = this.lastHoveredOverlay);
    }
    if (((this.currentManagedOverlay == null) || (!this.currentManagedOverlay.isResizable())))
    {
      this.clientUI.setCursor(this.clientUI.getDefaultCursor());
      return mouseEvent;
    }
    let toleranceRect = new Rectangle(this.currentManagedOverlay.getBounds());
    toleranceRect.grow((-OverlayRenderer.OVERLAY_RESIZE_TOLERANCE), (-OverlayRenderer.OVERLAY_RESIZE_TOLERANCE));
    let outcode = toleranceRect.outcode(mouseEvent.getPoint());
    switch (outcode) {
      case Rectangle.OUT_TOP:
      case (Rectangle.OUT_TOP | Rectangle.OUT_LEFT):
      case Rectangle.OUT_LEFT:
      case (Rectangle.OUT_LEFT | Rectangle.OUT_BOTTOM):
      case Rectangle.OUT_BOTTOM:
      case (Rectangle.OUT_BOTTOM | Rectangle.OUT_RIGHT):
      case Rectangle.OUT_RIGHT:
      case (Rectangle.OUT_RIGHT | Rectangle.OUT_TOP):
      default:
    }
    return mouseEvent;
  }

  mouseDragged(mouseEvent) {
    let p = mouseEvent.getPoint();
    this.mousePosition.setLocation(p);
    if ((!this.inOverlayManagingMode))
    {
      return mouseEvent;
    }
    if ((this.currentManagedOverlay == null))
    {
      return mouseEvent;
    }
    if (((this.dragTargetOverlay != null) && (!this.currentManagedOverlay.getBounds().intersects(this.dragTargetOverlay.getBounds()))))
    {
      (this.dragTargetOverlay = null);
    }
    let canvasRect = new Rectangle(this.client.getRealDimensions());
    if ((!canvasRect.contains(p)))
    {
      return mouseEvent;
    }
    if (this.inOverlayResizingMode)
    {
      let left = (p.x - this.currentManagedBounds.x);
      let top = (p.y - this.currentManagedBounds.y);
      let originalX = this.currentManagedBounds.x;
      let originalY = this.currentManagedBounds.y;
      let x = originalX;
      let y = originalY;
      let width = this.currentManagedBounds.width;
      let height = this.currentManagedBounds.height;
      switch (this.clientUI.getCurrentCursor().getType()) {
        case Cursor.N_RESIZE_CURSOR:
        case Cursor.NW_RESIZE_CURSOR:
        case Cursor.W_RESIZE_CURSOR:
        case Cursor.SW_RESIZE_CURSOR:
        case Cursor.S_RESIZE_CURSOR:
        case Cursor.SE_RESIZE_CURSOR:
        case Cursor.E_RESIZE_CURSOR:
        case Cursor.NE_RESIZE_CURSOR:
        default:
      }
      let minOverlaySize = this.currentManagedOverlay.getMinimumSize();
      let widthOverflow = Math.max(0, (minOverlaySize - width));
      let heightOverflow = Math.max(0, (minOverlaySize - height));
      if ((widthOverflow > 0))
      {
        (width = minOverlaySize);
        if ((x > originalX))
        {
          (x -= widthOverflow);
        }
      }
      if ((heightOverflow > 0))
      {
        (height = minOverlaySize);
        if ((y > originalY))
        {
          (y -= heightOverflow);
        }
      }
      this.currentManagedBounds.setRect(x, y, width, height);
      this.currentManagedOverlay.setPreferredSize(new Dimension(this.currentManagedBounds.width, this.currentManagedBounds.height));
      let l = this.currentManagedOverlay.getPreferredLocation();
      if ((l != null))
      {
        l.translate((x - originalX), (y - originalY));
      }
    }
    else
    if (this.inOverlayDraggingMode)
    {
      let overlayPosition = new Point(p);
      overlayPosition.translate((-this.overlayOffset.x), (-this.overlayOffset.y));
      let overlayBounds = this.currentManagedOverlay.getBounds();
      this.clampOverlayLocation(overlayPosition.x, overlayPosition.y, overlayBounds.width, overlayBounds.height, this.currentManagedOverlay.getParentBounds(), overlayPosition);
      if ((this.currentManagedOverlay.getOrigin() == OverlayOrigin.AUTO))
      {
        this.overlayManager.computeOverlayOrigins(this.currentManagedOverlay, overlayPosition.x, overlayPosition.y, overlayBounds.width, overlayBounds.height);
      }
      (overlayPosition = this.overlayManager.computeOriginPosition(overlayPosition, this.currentManagedOverlay.getOrigin(), this.currentManagedOverlay.getOriginX(), this.currentManagedOverlay.getOriginY()));
      this.currentManagedOverlay.setPreferredPosition(null);
      this.currentManagedOverlay.setPreferredLocation(overlayPosition);
      this.currentManagedOverlay.onDrag();
    }
    else
    {
      return mouseEvent;
    }
    if (this.startedMovingOverlay)
    {
      this.overlayManager.rebuildOverlayLayers();
      (this.startedMovingOverlay = false);
    }
    return mouseEvent;
  }

  mouseReleased(mouseEvent) {
    let mousePoint = mouseEvent.getPoint();
    this.mousePosition.setLocation(mousePoint);
    if ((((!this.inOverlayManagingMode) || (this.currentManagedOverlay == null)) || ((!this.inOverlayDraggingMode) && (!this.inOverlayResizingMode))))
    {
      return mouseEvent;
    }
    if ((this.dragTargetOverlay != null))
    {
      if (this.dragTargetOverlay.onDrag(this.currentManagedOverlay))
      {
        mouseEvent.consume();
        this.resetOverlayManagementMode();
        return mouseEvent;
      }
    }
    if ((this.currentManagedOverlay.isSnappable() && this.inOverlayDraggingMode))
    {
      for (const snapCorner of this.snapCorners.getSnapCorners())
      {
        if (snapCorner.corner().contains(this.mousePosition))
        {
          let position = snapCorner.position;
          if ((position == this.getCorrectedOverlayPosition(this.currentManagedOverlay)))
          {
            (position = null);
          }
          if (this.overlayManager.cycleCheck(this.currentManagedOverlay, OverlayOrigin.AUTO, position))
          {
            (this.currentManagedOverlay instanceof WidgetOverlays.WidgetOverlay);
            this.chatMessageManager.queue(QueuedMessage.builder().type(ChatMessageType.CONSOLE).runeLiteFormattedMessage("The origin of this anchor is already linked to this overlay, either directly, or indirectly through multiple other overlays. Introducing a circular dependency is not permitted.").build());
            break;
          }
          this.currentManagedOverlay.setPreferredPosition(position);
          this.currentManagedOverlay.setPreferredLocation(null);
          this.currentManagedOverlay.setOrigin(OverlayOrigin.AUTO);
          this.currentManagedOverlay.setOriginX(OverlayOriginX.LEFT);
          this.currentManagedOverlay.setOriginY(OverlayOriginY.TOP);
          this.currentManagedOverlay.revalidate();
          break;
        }
      }
    }
    if (((this.inOverlayDraggingMode && (this.currentManagedOverlay instanceof WidgetOverlays.WidgetOverlay)) && (!this.dragWarn)))
    {
      (this.dragWarn = true);
      this.chatMessageManager.queue(QueuedMessage.builder().type(ChatMessageType.CONSOLE).runeLiteFormattedMessage((((("You've repositioned one of the in-game interfaces. Hold " + this.runeLiteConfig.dragHotkey()) + " and drag to reposition the interface again, or ") + this.runeLiteConfig.dragHotkey()) + " and right-click to reset.")).build());
    }
    this.overlayManager.saveOverlay(this.currentManagedOverlay);
    this.resetOverlayManagementMode();
    mouseEvent.consume();
    return mouseEvent;
  }

  clipBounds(layer) {
    if (((!this.client.isResized()) && ((layer == OverlayLayer.ABOVE_SCENE) || (layer == OverlayLayer.UNDER_WIDGETS))))
    {
      return new Rectangle(this.client.getViewportXOffset(), this.client.getViewportYOffset(), this.client.getViewportWidth(), this.client.getViewportHeight());
    }
    else
    {
      return new Rectangle(0, 0, this.client.getCanvasWidth(), this.client.getCanvasHeight());
    }
  }

  safeRender(overlay, graphics, point) {
    let position = overlay.getPosition();
    if (((position == OverlayPosition.DYNAMIC) || (position == OverlayPosition.DETACHED)))
    {
      graphics.setFont(this.font);
    }
    else
    if ((position == OverlayPosition.TOOLTIP))
    {
      graphics.setFont(tooltipFont);
    }
    else
    {
      graphics.setFont(interfaceFont);
    }
    graphics.translate(point.x, point.y);
    overlay.getBounds().setLocation(point);
    let overlayDimension;
    try {
      (overlayDimension = overlay.render(graphics));
    }
    catch (ex)
    {
      OverlayRenderer.log.warn(OverlayRenderer.DEDUPLICATE, "Error during overlay rendering", ex);
      return;
    }
    if ((overlayDimension != null))
    {
      overlay.getBounds().setSize(overlayDimension);
    }
    else
    {
      overlay.getBounds().setSize(0, 0);
    }
  }

  getCorrectedOverlayPosition(overlay) {
    let overlayPosition = overlay.getPosition();
    if ((overlay.getPreferredPosition() != null))
    {
      (overlayPosition = overlay.getPreferredPosition());
    }
    if ((!this.client.isResized()))
    {
      switch (overlayPosition) {
        case (typeof CANVAS_TOP_RIGHT === 'undefined' ? null : CANVAS_TOP_RIGHT):
        case (typeof ABOVE_CHATBOX_RIGHT === 'undefined' ? null : ABOVE_CHATBOX_RIGHT):
      }
    }
    return overlayPosition;
  }

  resetOverlayManagementMode() {
    (this.inOverlayResizingMode = false);
    (this.inOverlayDraggingMode = false);
    (this.currentManagedOverlay = null);
    (this.dragTargetOverlay = null);
    (this.currentManagedBounds = null);
    this.clientUI.setCursor(this.clientUI.getDefaultCursor());
    this.snapCorners.setInDragMode(false);
  }

  positionSnapcorners() {
    let location = new Point();
    for (const s of this.snapCorners.getSnapCorners())
    {
      location.setLocation(s.curx, s.cury);
      this.overlayManager.computeAbsolutePosition(OverlayOrigin.MANUAL, s.originX, s.originY, location, location);
      let cx = location.x;
      let cy = location.y;
      s.translateOffsetForAlignment(location);
      let ax = location.x;
      let ay = location.y;
      this.clampOverlayLocation(ax, ay, s.lastsx, s.lastsy, null, location);
      (cx += (location.x - ax));
      (cy += (location.y - ay));
      s.setPosition(cx, cy);
    }
  }

  clampOverlayLocation(overlayX, overlayY, overlayWidth, overlayHeight, parentBounds, out) {
    let px;
    let py;
    let pw;
    let ph;
    if (((parentBounds == null) || __isEmpty(parentBounds)))
    {
      let dim = this.client.getRealDimensions();
      (px = (py = 0));
      (pw = dim.width);
      (ph = dim.height);
    }
    else
    {
      (px = parentBounds.x);
      (py = parentBounds.y);
      (pw = parentBounds.width);
      (ph = parentBounds.height);
    }
    out.setLocation(Ints.constrainToRange(overlayX, px, Math.max(px, ((px + pw) - overlayWidth))), Ints.constrainToRange(overlayY, py, Math.max(py, ((py + ph) - overlayHeight))));
  }

}

