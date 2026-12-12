import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../java-runtime.js';
import { Dimension } from '../../../../tools/runtime/java/awt/Dimension.js';

export class Constants {
  static __f_GAME_FIXED_WIDTH_done = false;
  static get GAME_FIXED_WIDTH() {
    if (!Constants.__f_GAME_FIXED_WIDTH_done) { Constants.__f_GAME_FIXED_WIDTH_done = true; Constants.__f_GAME_FIXED_WIDTH = 765; }
    return Constants.__f_GAME_FIXED_WIDTH;
  }
  static set GAME_FIXED_WIDTH(v) { Constants.__f_GAME_FIXED_WIDTH = v; Constants.__f_GAME_FIXED_WIDTH_done = true; }
  static __f_GAME_FIXED_HEIGHT_done = false;
  static get GAME_FIXED_HEIGHT() {
    if (!Constants.__f_GAME_FIXED_HEIGHT_done) { Constants.__f_GAME_FIXED_HEIGHT_done = true; Constants.__f_GAME_FIXED_HEIGHT = 503; }
    return Constants.__f_GAME_FIXED_HEIGHT;
  }
  static set GAME_FIXED_HEIGHT(v) { Constants.__f_GAME_FIXED_HEIGHT = v; Constants.__f_GAME_FIXED_HEIGHT_done = true; }
  static __f_GAME_FIXED_SIZE_done = false;
  static get GAME_FIXED_SIZE() {
    if (!Constants.__f_GAME_FIXED_SIZE_done) { Constants.__f_GAME_FIXED_SIZE_done = true; Constants.__f_GAME_FIXED_SIZE = new Dimension(Constants.GAME_FIXED_WIDTH, Constants.GAME_FIXED_HEIGHT); }
    return Constants.__f_GAME_FIXED_SIZE;
  }
  static set GAME_FIXED_SIZE(v) { Constants.__f_GAME_FIXED_SIZE = v; Constants.__f_GAME_FIXED_SIZE_done = true; }
  static __f_GAME_FIXED_ASPECT_RATIO_done = false;
  static get GAME_FIXED_ASPECT_RATIO() {
    if (!Constants.__f_GAME_FIXED_ASPECT_RATIO_done) { Constants.__f_GAME_FIXED_ASPECT_RATIO_done = true; Constants.__f_GAME_FIXED_ASPECT_RATIO = (Constants.GAME_FIXED_WIDTH / Constants.GAME_FIXED_HEIGHT); }
    return Constants.__f_GAME_FIXED_ASPECT_RATIO;
  }
  static set GAME_FIXED_ASPECT_RATIO(v) { Constants.__f_GAME_FIXED_ASPECT_RATIO = v; Constants.__f_GAME_FIXED_ASPECT_RATIO_done = true; }
  static __f_CLIENT_DEFAULT_ZOOM_done = false;
  static get CLIENT_DEFAULT_ZOOM() {
    if (!Constants.__f_CLIENT_DEFAULT_ZOOM_done) { Constants.__f_CLIENT_DEFAULT_ZOOM_done = true; Constants.__f_CLIENT_DEFAULT_ZOOM = 512; }
    return Constants.__f_CLIENT_DEFAULT_ZOOM;
  }
  static set CLIENT_DEFAULT_ZOOM(v) { Constants.__f_CLIENT_DEFAULT_ZOOM = v; Constants.__f_CLIENT_DEFAULT_ZOOM_done = true; }
  static __f_CHUNK_SIZE_done = false;
  static get CHUNK_SIZE() {
    if (!Constants.__f_CHUNK_SIZE_done) { Constants.__f_CHUNK_SIZE_done = true; Constants.__f_CHUNK_SIZE = 8; }
    return Constants.__f_CHUNK_SIZE;
  }
  static set CHUNK_SIZE(v) { Constants.__f_CHUNK_SIZE = v; Constants.__f_CHUNK_SIZE_done = true; }
  static __f_REGION_SIZE_done = false;
  static get REGION_SIZE() {
    if (!Constants.__f_REGION_SIZE_done) { Constants.__f_REGION_SIZE_done = true; Constants.__f_REGION_SIZE = 64; }
    return Constants.__f_REGION_SIZE;
  }
  static set REGION_SIZE(v) { Constants.__f_REGION_SIZE = v; Constants.__f_REGION_SIZE_done = true; }
  static __f_SCENE_SIZE_done = false;
  static get SCENE_SIZE() {
    if (!Constants.__f_SCENE_SIZE_done) { Constants.__f_SCENE_SIZE_done = true; Constants.__f_SCENE_SIZE = 104; }
    return Constants.__f_SCENE_SIZE;
  }
  static set SCENE_SIZE(v) { Constants.__f_SCENE_SIZE = v; Constants.__f_SCENE_SIZE_done = true; }
  static __f_EXTENDED_SCENE_SIZE_done = false;
  static get EXTENDED_SCENE_SIZE() {
    if (!Constants.__f_EXTENDED_SCENE_SIZE_done) { Constants.__f_EXTENDED_SCENE_SIZE_done = true; Constants.__f_EXTENDED_SCENE_SIZE = 184; }
    return Constants.__f_EXTENDED_SCENE_SIZE;
  }
  static set EXTENDED_SCENE_SIZE(v) { Constants.__f_EXTENDED_SCENE_SIZE = v; Constants.__f_EXTENDED_SCENE_SIZE_done = true; }
  static __f_MAX_Z_done = false;
  static get MAX_Z() {
    if (!Constants.__f_MAX_Z_done) { Constants.__f_MAX_Z_done = true; Constants.__f_MAX_Z = 4; }
    return Constants.__f_MAX_Z;
  }
  static set MAX_Z(v) { Constants.__f_MAX_Z = v; Constants.__f_MAX_Z_done = true; }
  static __f_TILE_FLAG_BRIDGE_done = false;
  static get TILE_FLAG_BRIDGE() {
    if (!Constants.__f_TILE_FLAG_BRIDGE_done) { Constants.__f_TILE_FLAG_BRIDGE_done = true; Constants.__f_TILE_FLAG_BRIDGE = 2; }
    return Constants.__f_TILE_FLAG_BRIDGE;
  }
  static set TILE_FLAG_BRIDGE(v) { Constants.__f_TILE_FLAG_BRIDGE = v; Constants.__f_TILE_FLAG_BRIDGE_done = true; }
  static __f_TILE_FLAG_UNDER_ROOF_done = false;
  static get TILE_FLAG_UNDER_ROOF() {
    if (!Constants.__f_TILE_FLAG_UNDER_ROOF_done) { Constants.__f_TILE_FLAG_UNDER_ROOF_done = true; Constants.__f_TILE_FLAG_UNDER_ROOF = 4; }
    return Constants.__f_TILE_FLAG_UNDER_ROOF;
  }
  static set TILE_FLAG_UNDER_ROOF(v) { Constants.__f_TILE_FLAG_UNDER_ROOF = v; Constants.__f_TILE_FLAG_UNDER_ROOF_done = true; }
  static __f_TILE_FLAG_VIS_BELOW_done = false;
  static get TILE_FLAG_VIS_BELOW() {
    if (!Constants.__f_TILE_FLAG_VIS_BELOW_done) { Constants.__f_TILE_FLAG_VIS_BELOW_done = true; Constants.__f_TILE_FLAG_VIS_BELOW = 8; }
    return Constants.__f_TILE_FLAG_VIS_BELOW;
  }
  static set TILE_FLAG_VIS_BELOW(v) { Constants.__f_TILE_FLAG_VIS_BELOW = v; Constants.__f_TILE_FLAG_VIS_BELOW_done = true; }
  static __f_ROOF_FLAG_POSITION_done = false;
  static get ROOF_FLAG_POSITION() {
    if (!Constants.__f_ROOF_FLAG_POSITION_done) { Constants.__f_ROOF_FLAG_POSITION_done = true; Constants.__f_ROOF_FLAG_POSITION = 1; }
    return Constants.__f_ROOF_FLAG_POSITION;
  }
  static set ROOF_FLAG_POSITION(v) { Constants.__f_ROOF_FLAG_POSITION = v; Constants.__f_ROOF_FLAG_POSITION_done = true; }
  static __f_ROOF_FLAG_HOVERED_done = false;
  static get ROOF_FLAG_HOVERED() {
    if (!Constants.__f_ROOF_FLAG_HOVERED_done) { Constants.__f_ROOF_FLAG_HOVERED_done = true; Constants.__f_ROOF_FLAG_HOVERED = 2; }
    return Constants.__f_ROOF_FLAG_HOVERED;
  }
  static set ROOF_FLAG_HOVERED(v) { Constants.__f_ROOF_FLAG_HOVERED = v; Constants.__f_ROOF_FLAG_HOVERED_done = true; }
  static __f_ROOF_FLAG_DESTINATION_done = false;
  static get ROOF_FLAG_DESTINATION() {
    if (!Constants.__f_ROOF_FLAG_DESTINATION_done) { Constants.__f_ROOF_FLAG_DESTINATION_done = true; Constants.__f_ROOF_FLAG_DESTINATION = 4; }
    return Constants.__f_ROOF_FLAG_DESTINATION;
  }
  static set ROOF_FLAG_DESTINATION(v) { Constants.__f_ROOF_FLAG_DESTINATION = v; Constants.__f_ROOF_FLAG_DESTINATION_done = true; }
  static __f_ROOF_FLAG_BETWEEN_done = false;
  static get ROOF_FLAG_BETWEEN() {
    if (!Constants.__f_ROOF_FLAG_BETWEEN_done) { Constants.__f_ROOF_FLAG_BETWEEN_done = true; Constants.__f_ROOF_FLAG_BETWEEN = 8; }
    return Constants.__f_ROOF_FLAG_BETWEEN;
  }
  static set ROOF_FLAG_BETWEEN(v) { Constants.__f_ROOF_FLAG_BETWEEN = v; Constants.__f_ROOF_FLAG_BETWEEN_done = true; }
  static __f_OVERWORLD_MAX_Y_done = false;
  static get OVERWORLD_MAX_Y() {
    if (!Constants.__f_OVERWORLD_MAX_Y_done) { Constants.__f_OVERWORLD_MAX_Y_done = true; Constants.__f_OVERWORLD_MAX_Y = 4160; }
    return Constants.__f_OVERWORLD_MAX_Y;
  }
  static set OVERWORLD_MAX_Y(v) { Constants.__f_OVERWORLD_MAX_Y = v; Constants.__f_OVERWORLD_MAX_Y_done = true; }
  static __f_CLIENT_TICK_LENGTH_done = false;
  static get CLIENT_TICK_LENGTH() {
    if (!Constants.__f_CLIENT_TICK_LENGTH_done) { Constants.__f_CLIENT_TICK_LENGTH_done = true; Constants.__f_CLIENT_TICK_LENGTH = 20; }
    return Constants.__f_CLIENT_TICK_LENGTH;
  }
  static set CLIENT_TICK_LENGTH(v) { Constants.__f_CLIENT_TICK_LENGTH = v; Constants.__f_CLIENT_TICK_LENGTH_done = true; }
  static __f_GAME_TICK_LENGTH_done = false;
  static get GAME_TICK_LENGTH() {
    if (!Constants.__f_GAME_TICK_LENGTH_done) { Constants.__f_GAME_TICK_LENGTH_done = true; Constants.__f_GAME_TICK_LENGTH = 600; }
    return Constants.__f_GAME_TICK_LENGTH;
  }
  static set GAME_TICK_LENGTH(v) { Constants.__f_GAME_TICK_LENGTH = v; Constants.__f_GAME_TICK_LENGTH_done = true; }
  static __f_ITEM_SPRITE_WIDTH_done = false;
  static get ITEM_SPRITE_WIDTH() {
    if (!Constants.__f_ITEM_SPRITE_WIDTH_done) { Constants.__f_ITEM_SPRITE_WIDTH_done = true; Constants.__f_ITEM_SPRITE_WIDTH = 36; }
    return Constants.__f_ITEM_SPRITE_WIDTH;
  }
  static set ITEM_SPRITE_WIDTH(v) { Constants.__f_ITEM_SPRITE_WIDTH = v; Constants.__f_ITEM_SPRITE_WIDTH_done = true; }
  static __f_ITEM_SPRITE_HEIGHT_done = false;
  static get ITEM_SPRITE_HEIGHT() {
    if (!Constants.__f_ITEM_SPRITE_HEIGHT_done) { Constants.__f_ITEM_SPRITE_HEIGHT_done = true; Constants.__f_ITEM_SPRITE_HEIGHT = 32; }
    return Constants.__f_ITEM_SPRITE_HEIGHT;
  }
  static set ITEM_SPRITE_HEIGHT(v) { Constants.__f_ITEM_SPRITE_HEIGHT = v; Constants.__f_ITEM_SPRITE_HEIGHT_done = true; }
  static __f_HIGH_ALCHEMY_MULTIPLIER_done = false;
  static get HIGH_ALCHEMY_MULTIPLIER() {
    if (!Constants.__f_HIGH_ALCHEMY_MULTIPLIER_done) { Constants.__f_HIGH_ALCHEMY_MULTIPLIER_done = true; Constants.__f_HIGH_ALCHEMY_MULTIPLIER = 0.6; }
    return Constants.__f_HIGH_ALCHEMY_MULTIPLIER;
  }
  static set HIGH_ALCHEMY_MULTIPLIER(v) { Constants.__f_HIGH_ALCHEMY_MULTIPLIER = v; Constants.__f_HIGH_ALCHEMY_MULTIPLIER_done = true; }
  static __f_CLICK_ACTION_NONE_done = false;
  static get CLICK_ACTION_NONE() {
    if (!Constants.__f_CLICK_ACTION_NONE_done) { Constants.__f_CLICK_ACTION_NONE_done = true; Constants.__f_CLICK_ACTION_NONE = 0; }
    return Constants.__f_CLICK_ACTION_NONE;
  }
  static set CLICK_ACTION_NONE(v) { Constants.__f_CLICK_ACTION_NONE = v; Constants.__f_CLICK_ACTION_NONE_done = true; }
  static __f_CLICK_ACTION_WALK_done = false;
  static get CLICK_ACTION_WALK() {
    if (!Constants.__f_CLICK_ACTION_WALK_done) { Constants.__f_CLICK_ACTION_WALK_done = true; Constants.__f_CLICK_ACTION_WALK = 1; }
    return Constants.__f_CLICK_ACTION_WALK;
  }
  static set CLICK_ACTION_WALK(v) { Constants.__f_CLICK_ACTION_WALK = v; Constants.__f_CLICK_ACTION_WALK_done = true; }
  static __f_CLICK_ACTION_SET_HEADING_done = false;
  static get CLICK_ACTION_SET_HEADING() {
    if (!Constants.__f_CLICK_ACTION_SET_HEADING_done) { Constants.__f_CLICK_ACTION_SET_HEADING_done = true; Constants.__f_CLICK_ACTION_SET_HEADING = 2; }
    return Constants.__f_CLICK_ACTION_SET_HEADING;
  }
  static set CLICK_ACTION_SET_HEADING(v) { Constants.__f_CLICK_ACTION_SET_HEADING = v; Constants.__f_CLICK_ACTION_SET_HEADING_done = true; }

  static __clinitDone = false;
  static __clinit() {
    if (Constants.__clinitDone) return;
    Constants.__clinitDone = true;
  }

}

export const TILE_FLAG_BRIDGE = Constants.TILE_FLAG_BRIDGE;
export const CHUNK_SIZE = Constants.CHUNK_SIZE;
export const REGION_SIZE = Constants.REGION_SIZE;
export const SCENE_SIZE = Constants.SCENE_SIZE;
export const CLIENT_DEFAULT_ZOOM = Constants.CLIENT_DEFAULT_ZOOM;
export const ROOF_FLAG_BETWEEN = Constants.ROOF_FLAG_BETWEEN;
export const ROOF_FLAG_DESTINATION = Constants.ROOF_FLAG_DESTINATION;
export const ROOF_FLAG_HOVERED = Constants.ROOF_FLAG_HOVERED;
export const ROOF_FLAG_POSITION = Constants.ROOF_FLAG_POSITION;

