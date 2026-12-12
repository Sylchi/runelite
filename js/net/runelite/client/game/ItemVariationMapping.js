import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../java-runtime.js';
import { Multimap } from '../../../../../tools/runtime/com/google/common/collect/Multimap.js';
import { IOException } from '../../../../../tools/runtime/java/io/IOException.js';
import { InputStream } from '../../../../../tools/runtime/java/io/InputStream.js';
import { InputStreamReader } from '../../../../../tools/runtime/java/io/InputStreamReader.js';
import { StandardCharsets } from '../../../../../tools/runtime/java/nio/charset/StandardCharsets.js';
import { Collection } from '../../../../../tools/runtime/java/util/Collection.js';
import { Collections } from '../../../../../tools/runtime/java/util/Collections.js';
import { RuntimeException } from '../../../../../tools/runtime/java/lang/RuntimeException.js';

export class ItemVariationMapping {
  static __f_MAPPINGS;
  static get MAPPINGS() {
    ItemVariationMapping.__clinit();
    return ItemVariationMapping.__f_MAPPINGS;
  }
  static set MAPPINGS(v) { ItemVariationMapping.__clinit(); ItemVariationMapping.__f_MAPPINGS = v; }
  static __f_INVERTED_MAPPINGS;
  static get INVERTED_MAPPINGS() {
    ItemVariationMapping.__clinit();
    return ItemVariationMapping.__f_INVERTED_MAPPINGS;
  }
  static set INVERTED_MAPPINGS(v) { ItemVariationMapping.__clinit(); ItemVariationMapping.__f_INVERTED_MAPPINGS = v; }

  static __clinitDone = false;
  static __clinit() {
    if (ItemVariationMapping.__clinitDone) return;
    ItemVariationMapping.__clinitDone = true;
    let gson = new Gson();
    let typeToken = new TypeToken();
    let itemVariations;
    {
      const geLimitData = (ItemVariationMapping).class.getResourceAsStream("/item_variations.json");
      try {
        (itemVariations = gson.fromJson(new InputStreamReader(geLimitData, StandardCharsets.UTF_8), typeToken.getType()));
      }
      catch (e)
      {
        throw new RuntimeException(e);
      }
      finally
      {
        geLimitData.close();
      }
    }
    let builder = new ImmutableMap.Builder();
    let invertedBuilder = new ImmutableMultimap.Builder();
    for (const value_ of itemVariations.values())
    {
      let iterator = value_.iterator();
      let base = iterator.next();
      while (iterator.hasNext())
      {
        let id = iterator.next();
        builder.put(id, base);
        invertedBuilder.put(base, id);
      }
      invertedBuilder.put(base, base);
    }
    (ItemVariationMapping.INVERTED_MAPPINGS = invertedBuilder.build());
    (ItemVariationMapping.MAPPINGS = builder.build());
  }

  static map(itemId) {
    ItemVariationMapping.__clinit();
    return ItemVariationMapping.MAPPINGS.getOrDefault(itemId, itemId);
  }

  static getVariations(itemId) {
    ItemVariationMapping.__clinit();
    return ItemVariationMapping.INVERTED_MAPPINGS.asMap().getOrDefault(itemId, Collections.singletonList(itemId));
  }

}

