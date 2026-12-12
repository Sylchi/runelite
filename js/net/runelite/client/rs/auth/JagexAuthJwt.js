import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { IOException } from '../../../../../../tools/runtime/java/io/IOException.js';
import { StandardCharsets } from '../../../../../../tools/runtime/java/nio/charset/StandardCharsets.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';

export class JagexAuthJwt {
  sub;
  nickname;

  getSub() {
    return this.sub;
  }

  setSub(v) {
    this.sub = v;
  }

  getNickname() {
    return this.nickname;
  }

  setNickname(v) {
    this.nickname = v;
  }

  static __fieldAnns = {
    sub: { type: "String", anns: ["SerializedName(sub)"], ctor: () => String },
    nickname: { type: "String", anns: ["SerializedName(nickname)"], ctor: () => String },
  };

  static __clinitDone = false;
  static __clinit() {
    if (JagexAuthJwt.__clinitDone) return;
    JagexAuthJwt.__clinitDone = true;
  }

  static decode(token, gson) {
    JagexAuthJwt.__clinit();
    let parts = token.split("\\.", (-1));
    if (((parts.length != 3) || __isEmpty(parts[1])))
    {
      throw new IOException("Invalid JWT");
    }
    try {
      let payload = Base64.getUrlDecoder().decode(parts[1]);
      let jwt = gson.fromJson(new String(payload, StandardCharsets.UTF_8), (JagexAuthJwt).class);
      if ((((((jwt == null) || (jwt.sub == null)) || __isEmpty(jwt.sub)) || (jwt.nickname == null)) || __isEmpty(jwt.nickname)))
      {
        throw new IOException("JWT is missing sub or nickname");
      }
      return jwt;
    }
    catch (__e)
    {
      throw new IOException("Unable to decode JWT", e);
    }
  }

}

