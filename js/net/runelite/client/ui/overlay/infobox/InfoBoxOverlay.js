import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../../java-runtime.js';
import { Strings } from '../../../../../../../tools/runtime/com/google/common/base/Strings.js';
import { Color } from '../../../../../../../tools/runtime/java/awt/Color.js';
import { Dimension } from '../../../../../../../tools/runtime/java/awt/Dimension.js';
import { Graphics2D } from '../../../../../../../tools/runtime/java/awt/Graphics2D.js';
import { Point } from '../../../../../../../tools/runtime/java/awt/Point.js';
import { Rectangle } from '../../../../../../../tools/runtime/java/awt/Rectangle.js';
import { Collections } from '../../../../../../../tools/runtime/java/util/Collections.js';
import { List } from '../../../../../../../tools/runtime/java/util/List.js';
import { CopyOnWriteArrayList } from '../../../../../../../tools/runtime/java/util/concurrent/CopyOnWriteArrayList.js';
import { Client } from '../../../../api/Client.js';
import { MenuAction } from '../../../../api/MenuAction.js';
import { MenuOptionClicked } from '../../../../api/events/MenuOptionClicked.js';
import { RuneLiteConfig } from '../../../config/RuneLiteConfig.js';
import { EventBus } from '../../../eventbus/EventBus.js';
import { InfoBoxMenuClicked } from '../../../events/InfoBoxMenuClicked.js';
import { Overlay } from '../Overlay.js';
import { OverlayMenuEntry } from '../OverlayMenuEntry.js';
import { OverlayPanel } from '../OverlayPanel.js';
import { OverlayPosition } from '../OverlayPosition.js';
import { ComponentOrientation } from '../components/ComponentOrientation.js';
import { InfoBoxComponent } from '../components/InfoBoxComponent.js';
import { LayoutableRenderableEntity } from '../components/LayoutableRenderableEntity.js';
import { Tooltip } from '../tooltip/Tooltip.js';
import { TooltipManager } from '../tooltip/TooltipManager.js';
import { MarkerFactory } from '../../../../../../../tools/runtime/org/slf4j/MarkerFactory.js';
import { Exception } from '../../../../../../../tools/runtime/java/lang/Exception.js';
import { String } from '../../../../../../../tools/runtime/java/lang/String.js';
import { InfoBox } from './InfoBox.js';
import { InfoBoxManager } from './InfoBoxManager.js';

export class InfoBoxOverlay extends OverlayPanel {
  static __f_GAP_done = false;
  static get GAP() {
    if (!InfoBoxOverlay.__f_GAP_done) { InfoBoxOverlay.__f_GAP_done = true; InfoBoxOverlay.__f_GAP = 1; }
    return InfoBoxOverlay.__f_GAP;
  }
  static set GAP(v) { InfoBoxOverlay.__f_GAP = v; InfoBoxOverlay.__f_GAP_done = true; }
  static __f_DEFAULT_WRAP_COUNT_done = false;
  static get DEFAULT_WRAP_COUNT() {
    if (!InfoBoxOverlay.__f_DEFAULT_WRAP_COUNT_done) { InfoBoxOverlay.__f_DEFAULT_WRAP_COUNT_done = true; InfoBoxOverlay.__f_DEFAULT_WRAP_COUNT = 4; }
    return InfoBoxOverlay.__f_DEFAULT_WRAP_COUNT;
  }
  static set DEFAULT_WRAP_COUNT(v) { InfoBoxOverlay.__f_DEFAULT_WRAP_COUNT = v; InfoBoxOverlay.__f_DEFAULT_WRAP_COUNT_done = true; }
  static __f_DEDUPLICATE_done = false;
  static get DEDUPLICATE() {
    if (!InfoBoxOverlay.__f_DEDUPLICATE_done) { InfoBoxOverlay.__f_DEDUPLICATE_done = true; InfoBoxOverlay.__f_DEDUPLICATE = MarkerFactory.getMarker("DEDUPLICATE"); }
    return InfoBoxOverlay.__f_DEDUPLICATE;
  }
  static set DEDUPLICATE(v) { InfoBoxOverlay.__f_DEDUPLICATE = v; InfoBoxOverlay.__f_DEDUPLICATE_done = true; }
  infoboxManager;
  tooltipManager;
  client;
  config;
  eventBus;
  name;
  orientation;
  infoBoxes = new CopyOnWriteArrayList();
  hoveredComponent;

  static log = {
    trace() {},
    debug() {},
    info() {},
    warn() {},
    error() {},
  };

  static __fieldAnns = {
    infoBoxes: { type: "List", anns: ["Getter"], ctor: () => List },
  };

  static __ctorParams = {
    7: [{ type: "InfoBoxManager", ctor: () => InfoBoxManager }, { type: "TooltipManager", ctor: () => TooltipManager }, { type: "Client" }, { type: "RuneLiteConfig" }, { type: "EventBus", ctor: () => EventBus }, { type: "String", ctor: () => String }, { type: "ComponentOrientation", ctor: () => ComponentOrientation }],
  };

  constructor(infoboxManager, tooltipManager, client, config, eventBus, name, orientation) {
    super(...arguments);
    (this.tooltipManager = tooltipManager);
    (this.infoboxManager = infoboxManager);
    (this.client = client);
    (this.config = config);
    (this.eventBus = eventBus);
    (this.name = name);
    (this.orientation = orientation);
    setPosition(OverlayPosition.TOP_LEFT);
    setClearChildren(false);
    setDragTargetable(true);
    panelComponent.setWrap(true);
    panelComponent.setBackgroundColor(null);
    panelComponent.setBorder(new Rectangle());
    panelComponent.setGap(new Point(InfoBoxOverlay.GAP, InfoBoxOverlay.GAP));
  }

  static __clinitDone = false;
  static __clinit() {
    if (InfoBoxOverlay.__clinitDone) return;
    InfoBoxOverlay.__clinitDone = true;
  }

  getName() {
    return this.name;
  }

  render(graphics) {
    let menuOpen = this.client.isMenuOpen();
    if ((!menuOpen))
    {
      (this.hoveredComponent = null);
    }
    if (__isEmpty(this.infoBoxes))
    {
      return null;
    }
    panelComponent.setPreferredSize(new Dimension((InfoBoxOverlay.DEFAULT_WRAP_COUNT * (this.config.infoBoxSize() + InfoBoxOverlay.GAP)), (InfoBoxOverlay.DEFAULT_WRAP_COUNT * (this.config.infoBoxSize() + InfoBoxOverlay.GAP))));
    panelComponent.setOrientation(this.orientation);
    let font = this.config.infoboxFont().getFont();
    let infoBoxTextOutline = this.config.infoBoxTextOutline();
    let overlayBackgroundColor = this.config.overlayBackgroundColor();
    let preferredSize = new Dimension(this.config.infoBoxSize(), this.config.infoBoxSize());
    for (const box of this.infoBoxes)
    {
      try {
        if ((!box.render()))
        {
          continue;
        }
      }
      catch (ex)
      {
        InfoBoxOverlay.log.warn(InfoBoxOverlay.DEDUPLICATE, "Error during infobox rendering", ex);
        continue;
      }
      let text = box.getText();
      let color = box.getTextColor();
      let infoBoxComponent = new InfoBoxComponent();
      infoBoxComponent.setText(text);
      infoBoxComponent.setFont(font);
      if ((color != null))
      {
        infoBoxComponent.setColor(color);
      }
      infoBoxComponent.setOutline(infoBoxTextOutline);
      infoBoxComponent.setImage(box.getScaledImage());
      infoBoxComponent.setTooltip(box.getTooltip());
      infoBoxComponent.setPreferredSize(preferredSize);
      infoBoxComponent.setBackgroundColor(overlayBackgroundColor);
      infoBoxComponent.setInfoBox(box);
      panelComponent.getChildren().add(infoBoxComponent);
    }
    let dimension = super.render(graphics);
    let mouse = new Point(this.client.getMouseCanvasPosition().getX(), this.client.getMouseCanvasPosition().getY());
    for (const child of panelComponent.getChildren())
    {
      let component = child;
      let intersectionRectangle = new Rectangle(component.getBounds());
      intersectionRectangle.translate(getBounds().x, getBounds().y);
      if (intersectionRectangle.contains(mouse))
      {
        let tooltip = component.getTooltip();
        if ((!Strings.isNullOrEmpty(tooltip)))
        {
          this.tooltipManager.add(new Tooltip(tooltip));
        }
        if ((!menuOpen))
        {
          (this.hoveredComponent = component);
        }
        break;
      }
    }
    panelComponent.getChildren().clear();
    return dimension;
  }

  getMenuEntries() {
    return ((this.hoveredComponent == null) ? Collections.emptyList() : this.hoveredComponent.getInfoBox().getMenuEntries());
  }

  onMenuOptionClicked(menuOptionClicked) {
    if (((menuOptionClicked.getMenuAction() != MenuAction.RUNELITE_INFOBOX) || (this.hoveredComponent == null)))
    {
      return;
    }
    let infoBox = this.hoveredComponent.getInfoBox();
    let overlayMenuEntry = infoBox.getMenuEntries().stream().filter((me) => __eq(me.getOption(), menuOptionClicked.getMenuOption())).findAny().orElse(null);
    if ((overlayMenuEntry != null))
    {
      this.eventBus.post(new InfoBoxMenuClicked(overlayMenuEntry, infoBox));
    }
  }

  onDrag(source) {
    if ((!(source instanceof InfoBoxOverlay)))
    {
      return false;
    }
    this.infoboxManager.mergeInfoBoxes(source, this);
    return true;
  }

  flip() {
    return (this.orientation = ((this.orientation == ComponentOrientation.HORIZONTAL) ? ComponentOrientation.VERTICAL : ComponentOrientation.HORIZONTAL));
  }

}

