import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { Color } from '../../../../../../tools/runtime/java/awt/Color.js';
import { FontMetrics } from '../../../../../../tools/runtime/java/awt/FontMetrics.js';
import { Graphics2D } from '../../../../../../tools/runtime/java/awt/Graphics2D.js';
import { Point } from '../../../../../../tools/runtime/java/awt/Point.js';
import { Rectangle } from '../../../../../../tools/runtime/java/awt/Rectangle.js';
import { BufferedImage } from '../../../../../../tools/runtime/java/awt/image/BufferedImage.js';
import { Arrays } from '../../../../../../tools/runtime/java/util/Arrays.js';
import { Client } from '../../../api/Client.js';
import { GameState } from '../../../api/GameState.js';
import { Item } from '../../../api/Item.js';
import { ItemContainer } from '../../../api/ItemContainer.js';
import { InterfaceID } from '../../../api/gameval/InterfaceID.js';
import { InventoryID } from '../../../api/gameval/InventoryID.js';
import { SpriteID } from '../../../api/gameval/SpriteID.js';
import { Widget } from '../../../api/widgets/Widget.js';
import { SpriteManager } from '../../game/SpriteManager.js';
import { PuzzleSolver } from './solver/PuzzleSolver.js';
import { BLANK_TILE_VALUE } from './solver/PuzzleSolver.js';
import { DIMENSION } from './solver/PuzzleSolver.js';
import { PuzzleState } from './solver/PuzzleState.js';
import { ManhattanDistance } from './solver/heuristics/ManhattanDistance.js';
import { IDAStar } from './solver/pathfinding/IDAStar.js';
import { IDAStarMM } from './solver/pathfinding/IDAStarMM.js';
import { Overlay } from '../../ui/overlay/Overlay.js';
import { OverlayLayer } from '../../ui/overlay/OverlayLayer.js';
import { OverlayPosition } from '../../ui/overlay/OverlayPosition.js';
import { OverlayUtil } from '../../ui/overlay/OverlayUtil.js';
import { BackgroundComponent } from '../../ui/overlay/components/BackgroundComponent.js';
import { TextComponent } from '../../ui/overlay/components/TextComponent.js';
import { ColorUtil } from '../../util/ColorUtil.js';
import { ImageUtil } from '../../util/ImageUtil.js';
import { Integer } from '../../../../../../tools/runtime/java/lang/Integer.js';
import { Math } from '../../../../../../tools/runtime/java/lang/Math.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';
import { System } from '../../../../../../tools/runtime/java/lang/System.js';
import { PuzzleSolverConfig } from './PuzzleSolverConfig.js';

export class PuzzleSolverOverlay extends Overlay {
  static __f_INFO_BOX_WIDTH_done = false;
  static get INFO_BOX_WIDTH() {
    if (!PuzzleSolverOverlay.__f_INFO_BOX_WIDTH_done) { PuzzleSolverOverlay.__f_INFO_BOX_WIDTH_done = true; PuzzleSolverOverlay.__f_INFO_BOX_WIDTH = 100; }
    return PuzzleSolverOverlay.__f_INFO_BOX_WIDTH;
  }
  static set INFO_BOX_WIDTH(v) { PuzzleSolverOverlay.__f_INFO_BOX_WIDTH = v; PuzzleSolverOverlay.__f_INFO_BOX_WIDTH_done = true; }
  static __f_INFO_BOX_OFFSET_Y_done = false;
  static get INFO_BOX_OFFSET_Y() {
    if (!PuzzleSolverOverlay.__f_INFO_BOX_OFFSET_Y_done) { PuzzleSolverOverlay.__f_INFO_BOX_OFFSET_Y_done = true; PuzzleSolverOverlay.__f_INFO_BOX_OFFSET_Y = 50; }
    return PuzzleSolverOverlay.__f_INFO_BOX_OFFSET_Y;
  }
  static set INFO_BOX_OFFSET_Y(v) { PuzzleSolverOverlay.__f_INFO_BOX_OFFSET_Y = v; PuzzleSolverOverlay.__f_INFO_BOX_OFFSET_Y_done = true; }
  static __f_INFO_BOX_TOP_BORDER_done = false;
  static get INFO_BOX_TOP_BORDER() {
    if (!PuzzleSolverOverlay.__f_INFO_BOX_TOP_BORDER_done) { PuzzleSolverOverlay.__f_INFO_BOX_TOP_BORDER_done = true; PuzzleSolverOverlay.__f_INFO_BOX_TOP_BORDER = 2; }
    return PuzzleSolverOverlay.__f_INFO_BOX_TOP_BORDER;
  }
  static set INFO_BOX_TOP_BORDER(v) { PuzzleSolverOverlay.__f_INFO_BOX_TOP_BORDER = v; PuzzleSolverOverlay.__f_INFO_BOX_TOP_BORDER_done = true; }
  static __f_INFO_BOX_BOTTOM_BORDER_done = false;
  static get INFO_BOX_BOTTOM_BORDER() {
    if (!PuzzleSolverOverlay.__f_INFO_BOX_BOTTOM_BORDER_done) { PuzzleSolverOverlay.__f_INFO_BOX_BOTTOM_BORDER_done = true; PuzzleSolverOverlay.__f_INFO_BOX_BOTTOM_BORDER = 2; }
    return PuzzleSolverOverlay.__f_INFO_BOX_BOTTOM_BORDER;
  }
  static set INFO_BOX_BOTTOM_BORDER(v) { PuzzleSolverOverlay.__f_INFO_BOX_BOTTOM_BORDER = v; PuzzleSolverOverlay.__f_INFO_BOX_BOTTOM_BORDER_done = true; }
  static __f_PUZZLE_TILE_SIZE_done = false;
  static get PUZZLE_TILE_SIZE() {
    if (!PuzzleSolverOverlay.__f_PUZZLE_TILE_SIZE_done) { PuzzleSolverOverlay.__f_PUZZLE_TILE_SIZE_done = true; PuzzleSolverOverlay.__f_PUZZLE_TILE_SIZE = 50; }
    return PuzzleSolverOverlay.__f_PUZZLE_TILE_SIZE;
  }
  static set PUZZLE_TILE_SIZE(v) { PuzzleSolverOverlay.__f_PUZZLE_TILE_SIZE = v; PuzzleSolverOverlay.__f_PUZZLE_TILE_SIZE_done = true; }
  static __f_DOT_MARKER_MAX_SIZE_done = false;
  static get DOT_MARKER_MAX_SIZE() {
    if (!PuzzleSolverOverlay.__f_DOT_MARKER_MAX_SIZE_done) { PuzzleSolverOverlay.__f_DOT_MARKER_MAX_SIZE_done = true; PuzzleSolverOverlay.__f_DOT_MARKER_MAX_SIZE = 24; }
    return PuzzleSolverOverlay.__f_DOT_MARKER_MAX_SIZE;
  }
  static set DOT_MARKER_MAX_SIZE(v) { PuzzleSolverOverlay.__f_DOT_MARKER_MAX_SIZE = v; PuzzleSolverOverlay.__f_DOT_MARKER_MAX_SIZE_done = true; }
  static __f_DOT_MARKER_MIN_SIZE_done = false;
  static get DOT_MARKER_MIN_SIZE() {
    if (!PuzzleSolverOverlay.__f_DOT_MARKER_MIN_SIZE_done) { PuzzleSolverOverlay.__f_DOT_MARKER_MIN_SIZE_done = true; PuzzleSolverOverlay.__f_DOT_MARKER_MIN_SIZE = 4; }
    return PuzzleSolverOverlay.__f_DOT_MARKER_MIN_SIZE;
  }
  static set DOT_MARKER_MIN_SIZE(v) { PuzzleSolverOverlay.__f_DOT_MARKER_MIN_SIZE = v; PuzzleSolverOverlay.__f_DOT_MARKER_MIN_SIZE_done = true; }
  client;
  config;
  executorService;
  spriteManager;
  solver;
  solverFuture;
  cachedItems = 0;
  upArrow;
  leftArrow;
  rightArrow;

  static __ctorParams = {
    4: [{ type: "Client" }, { type: "PuzzleSolverConfig", ctor: () => PuzzleSolverConfig }, { type: "ScheduledExecutorService" }, { type: "SpriteManager", ctor: () => SpriteManager }],
  };

  constructor(client, config, executorService, spriteManager) {
    super(...arguments);
    setPosition(OverlayPosition.DYNAMIC);
    setPriority(PRIORITY_HIGH);
    setLayer(OverlayLayer.ABOVE_WIDGETS);
    (this.client = client);
    (this.config = config);
    (this.executorService = executorService);
    (this.spriteManager = spriteManager);
  }

  static __clinitDone = false;
  static __clinit() {
    if (PuzzleSolverOverlay.__clinitDone) return;
    PuzzleSolverOverlay.__clinitDone = true;
  }

  render(graphics) {
    if ((((!this.config.displaySolution()) && (!this.config.displayRemainingMoves())) || (this.client.getGameState() != GameState.LOGGED_IN)))
    {
      return null;
    }
    let useNormalSolver = true;
    let container = this.client.getItemContainer(InventoryID.TRAIL_PUZZLEINV);
    if ((container == null))
    {
      (useNormalSolver = false);
      (container = this.client.getItemContainer(InventoryID.REINITIALISATION_INV));
      if ((container == null))
      {
        return null;
      }
    }
    let puzzleBox = this.client.getWidget(InterfaceID.TrailSlidepuzzle.PIECES);
    if ((puzzleBox == null))
    {
      return null;
    }
    let puzzleBoxLocation = puzzleBox.getCanvasLocation();
    let infoString = "Solving..";
    let itemIds = this.getItemIds(container, useNormalSolver);
    let shouldCache = false;
    if ((this.solver != null))
    {
      if (this.solver.hasFailed())
      {
        (infoString = "The puzzle could not be solved");
      }
      else
      {
        if (this.solver.hasSolution())
        {
          let foundPosition = false;
          for (let i = 0; (i < 6); (i++))
          {
            let j = (this.solver.getPosition() + i);
            if ((j == this.solver.getStepCount()))
            {
              break;
            }
            let currentState = this.solver.getStep(j);
            if (((currentState != null) && currentState.hasPieces(itemIds)))
            {
              (foundPosition = true);
              this.solver.setPosition(j);
              if ((i > 0))
              {
                (shouldCache = true);
              }
              break;
            }
          }
          if ((!foundPosition))
          {
            for (let i = 1; (i < 6); (i++))
            {
              let j = (this.solver.getPosition() - i);
              if ((j < 0))
              {
                break;
              }
              let currentState = this.solver.getStep(j);
              if (((currentState != null) && currentState.hasPieces(itemIds)))
              {
                (foundPosition = true);
                (shouldCache = true);
                this.solver.setPosition(j);
                break;
              }
            }
          }
          if (foundPosition)
          {
            let stepsLeft = ((this.solver.getStepCount() - this.solver.getPosition()) - 1);
            if ((stepsLeft == 0))
            {
              (infoString = "Solved!");
            }
            else
            if (this.config.displayRemainingMoves())
            {
              (infoString = ("Moves left: " + stepsLeft));
            }
            else
            {
              (infoString = null);
            }
            if (this.config.displaySolution())
            {
              if (this.config.drawDots())
              {
                let movesToShow = this.config.movesToShow();
                for (let i = 1; (i <= movesToShow); (i++))
                {
                  let j = (this.solver.getPosition() + i);
                  if ((j >= this.solver.getStepCount()))
                  {
                    break;
                  }
                  let futureMove = this.solver.getStep(j);
                  if ((futureMove == null))
                  {
                    break;
                  }
                  let blankX = (futureMove.getEmptyPiece() % DIMENSION);
                  let blankY = (Math.trunc(futureMove.getEmptyPiece() / DIMENSION));
                  let numerator = ((i - 1) * (PuzzleSolverOverlay.DOT_MARKER_MAX_SIZE - PuzzleSolverOverlay.DOT_MARKER_MIN_SIZE));
                  let denominator = (movesToShow - 1);
                  let markerSize = ((Math.round((PuzzleSolverOverlay.DOT_MARKER_MAX_SIZE - (Math.trunc(numerator / denominator))))) | 0);
                  let x = (puzzleBoxLocation.getX() + (blankX * PuzzleSolverOverlay.PUZZLE_TILE_SIZE));
                  (((Math.trunc(PuzzleSolverOverlay.PUZZLE_TILE_SIZE / 2)) - (Math.trunc(markerSize / 2))) - 1);
                  let y = (puzzleBoxLocation.getY() + (blankY * PuzzleSolverOverlay.PUZZLE_TILE_SIZE));
                  (((Math.trunc(PuzzleSolverOverlay.PUZZLE_TILE_SIZE / 2)) - (Math.trunc(markerSize / 2))) - 1);
                  let color = ColorUtil.colorLerp(this.config.dotColor(), this.config.dotEndColor(), ((i - 1) / (movesToShow - 1)));
                  graphics.setColor(color);
                  graphics.fillOval(x, y, markerSize, markerSize);
                  graphics.setColor(Color.BLACK);
                  graphics.drawOval((x - 1), (y - 1), (markerSize + 1), (markerSize + 1));
                }
              }
              else
              {
                let currentMove = this.solver.getStep(this.solver.getPosition());
                let lastBlankX = (currentMove.getEmptyPiece() % DIMENSION);
                let lastBlankY = (Math.trunc(currentMove.getEmptyPiece() / DIMENSION));
                for (let i = 1; (i < 4); (i++))
                {
                  let j = (this.solver.getPosition() + i);
                  if ((j >= this.solver.getStepCount()))
                  {
                    break;
                  }
                  let futureMove = this.solver.getStep(j);
                  if ((futureMove == null))
                  {
                    break;
                  }
                  let blankX = (futureMove.getEmptyPiece() % DIMENSION);
                  let blankY = (Math.trunc(futureMove.getEmptyPiece() / DIMENSION));
                  let xDelta = (blankX - lastBlankX);
                  let yDelta = (blankY - lastBlankY);
                  let arrow;
                  if ((xDelta > 0))
                  {
                    (arrow = this.getRightArrow());
                  }
                  else
                  if ((xDelta < 0))
                  {
                    (arrow = this.getLeftArrow());
                  }
                  else
                  if ((yDelta > 0))
                  {
                    (arrow = this.getDownArrow());
                  }
                  else
                  {
                    (arrow = this.getUpArrow());
                  }
                  if ((arrow == null))
                  {
                    continue;
                  }
                  let x = (puzzleBoxLocation.getX() + (blankX * PuzzleSolverOverlay.PUZZLE_TILE_SIZE));
                  (((Math.trunc(PuzzleSolverOverlay.PUZZLE_TILE_SIZE / 2)) - (Math.trunc(arrow.getWidth() / 2))) - 1);
                  let y = (puzzleBoxLocation.getY() + (blankY * PuzzleSolverOverlay.PUZZLE_TILE_SIZE));
                  (((Math.trunc(PuzzleSolverOverlay.PUZZLE_TILE_SIZE / 2)) - (Math.trunc(arrow.getHeight() / 2))) - 1);
                  OverlayUtil.renderImageLocation(graphics, new net.runelite.api.Point(x, y), arrow);
                  (lastBlankX = blankX);
                  (lastBlankY = blankY);
                }
              }
            }
          }
        }
      }
    }
    if ((infoString != null))
    {
      let x = ((puzzleBoxLocation.getX() + (Math.trunc(puzzleBox.getWidth() / 2))) - (Math.trunc(PuzzleSolverOverlay.INFO_BOX_WIDTH / 2)));
      let y = (puzzleBoxLocation.getY() - PuzzleSolverOverlay.INFO_BOX_OFFSET_Y);
      let fm = graphics.getFontMetrics();
      let height = ((PuzzleSolverOverlay.INFO_BOX_TOP_BORDER + fm.getHeight()) + PuzzleSolverOverlay.INFO_BOX_BOTTOM_BORDER);
      let backgroundComponent = new BackgroundComponent();
      backgroundComponent.setRectangle(new Rectangle(x, y, PuzzleSolverOverlay.INFO_BOX_WIDTH, height));
      backgroundComponent.render(graphics);
      let textOffsetX = (Math.trunc((PuzzleSolverOverlay.INFO_BOX_WIDTH - fm.stringWidth(infoString)) / 2));
      let textOffsetY = fm.getHeight();
      let textComponent = new TextComponent();
      textComponent.setPosition(new Point((x + textOffsetX), (y + textOffsetY)));
      textComponent.setText(infoString);
      textComponent.render(graphics);
    }
    if ((((this.solver == null) || (this.cachedItems == null)) || (((!shouldCache) && this.solver.hasExceededWaitDuration()) && (!__eq(Arrays, this.cachedItems, itemIds)))))
    {
      this.solve(itemIds, useNormalSolver);
      (shouldCache = true);
    }
    if (shouldCache)
    {
      this.cacheItems(itemIds);
    }
    return null;
  }

  getItemIds(container, useNormalSolver) {
    let itemIds = new Int32Array((DIMENSION * DIMENSION));
    let items = container.getItems();
    for (let i = 0; (i < items.length); (i++))
    {
      (itemIds[i] = items[i].getId());
    }
    if ((itemIds.length > items.length))
    {
      (itemIds[items.length] = BLANK_TILE_VALUE);
    }
    return this.convertToSolverFormat(itemIds, useNormalSolver);
  }

  convertToSolverFormat(items, useNormalSolver) {
    let lowestId = Integer.MAX_VALUE;
    let convertedItems = new Int32Array(items.length);
    for (const id of items)
    {
      if ((id == BLANK_TILE_VALUE))
      {
        continue;
      }
      if ((lowestId > id))
      {
        (lowestId = id);
      }
    }
    for (let i = 0; (i < items.length); (i++))
    {
      if ((items[i] != BLANK_TILE_VALUE))
      {
        let value_ = (items[i] - lowestId);
        if ((!useNormalSolver))
        {
          (value_ /= 2);
        }
        (convertedItems[i] = value_);
      }
      else
      {
        (convertedItems[i] = BLANK_TILE_VALUE);
      }
    }
    return convertedItems;
  }

  cacheItems(items) {
    (this.cachedItems = new Int32Array(items.length));
    System.arraycopy(items, 0, this.cachedItems, 0, this.cachedItems.length);
  }

  solve(items, useNormalSolver) {
    if ((this.solverFuture != null))
    {
      this.solverFuture.cancel(true);
    }
    let puzzleState = new PuzzleState(items);
    if (useNormalSolver)
    {
      (this.solver = new PuzzleSolver(new IDAStar(new ManhattanDistance()), puzzleState));
    }
    else
    {
      (this.solver = new PuzzleSolver(new IDAStarMM(new ManhattanDistance()), puzzleState));
    }
    (this.solverFuture = this.executorService.submit(this.solver));
  }

  getDownArrow() {
    return this.spriteManager.getSprite(SpriteID.MAPMARKER, 1);
  }

  getUpArrow() {
    if ((this.upArrow == null))
    {
      (this.upArrow = ImageUtil.rotateImage(this.getDownArrow(), Math.PI));
    }
    return this.upArrow;
  }

  getLeftArrow() {
    if ((this.leftArrow == null))
    {
      (this.leftArrow = ImageUtil.rotateImage(this.getDownArrow(), (Math.PI / 2)));
    }
    return this.leftArrow;
  }

  getRightArrow() {
    if ((this.rightArrow == null))
    {
      (this.rightArrow = ImageUtil.rotateImage(this.getDownArrow(), ((3 * Math.PI) / 2)));
    }
    return this.rightArrow;
  }

}

