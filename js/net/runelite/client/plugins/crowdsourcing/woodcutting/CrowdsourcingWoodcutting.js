import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../../java-runtime.js';
import { WoodcuttingData } from './WoodcuttingData.js';
import { ArrayList } from '../../../../../../../tools/runtime/java/util/ArrayList.js';
import { List } from '../../../../../../../tools/runtime/java/util/List.js';
import { ChatMessageType } from '../../../../api/ChatMessageType.js';
import { Client } from '../../../../api/Client.js';
import { MenuAction } from '../../../../api/MenuAction.js';
import { Skill } from '../../../../api/Skill.js';
import { WorldPoint } from '../../../../api/coords/WorldPoint.js';
import { ChatMessage } from '../../../../api/events/ChatMessage.js';
import { GameObjectDespawned } from '../../../../api/events/GameObjectDespawned.js';
import { GameTick } from '../../../../api/events/GameTick.js';
import { MenuOptionClicked } from '../../../../api/events/MenuOptionClicked.js';
import { AnimationID } from '../../../../api/gameval/AnimationID.js';
import { ItemID } from '../../../../api/gameval/ItemID.js';
import { ObjectID } from '../../../../api/gameval/ObjectID.js';
import { CrowdsourcingManager } from '../CrowdsourcingManager.js';
import { SkillingEndReason } from '../skilling/SkillingEndReason.js';
import { SkillingState } from '../skilling/SkillingState.js';
import { String } from '../../../../../../../tools/runtime/java/lang/String.js';

export class CrowdsourcingWoodcutting {
  static __f_CHOPPING_MESSAGE_done = false;
  static get CHOPPING_MESSAGE() {
    if (!CrowdsourcingWoodcutting.__f_CHOPPING_MESSAGE_done) { CrowdsourcingWoodcutting.__f_CHOPPING_MESSAGE_done = true; CrowdsourcingWoodcutting.__f_CHOPPING_MESSAGE = "You swing your axe at the tree."; }
    return CrowdsourcingWoodcutting.__f_CHOPPING_MESSAGE;
  }
  static set CHOPPING_MESSAGE(v) { CrowdsourcingWoodcutting.__f_CHOPPING_MESSAGE = v; CrowdsourcingWoodcutting.__f_CHOPPING_MESSAGE_done = true; }
  static __f_INVENTORY_FULL_MESSAGE_done = false;
  static get INVENTORY_FULL_MESSAGE() {
    if (!CrowdsourcingWoodcutting.__f_INVENTORY_FULL_MESSAGE_done) { CrowdsourcingWoodcutting.__f_INVENTORY_FULL_MESSAGE_done = true; CrowdsourcingWoodcutting.__f_INVENTORY_FULL_MESSAGE = "Your inventory is too full to hold any more logs."; }
    return CrowdsourcingWoodcutting.__f_INVENTORY_FULL_MESSAGE;
  }
  static set INVENTORY_FULL_MESSAGE(v) { CrowdsourcingWoodcutting.__f_INVENTORY_FULL_MESSAGE = v; CrowdsourcingWoodcutting.__f_INVENTORY_FULL_MESSAGE_done = true; }
  static __f_NEST_MESSAGE_done = false;
  static get NEST_MESSAGE() {
    if (!CrowdsourcingWoodcutting.__f_NEST_MESSAGE_done) { CrowdsourcingWoodcutting.__f_NEST_MESSAGE_done = true; CrowdsourcingWoodcutting.__f_NEST_MESSAGE = "A bird's nest falls out of the tree"; }
    return CrowdsourcingWoodcutting.__f_NEST_MESSAGE;
  }
  static set NEST_MESSAGE(v) { CrowdsourcingWoodcutting.__f_NEST_MESSAGE = v; CrowdsourcingWoodcutting.__f_NEST_MESSAGE_done = true; }
  static __f_TREE_OBJECTS_done = false;
  static get TREE_OBJECTS() {
    if (!CrowdsourcingWoodcutting.__f_TREE_OBJECTS_done) { CrowdsourcingWoodcutting.__f_TREE_OBJECTS_done = true; CrowdsourcingWoodcutting.__f_TREE_OBJECTS = new ImmutableSet.Builder().add(ObjectID.OAK_TREE_SEEDLING).add(ObjectID.OAKTREE).add(ObjectID.OAK_TREE_FULLYGROWN_2).add(ObjectID.NEWBIEOAKTREE).add(ObjectID.YEWTREE).add(ObjectID.YEW_TREE_FULLYGROWN_2).add(ObjectID.TREE).add(ObjectID.LIGHTTREE).add(ObjectID.TREE2).add(ObjectID.TREE3).add(ObjectID.LIGHTTREE2).add(ObjectID.DEADTREE1).add(ObjectID.DEADTREE1_LARGE).add(ObjectID.DEADTREE4).add(ObjectID.LIGHTDEADTREE1).add(ObjectID.DEADTREE2).add(ObjectID.DEADTREE2_DARK).add(ObjectID.DEADTREE3).add(ObjectID.DEADTREE2_SNOWY).add(ObjectID.EVERGREEN_VSNOWY_LARGE).add(ObjectID.EVERGREEN_SNOWY_LARGE).add(ObjectID.SNOWTREE1).add(ObjectID.SNOWTREE2).add(ObjectID.SNOWTREE3).add(ObjectID.DEADTREE2_SWAMP).add(ObjectID.DEADTREE6).add(ObjectID.DEADTREE_BURNT).add(ObjectID.EVERGREEN).add(ObjectID.EVERGREEN_LARGE).add(ObjectID.LEPRECHAUNTREE).add(ObjectID.REGICIDE_TREE_LARGE).add(ObjectID.REGICIDE_TREE_LARGE2).add(ObjectID.REGICIDE_TREE_LARGE3).add(ObjectID.REGICIDE_TREE_SMALL).add(ObjectID.MDAUGHTER_IMPASSABLE_TREE).add(ObjectID.MDAUGHTER_IMPASSABLE_TREE2).add(ObjectID.MDAUGHTER_PASSABLE_TREE).add(ObjectID.NEWBIETREE).add(ObjectID.NEWBIETREE2).add(ObjectID.NEWBIEDEADTREE).add(ObjectID.NEWBIEDEADTREE2).add(ObjectID.WOM_TREE).add(ObjectID.PEST_TREE).add(ObjectID.PEST_TREE2).add(ObjectID.FAIRY2_PINE_TREE_MEDIUM).add(ObjectID.FAIRY2_PINE_TREE_LARGE).add(ObjectID.MAX_EVERGREEN).add(ObjectID.FOSSIL_DEADTREE_LARGE1).add(ObjectID.FOSSIL_DEADTREE_SMALL1).add(ObjectID.MATURE_JUNIPER_TREE).add(ObjectID.WILLOWTREE).add(ObjectID.WILLOW_TREE2).add(ObjectID.WILLOW_TREE3).add(ObjectID.WILLOW_TREE4).add(ObjectID.WILLOW_TREE_FULLYGROWN_2).add(ObjectID.BREW_SCRAPEY_TREE).add(ObjectID.BREW_JUNGLE_TREE_2).add(ObjectID.BREW_JUNGLE_TREE_3).add(ObjectID.BREW_JUNGLE_TREE_1).add(ObjectID.MAPLETREE).add(ObjectID.MISC_DUMMY_MAPLETREE).add(ObjectID.MAPLE_TREE_FULLYGROWN_2).add(ObjectID.PRIF_MAHOGANYTREE).add(ObjectID.MISC_DUMMY_TEAKTREE).add(ObjectID.MISC_DUMMY_TEAKTREE).add(ObjectID.MAGICTREE).add(ObjectID.MAGIC_TREE_FULLYGROWN_2).add(ObjectID.HOLLOW_TREE).add(ObjectID.HOLLOW_TREE_BIG).add(ObjectID.ACHEY_TREE).add(ObjectID.REDWOODTREE_L).add(ObjectID.REDWOODTREE_R).add(ObjectID.WINT_ROOTS).add(ObjectID.ARCTIC_PINE).add(ObjectID.FOSSIL_CEP_GROWN).build(); }
    return CrowdsourcingWoodcutting.__f_TREE_OBJECTS;
  }
  static set TREE_OBJECTS(v) { CrowdsourcingWoodcutting.__f_TREE_OBJECTS = v; CrowdsourcingWoodcutting.__f_TREE_OBJECTS_done = true; }
  static __f_AXE_ANIMS_done = false;
  static get AXE_ANIMS() {
    if (!CrowdsourcingWoodcutting.__f_AXE_ANIMS_done) { CrowdsourcingWoodcutting.__f_AXE_ANIMS_done = true; CrowdsourcingWoodcutting.__f_AXE_ANIMS = new ImmutableMap.Builder().put(AnimationID.HUMAN_WOODCUTTING_BRONZE_AXE, ItemID.BRONZE_AXE).put(AnimationID.HUMAN_WOODCUTTING_IRON_AXE, ItemID.IRON_AXE).put(AnimationID.HUMAN_WOODCUTTING_STEEL_AXE, ItemID.STEEL_AXE).put(AnimationID.HUMAN_WOODCUTTING_BLACK_AXE, ItemID.BLACK_AXE).put(AnimationID.HUMAN_WOODCUTTING_MITHRIL_AXE, ItemID.MITHRIL_AXE).put(AnimationID.HUMAN_WOODCUTTING_ADAMANT_AXE, ItemID.ADAMANT_AXE).put(AnimationID.HUMAN_WOODCUTTING_RUNE_AXE, ItemID.RUNE_AXE).put(AnimationID.HUMAN_WOODCUTTING_DRAGON_AXE, ItemID.DRAGON_AXE).put(AnimationID.HUMAN_WOODCUTTING_TRAILBLAZER_AXE_NO_INFERNAL, ItemID.TRAILBLAZER_AXE_NO_INFERNAL).put(AnimationID.HUMAN_WOODCUTTING_TRAILBLAZER_RELOADED_AXE_NO_INFERNAL, ItemID.TRAILBLAZER_RELOADED_AXE_NO_INFERNAL).put(AnimationID.HUMAN_WOODCUTTING_INFERNAL_AXE, ItemID.INFERNAL_AXE).put(AnimationID.HUMAN_WOODCUTTING_TRAILBLAZER_AXE, ItemID.TRAILBLAZER_AXE).put(AnimationID.HUMAN_WOODCUTTING_TRAILBLAZER_RELOADED_AXE, ItemID.TRAILBLAZER_RELOADED_AXE).put(AnimationID.HUMAN_WOODCUTTING_3A_AXE, ItemID._3A_AXE).put(AnimationID.HUMAN_WOODCUTTING_CRYSTAL_AXE, ItemID.CRYSTAL_AXE).put(AnimationID.HUMAN_OPENHEAVYCHEST, ItemID.TRAILBLAZER_AXE).build(); }
    return CrowdsourcingWoodcutting.__f_AXE_ANIMS;
  }
  static set AXE_ANIMS(v) { CrowdsourcingWoodcutting.__f_AXE_ANIMS = v; CrowdsourcingWoodcutting.__f_AXE_ANIMS_done = true; }
  static __f_SUCCESS_MESSAGES_done = false;
  static get SUCCESS_MESSAGES() {
    if (!CrowdsourcingWoodcutting.__f_SUCCESS_MESSAGES_done) { CrowdsourcingWoodcutting.__f_SUCCESS_MESSAGES_done = true; CrowdsourcingWoodcutting.__f_SUCCESS_MESSAGES = new ImmutableSet.Builder().add("You get some logs.").add("You get some oak logs.").add("You get some willow logs.").add("You get some teak logs.").add("You get some teak logs and give them to Carpenter Kjallak.").add("You get some maple logs.").add("You get some maple logs and give them to Lumberjack Leif.").add("You get some mahogany logs.").add("You get some mahogany logs and give them to Carpenter Kjallak.").add("You get some yew logs.").add("You get some magic logs.").add("You get some redwood logs.").add("You get some scrapey tree logs.").add("You get some bark.").add("You get a bruma root.").add("You get an arctic pine log").add("You get some juniper logs.").add("You get some mushrooms.").build(); }
    return CrowdsourcingWoodcutting.__f_SUCCESS_MESSAGES;
  }
  static set SUCCESS_MESSAGES(v) { CrowdsourcingWoodcutting.__f_SUCCESS_MESSAGES = v; CrowdsourcingWoodcutting.__f_SUCCESS_MESSAGES_done = true; }
  manager;
  client;
  state = SkillingState.RECOVERING;
  lastExperimentEnd = 0;
  treeLocation;
  treeId = 0;
  startTick = 0;
  axe = 0;
  chopTicks = new ArrayList();
  nestTicks = new ArrayList();

  static __fieldAnns = {
    manager: { type: "CrowdsourcingManager", anns: ["Inject"], ctor: () => CrowdsourcingManager },
    client: { type: "Client", anns: ["Inject"] },
  };

  static __clinitDone = false;
  static __clinit() {
    if (CrowdsourcingWoodcutting.__clinitDone) return;
    CrowdsourcingWoodcutting.__clinitDone = true;
  }

  endExperiment(reason) {
    if ((this.state == SkillingState.CUTTING))
    {
      let endTick = this.client.getTickCount();
      let woodcuttingLevel = this.client.getBoostedSkillLevel(Skill.WOODCUTTING);
      let data = new WoodcuttingData(woodcuttingLevel, this.startTick, endTick, this.chopTicks, this.nestTicks, this.axe, this.treeId, this.treeLocation, reason);
      this.manager.storeEvent(data);
      (this.chopTicks = new ArrayList());
      (this.nestTicks = new ArrayList());
    }
    (this.state = SkillingState.RECOVERING);
    (this.lastExperimentEnd = this.client.getTickCount());
  }

  onChatMessage(event) {
    let message = event.getMessage();
    let type = event.getType();
    if ((((this.state == SkillingState.CLICKED) && (type == ChatMessageType.SPAM)) && __eq(message, CrowdsourcingWoodcutting.CHOPPING_MESSAGE)))
    {
      (this.startTick = this.client.getTickCount());
      (this.state = SkillingState.CUTTING);
    }
    else
    if ((((this.state == SkillingState.CUTTING) && (type == ChatMessageType.SPAM)) && CrowdsourcingWoodcutting.SUCCESS_MESSAGES.contains(message)))
    {
      this.chopTicks.add(this.client.getTickCount());
    }
    else
    if ((((this.state == SkillingState.CUTTING) && (type == ChatMessageType.GAMEMESSAGE)) && __eq(message, CrowdsourcingWoodcutting.INVENTORY_FULL_MESSAGE)))
    {
      this.endExperiment(SkillingEndReason.INVENTORY_FULL);
    }
    else
    if ((((this.state == SkillingState.CUTTING) && (type == ChatMessageType.GAMEMESSAGE)) && message.contains(CrowdsourcingWoodcutting.NEST_MESSAGE)))
    {
      this.nestTicks.add(this.client.getTickCount());
    }
  }

  onGameTick(tick) {
    let animId = this.client.getLocalPlayer().getAnimation();
    if ((this.state == SkillingState.CUTTING))
    {
      if (CrowdsourcingWoodcutting.AXE_ANIMS.containsKey(animId))
      {
        (this.axe = CrowdsourcingWoodcutting.AXE_ANIMS.get_(animId));
      }
      else
      {
        this.endExperiment(SkillingEndReason.INTERRUPTED);
      }
    }
    else
    if ((animId != (-1)))
    {
      this.endExperiment(SkillingEndReason.INTERRUPTED);
    }
    else
    if (((this.state == SkillingState.RECOVERING) && ((this.client.getTickCount() - this.lastExperimentEnd) >= 4)))
    {
      (this.state = SkillingState.READY);
    }
    else
    if (((this.state == SkillingState.CLICKED) && ((this.client.getTickCount() - this.lastExperimentEnd) >= 20)))
    {
      (this.state = SkillingState.READY);
    }
  }

  onMenuOptionClicked(menuOptionClicked) {
    let menuAction = menuOptionClicked.getMenuAction();
    let id = menuOptionClicked.getId();
    if ((((this.state == SkillingState.READY) && (menuAction == MenuAction.GAME_OBJECT_FIRST_OPTION)) && CrowdsourcingWoodcutting.TREE_OBJECTS.contains(id)))
    {
      (this.state = SkillingState.CLICKED);
      (this.lastExperimentEnd = this.client.getTickCount());
      (this.treeId = id);
      (this.treeLocation = WorldPoint.fromScene(this.client, menuOptionClicked.getParam0(), menuOptionClicked.getParam1(), this.client.getPlane()));
    }
    else
    {
      this.endExperiment(SkillingEndReason.INTERRUPTED);
    }
  }

  onGameObjectDespawned(event) {
    if ((this.state != SkillingState.CUTTING))
    {
      return;
    }
    if (((this.treeId == event.getGameObject().getId()) && __eq(this.treeLocation, event.getTile().getWorldLocation())))
    {
      this.endExperiment(SkillingEndReason.DEPLETED);
    }
  }

}

