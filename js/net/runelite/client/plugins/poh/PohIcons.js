import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { BufferedImage } from '../../../../../../tools/runtime/java/awt/image/BufferedImage.js';
import { ImageUtil } from '../../util/ImageUtil.js';
import { Integer } from '../../../../../../tools/runtime/java/lang/Integer.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';

export class PohIcons {
  static EXITPORTAL = Object.assign(new PohIcons(), { __enumName: "EXITPORTAL" });
  static VARROCK = Object.assign(new PohIcons(), { __enumName: "VARROCK" });
  static FALADOR = Object.assign(new PohIcons(), { __enumName: "FALADOR" });
  static LUMBRIDGE = Object.assign(new PohIcons(), { __enumName: "LUMBRIDGE" });
  static ARDOUGNE = Object.assign(new PohIcons(), { __enumName: "ARDOUGNE" });
  static YANILLE = Object.assign(new PohIcons(), { __enumName: "YANILLE" });
  static CAMELOT = Object.assign(new PohIcons(), { __enumName: "CAMELOT" });
  static LUNARISLE = Object.assign(new PohIcons(), { __enumName: "LUNARISLE" });
  static WATERBIRTH = Object.assign(new PohIcons(), { __enumName: "WATERBIRTH" });
  static FISHINGGUILD = Object.assign(new PohIcons(), { __enumName: "FISHINGGUILD" });
  static SENNTISTEN = Object.assign(new PohIcons(), { __enumName: "SENNTISTEN" });
  static KHARYLL = Object.assign(new PohIcons(), { __enumName: "KHARYLL" });
  static ANNAKARL = Object.assign(new PohIcons(), { __enumName: "ANNAKARL" });
  static KOUREND = Object.assign(new PohIcons(), { __enumName: "KOUREND" });
  static MARIM = Object.assign(new PohIcons(), { __enumName: "MARIM" });
  static TROLLSTRONGHOLD = Object.assign(new PohIcons(), { __enumName: "TROLLSTRONGHOLD" });
  static GHORROCK = Object.assign(new PohIcons(), { __enumName: "GHORROCK" });
  static CARRALLANGER = Object.assign(new PohIcons(), { __enumName: "CARRALLANGER" });
  static CATHERBY = Object.assign(new PohIcons(), { __enumName: "CATHERBY" });
  static WEISS = Object.assign(new PohIcons(), { __enumName: "WEISS" });
  static APEATOLLDUNGEON = Object.assign(new PohIcons(), { __enumName: "APEATOLLDUNGEON" });
  static BARROWS = Object.assign(new PohIcons(), { __enumName: "BARROWS" });
  static BATTLEFRONT = Object.assign(new PohIcons(), { __enumName: "BATTLEFRONT" });
  static CEMETERY = Object.assign(new PohIcons(), { __enumName: "CEMETERY" });
  static DRAYNORMANOR = Object.assign(new PohIcons(), { __enumName: "DRAYNORMANOR" });
  static FENKENSTRAINSCASTLE = Object.assign(new PohIcons(), { __enumName: "FENKENSTRAINSCASTLE" });
  static HARMONYISLAND = Object.assign(new PohIcons(), { __enumName: "HARMONYISLAND" });
  static ARCEUUSLIBRARY = Object.assign(new PohIcons(), { __enumName: "ARCEUUSLIBRARY" });
  static MINDALTAR = Object.assign(new PohIcons(), { __enumName: "MINDALTAR" });
  static SALVEGRAVEYARD = Object.assign(new PohIcons(), { __enumName: "SALVEGRAVEYARD" });
  static WESTARDOUGNE = Object.assign(new PohIcons(), { __enumName: "WESTARDOUGNE" });
  static CIVITASILLAFORTIS = Object.assign(new PohIcons(), { __enumName: "CIVITASILLAFORTIS" });
  static TROLLHEIM = Object.assign(new PohIcons(), { __enumName: "TROLLHEIM" });
  static PADDEWWA = Object.assign(new PohIcons(), { __enumName: "PADDEWWA" });
  static LASSAR = Object.assign(new PohIcons(), { __enumName: "LASSAR" });
  static DAREEYAK = Object.assign(new PohIcons(), { __enumName: "DAREEYAK" });
  static OURANIA = Object.assign(new PohIcons(), { __enumName: "OURANIA" });
  static BARBARIAN = Object.assign(new PohIcons(), { __enumName: "BARBARIAN" });
  static KHAZARD = Object.assign(new PohIcons(), { __enumName: "KHAZARD" });
  static ICEPLATEAU = Object.assign(new PohIcons(), { __enumName: "ICEPLATEAU" });
  static RESPAWN = Object.assign(new PohIcons(), { __enumName: "RESPAWN" });
  static BOAT = Object.assign(new PohIcons(), { __enumName: "BOAT" });
  static ALTAR = Object.assign(new PohIcons(), { __enumName: "ALTAR" });
  static POOLS = Object.assign(new PohIcons(), { __enumName: "POOLS" });
  static GLORY = Object.assign(new PohIcons(), { __enumName: "GLORY" });
  static REPAIR = Object.assign(new PohIcons(), { __enumName: "REPAIR" });
  static SPELLBOOKALTAR = Object.assign(new PohIcons(), { __enumName: "SPELLBOOKALTAR" });
  static JEWELLERYBOX = Object.assign(new PohIcons(), { __enumName: "JEWELLERYBOX" });
  static MAGICTRAVEL = Object.assign(new PohIcons(), { __enumName: "MAGICTRAVEL" });
  static PORTALNEXUS = Object.assign(new PohIcons(), { __enumName: "PORTALNEXUS" });
  static XERICSTALISMAN = Object.assign(new PohIcons(), { __enumName: "XERICSTALISMAN" });
  static DIGSITEPENDANT = Object.assign(new PohIcons(), { __enumName: "DIGSITEPENDANT" });
  static MYTHICALCAPE = Object.assign(new PohIcons(), { __enumName: "MYTHICALCAPE" });
  name() { return this.__enumName; }
  static values() { return [PohIcons.EXITPORTAL, PohIcons.VARROCK, PohIcons.FALADOR, PohIcons.LUMBRIDGE, PohIcons.ARDOUGNE, PohIcons.YANILLE, PohIcons.CAMELOT, PohIcons.LUNARISLE, PohIcons.WATERBIRTH, PohIcons.FISHINGGUILD, PohIcons.SENNTISTEN, PohIcons.KHARYLL, PohIcons.ANNAKARL, PohIcons.KOUREND, PohIcons.MARIM, PohIcons.TROLLSTRONGHOLD, PohIcons.GHORROCK, PohIcons.CARRALLANGER, PohIcons.CATHERBY, PohIcons.WEISS, PohIcons.APEATOLLDUNGEON, PohIcons.BARROWS, PohIcons.BATTLEFRONT, PohIcons.CEMETERY, PohIcons.DRAYNORMANOR, PohIcons.FENKENSTRAINSCASTLE, PohIcons.HARMONYISLAND, PohIcons.ARCEUUSLIBRARY, PohIcons.MINDALTAR, PohIcons.SALVEGRAVEYARD, PohIcons.WESTARDOUGNE, PohIcons.CIVITASILLAFORTIS, PohIcons.TROLLHEIM, PohIcons.PADDEWWA, PohIcons.LASSAR, PohIcons.DAREEYAK, PohIcons.OURANIA, PohIcons.BARBARIAN, PohIcons.KHAZARD, PohIcons.ICEPLATEAU, PohIcons.RESPAWN, PohIcons.BOAT, PohIcons.ALTAR, PohIcons.POOLS, PohIcons.GLORY, PohIcons.REPAIR, PohIcons.SPELLBOOKALTAR, PohIcons.JEWELLERYBOX, PohIcons.MAGICTRAVEL, PohIcons.PORTALNEXUS, PohIcons.XERICSTALISMAN, PohIcons.DIGSITEPENDANT, PohIcons.MYTHICALCAPE]; }

  static minimapIcons;
  imageResource;
  Ids = 0;
  image;

  static __fieldAnns = {
    imageResource: { type: "String", anns: ["Getter"], ctor: () => String },
    Ids: { type: "int", anns: ["Getter"] },
  };

  static __ctorParams = {
    2: [{ type: "String", ctor: () => String }, { type: "int" }],
  };

  constructor(imageResource, ids) {
    (this.imageResource = imageResource);
    (this.Ids = ids);
  }

  static __clinitDone = false;
  static __clinit() {
    if (PohIcons.__clinitDone) return;
    PohIcons.__clinitDone = true;
    let builder = new ImmutableMap.Builder();
    for (const icon of values())
    {
      for (const spotId of icon.getIds())
      {
        builder.put(spotId, icon);
      }
    }
    (PohIcons.minimapIcons = builder.build());
  }

  static getIcon(id) {
    PohIcons.__clinit();
    return PohIcons.minimapIcons.get_(id);
  }

  getImage() {
    if ((this.image != null))
    {
      return this.image;
    }
    (this.image = ImageUtil.loadImageResource(getClass(), (getImageResource() + ".png")));
    return this.image;
  }

}

