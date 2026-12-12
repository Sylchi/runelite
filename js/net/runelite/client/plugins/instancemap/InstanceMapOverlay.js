import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { Color } from '../../../../../../tools/runtime/java/awt/Color.js';
import { Dimension } from '../../../../../../tools/runtime/java/awt/Dimension.js';
import { Graphics2D } from '../../../../../../tools/runtime/java/awt/Graphics2D.js';
import { Rectangle } from '../../../../../../tools/runtime/java/awt/Rectangle.js';
import { BufferedImage } from '../../../../../../tools/runtime/java/awt/image/BufferedImage.js';
import { Client } from '../../../api/Client.js';
import { Constants } from '../../../api/Constants.js';
import { Player } from '../../../api/Player.js';
import { SpritePixels } from '../../../api/SpritePixels.js';
import { LocalPoint } from '../../../api/coords/LocalPoint.js';
import { GameStateChanged } from '../../../api/events/GameStateChanged.js';
import { SpriteID } from '../../../api/gameval/SpriteID.js';
import { SpriteManager } from '../../game/SpriteManager.js';
import { Overlay } from '../../ui/overlay/Overlay.js';
import { OverlayLayer } from '../../ui/overlay/OverlayLayer.js';
import { OverlayPosition } from '../../ui/overlay/OverlayPosition.js';
import { BackgroundComponent } from '../../ui/overlay/components/BackgroundComponent.js';

export class InstanceMapOverlay extends Overlay {
  static __f_TILE_SIZE_done = false;
  static get TILE_SIZE() {
    if (!InstanceMapOverlay.__f_TILE_SIZE_done) { InstanceMapOverlay.__f_TILE_SIZE_done = true; InstanceMapOverlay.__f_TILE_SIZE = 4; }
    return InstanceMapOverlay.__f_TILE_SIZE;
  }
  static set TILE_SIZE(v) { InstanceMapOverlay.__f_TILE_SIZE = v; InstanceMapOverlay.__f_TILE_SIZE_done = true; }
  static __f_PLAYER_MARKER_SIZE_done = false;
  static get PLAYER_MARKER_SIZE() {
    if (!InstanceMapOverlay.__f_PLAYER_MARKER_SIZE_done) { InstanceMapOverlay.__f_PLAYER_MARKER_SIZE_done = true; InstanceMapOverlay.__f_PLAYER_MARKER_SIZE = 4; }
    return InstanceMapOverlay.__f_PLAYER_MARKER_SIZE;
  }
  static set PLAYER_MARKER_SIZE(v) { InstanceMapOverlay.__f_PLAYER_MARKER_SIZE = v; InstanceMapOverlay.__f_PLAYER_MARKER_SIZE_done = true; }
  static __f_MAX_PLANE_done = false;
  static get MAX_PLANE() {
    if (!InstanceMapOverlay.__f_MAX_PLANE_done) { InstanceMapOverlay.__f_MAX_PLANE_done = true; InstanceMapOverlay.__f_MAX_PLANE = 3; }
    return InstanceMapOverlay.__f_MAX_PLANE;
  }
  static set MAX_PLANE(v) { InstanceMapOverlay.__f_MAX_PLANE = v; InstanceMapOverlay.__f_MAX_PLANE_done = true; }
  static __f_MIN_PLANE_done = false;
  static get MIN_PLANE() {
    if (!InstanceMapOverlay.__f_MIN_PLANE_done) { InstanceMapOverlay.__f_MIN_PLANE_done = true; InstanceMapOverlay.__f_MIN_PLANE = 0; }
    return InstanceMapOverlay.__f_MIN_PLANE;
  }
  static set MIN_PLANE(v) { InstanceMapOverlay.__f_MIN_PLANE = v; InstanceMapOverlay.__f_MIN_PLANE_done = true; }
  viewedPlane = 0;
  client;
  spriteManager;
  mapImage;
  showMap = false;
  backgroundComponent = new BackgroundComponent();
  isCloseButtonHovered;
  closeButtonBounds;
  closeButtonImage;
  closeButtonHoveredImage;

  static __fieldAnns = {
    isCloseButtonHovered: { type: "boolean", anns: ["Setter"] },
    closeButtonBounds: { type: "Rectangle", anns: ["Getter"], ctor: () => Rectangle },
  };

  static __ctorParams = {
    2: [{ type: "Client" }, { type: "SpriteManager", ctor: () => SpriteManager }],
  };

  constructor(client, spriteManager) {
    super(...arguments);
    (this.client = client);
    (this.spriteManager = spriteManager);
    setPriority(PRIORITY_HIGH);
    setPosition(OverlayPosition.TOP_LEFT);
    setLayer(OverlayLayer.ABOVE_WIDGETS);
    this.backgroundComponent.setFill(false);
  }

  static __clinitDone = false;
  static __clinit() {
    if (InstanceMapOverlay.__clinitDone) return;
    InstanceMapOverlay.__clinitDone = true;
  }

  isMapShown() {
    return this.showMap;
  }

  setShowMap(show) {
    (this.showMap = show);
    if (this.showMap)
    {
      (this.viewedPlane = this.client.getPlane());
    }
    (this.mapImage = null);
    (this.closeButtonBounds = null);
  }

  onAscend() {
    if ((this.viewedPlane >= InstanceMapOverlay.MAX_PLANE))
    {
      return;
    }
    (this.viewedPlane++);
    (this.mapImage = null);
  }

  onDescend() {
    if ((this.viewedPlane <= InstanceMapOverlay.MIN_PLANE))
    {
      return;
    }
    (this.viewedPlane--);
    (this.mapImage = null);
  }

  render(graphics) {
    if ((!this.showMap))
    {
      return null;
    }
    let image = this.mapImage;
    if ((image == null))
    {
      let map = this.client.drawInstanceMap(this.viewedPlane);
      (image = InstanceMapOverlay.minimapToBufferedImage(map, (this.client.isResized() ? this.client.getExpandedMapLoading() : 0)));
      {
        if (this.showMap)
        {
          (this.mapImage = image);
        }
      }
    }
    let closeButton = this.getCloseButtonImage();
    let closeButtonHover = this.getCloseButtonHoveredImage();
    if (((closeButton != null) && (this.closeButtonBounds == null)))
    {
      (this.closeButtonBounds = new Rectangle(((image.getWidth() - closeButton.getWidth()) - 5), 6, closeButton.getWidth(), closeButton.getHeight()));
    }
    graphics.drawImage(image, 0, 0, null);
    this.backgroundComponent.setRectangle(new Rectangle(0, 0, image.getWidth(), image.getHeight()));
    this.backgroundComponent.render(graphics);
    if ((this.client.getPlane() == this.viewedPlane))
    {
      this.drawPlayerDot(graphics, this.client.getLocalPlayer(), Color.white, Color.black, (this.client.isResized() ? this.client.getExpandedMapLoading() : 0));
    }
    if (this.isCloseButtonHovered)
    {
      (closeButton = closeButtonHover);
    }
    if ((closeButton != null))
    {
      graphics.drawImage(closeButton, ((this.closeButtonBounds.getX()) | 0), ((this.closeButtonBounds.getY()) | 0), null);
    }
    return new Dimension(image.getWidth(), image.getHeight());
  }

  drawPlayerDot(graphics, player, dotColor, outlineColor, expandedChunks) {
    if ((player == null))
    {
      return;
    }
    let playerLoc = player.getLocalLocation();
    let tileX = (playerLoc.getSceneX() + (expandedChunks * 8));
    let tileY = (((Constants.SCENE_SIZE + (expandedChunks * 16)) - 1) - (playerLoc.getSceneY() + (expandedChunks * 8)));
    let x = (tileX * InstanceMapOverlay.TILE_SIZE);
    let y = (tileY * InstanceMapOverlay.TILE_SIZE);
    graphics.setColor(dotColor);
    graphics.fillRect(x, y, InstanceMapOverlay.PLAYER_MARKER_SIZE, InstanceMapOverlay.PLAYER_MARKER_SIZE);
    graphics.setColor(outlineColor);
    graphics.drawRect(x, y, InstanceMapOverlay.PLAYER_MARKER_SIZE, InstanceMapOverlay.PLAYER_MARKER_SIZE);
  }

  onGameStateChange(event) {
    (this.mapImage = null);
    (this.closeButtonBounds = null);
  }

  static minimapToBufferedImage(spritePixels, expandedChunks) {
    InstanceMapOverlay.__clinit();
    let width = spritePixels.getWidth();
    let height = spritePixels.getHeight();
    let pixels = spritePixels.getPixels();
    let img = new BufferedImage(width, height, BufferedImage.TYPE_INT_RGB);
    img.setRGB(0, 0, width, height, pixels, 0, width);
    let maxChunks = (Math.trunc((Math.trunc((Constants.EXTENDED_SCENE_SIZE - Constants.SCENE_SIZE) / 2)) / 8));
    if ((expandedChunks < maxChunks))
    {
      let cropChunks = (maxChunks - expandedChunks);
      (img = img.getSubimage((InstanceMapOverlay.TILE_SIZE * (cropChunks * 8)), (InstanceMapOverlay.TILE_SIZE * (cropChunks * 8)), ((Constants.SCENE_SIZE + ((expandedChunks * 2) * 8)) * InstanceMapOverlay.TILE_SIZE), ((Constants.SCENE_SIZE + ((expandedChunks * 2) * 8)) * InstanceMapOverlay.TILE_SIZE)));
    }
    return img;
  }

  getCloseButtonImage() {
    if ((this.closeButtonImage == null))
    {
      (this.closeButtonImage = this.spriteManager.getSprite(SpriteID.CloseButtons.RED_X, 0));
    }
    return this.closeButtonImage;
  }

  getCloseButtonHoveredImage() {
    if ((this.closeButtonHoveredImage == null))
    {
      (this.closeButtonHoveredImage = this.spriteManager.getSprite(SpriteID.CloseButtons.RED_X_HOVERED, 0));
    }
    return this.closeButtonHoveredImage;
  }

}

