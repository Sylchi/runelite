import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../java-runtime.js';
import { UnsupportedOperationException } from '../../../../../tools/runtime/java/lang/UnsupportedOperationException.js';

export class Party {
  static __ctorParams = {
    0: [],
  };

  constructor() {
  }

  static __clinitDone = false;
  static __clinit() {
    if (Party.__clinitDone) return;
    Party.__clinitDone = true;
  }

  static registerAllExtensions(registry) {
    Party.__clinit();
  }

}


export class JoinOrBuilder extends com.google.protobuf.MessageLiteOrBuilder {
  constructor() {
    super();
  }

  static __clinitDone = false;
  static __clinit() {
    if (JoinOrBuilder.__clinitDone) return;
    JoinOrBuilder.__clinitDone = true;
  }

  getPartyId() {
  }

  getMemberId() {
  }

}


export class Join extends com.google.protobuf.GeneratedMessageLite {
  static __f_PARTYID_FIELD_NUMBER_done = false;
  static get PARTYID_FIELD_NUMBER() {
    if (!Join.__f_PARTYID_FIELD_NUMBER_done) { Join.__f_PARTYID_FIELD_NUMBER_done = true; Join.__f_PARTYID_FIELD_NUMBER = 1; }
    return Join.__f_PARTYID_FIELD_NUMBER;
  }
  static set PARTYID_FIELD_NUMBER(v) { Join.__f_PARTYID_FIELD_NUMBER = v; Join.__f_PARTYID_FIELD_NUMBER_done = true; }
  partyId_;
  static __f_MEMBERID_FIELD_NUMBER_done = false;
  static get MEMBERID_FIELD_NUMBER() {
    if (!Join.__f_MEMBERID_FIELD_NUMBER_done) { Join.__f_MEMBERID_FIELD_NUMBER_done = true; Join.__f_MEMBERID_FIELD_NUMBER = 2; }
    return Join.__f_MEMBERID_FIELD_NUMBER;
  }
  static set MEMBERID_FIELD_NUMBER(v) { Join.__f_MEMBERID_FIELD_NUMBER = v; Join.__f_MEMBERID_FIELD_NUMBER_done = true; }
  memberId_;
  static __f_DEFAULT_INSTANCE;
  static get DEFAULT_INSTANCE() {
    Join.__clinit();
    return Join.__f_DEFAULT_INSTANCE;
  }
  static set DEFAULT_INSTANCE(v) { Join.__clinit(); Join.__f_DEFAULT_INSTANCE = v; }
  static __f_PARSER;
  static get PARSER() {
    Join.__clinit();
    return Join.__f_PARSER;
  }
  static set PARSER(v) { Join.__clinit(); Join.__f_PARSER = v; }

  static __ctorParams = {
    0: [],
  };

  constructor() {
    super(...arguments);
  }

  static __clinitDone = false;
  static __clinit() {
    if (Join.__clinitDone) return;
    Join.__clinitDone = true;
    let defaultInstance = new Join();
    (Join.DEFAULT_INSTANCE = defaultInstance);
    com.google.protobuf.GeneratedMessageLite.registerDefaultInstance((Join).class, defaultInstance);
  }

  getPartyId() {
    return this.partyId_;
  }

  setPartyId(value_) {
    (this.partyId_ = value_);
  }

  clearPartyId() {
    (this.partyId_ = 0);
  }

  getMemberId() {
    return this.memberId_;
  }

  setMemberId(value_) {
    (this.memberId_ = value_);
  }

  clearMemberId() {
    (this.memberId_ = 0);
  }

  static parseFrom(...__args) {
    if (__args.length === 1) {
      return Join.parseFrom$1(...__args);
      return Join.parseFrom$1(...__args);
      if (typeof __args[0] === 'number') return Join.parseFrom$1(...__args);
      return Join.parseFrom$1(...__args);
      return Join.parseFrom$1(...__args);
    }
    if (__args.length === 2) {
      return Join.parseFrom$2(...__args);
      return Join.parseFrom$2(...__args);
      if (typeof __args[0] === 'number') return Join.parseFrom$2(...__args);
      return Join.parseFrom$2(...__args);
      return Join.parseFrom$2(...__args);
    }
  }

  static parseFrom$1(data) {
    Join.__clinit();
    return com.google.protobuf.GeneratedMessageLite.parseFrom(Join.DEFAULT_INSTANCE, data);
  }

  static parseFrom$2(data, extensionRegistry) {
    Join.__clinit();
    return com.google.protobuf.GeneratedMessageLite.parseFrom(Join.DEFAULT_INSTANCE, data, extensionRegistry);
  }

  static parseFrom$1(data) {
    Join.__clinit();
    return com.google.protobuf.GeneratedMessageLite.parseFrom(Join.DEFAULT_INSTANCE, data);
  }

  static parseFrom$2(data, extensionRegistry) {
    Join.__clinit();
    return com.google.protobuf.GeneratedMessageLite.parseFrom(Join.DEFAULT_INSTANCE, data, extensionRegistry);
  }

  static parseFrom$1(data) {
    Join.__clinit();
    return com.google.protobuf.GeneratedMessageLite.parseFrom(Join.DEFAULT_INSTANCE, data);
  }

  static parseFrom$2(data, extensionRegistry) {
    Join.__clinit();
    return com.google.protobuf.GeneratedMessageLite.parseFrom(Join.DEFAULT_INSTANCE, data, extensionRegistry);
  }

  static parseFrom$1(input) {
    Join.__clinit();
    return com.google.protobuf.GeneratedMessageLite.parseFrom(Join.DEFAULT_INSTANCE, input);
  }

  static parseFrom$2(input, extensionRegistry) {
    Join.__clinit();
    return com.google.protobuf.GeneratedMessageLite.parseFrom(Join.DEFAULT_INSTANCE, input, extensionRegistry);
  }

  static parseFrom$1(input) {
    Join.__clinit();
    return com.google.protobuf.GeneratedMessageLite.parseFrom(Join.DEFAULT_INSTANCE, input);
  }

  static parseFrom$2(input, extensionRegistry) {
    Join.__clinit();
    return com.google.protobuf.GeneratedMessageLite.parseFrom(Join.DEFAULT_INSTANCE, input, extensionRegistry);
  }

  static parseDelimitedFrom(...__args) {
    if (__args.length === 1) {
      return Join.parseDelimitedFrom$1(...__args);
    }
    if (__args.length === 2) {
      return Join.parseDelimitedFrom$2(...__args);
    }
  }

  static parseDelimitedFrom$1(input) {
    Join.__clinit();
    return Join.parseDelimitedFrom(Join.DEFAULT_INSTANCE, input);
  }

  static parseDelimitedFrom$2(input, extensionRegistry) {
    Join.__clinit();
    return Join.parseDelimitedFrom(Join.DEFAULT_INSTANCE, input, extensionRegistry);
  }

  static newBuilder(...__args) {
    if (__args.length === 0) {
      return Join.newBuilder$0(...__args);
    }
    if (__args.length === 1) {
      return Join.newBuilder$1(...__args);
    }
  }

  static newBuilder$0() {
    Join.__clinit();
    return Join.DEFAULT_INSTANCE.createBuilder();
  }

  static newBuilder$1(prototype) {
    Join.__clinit();
    return Join.DEFAULT_INSTANCE.createBuilder(prototype);
  }

  dynamicMethod(method, arg0, arg1) {
    switch (method) {
      case (typeof NEW_MUTABLE_INSTANCE === 'undefined' ? null : NEW_MUTABLE_INSTANCE):
      case (typeof NEW_BUILDER === 'undefined' ? null : NEW_BUILDER):
      case (typeof BUILD_MESSAGE_INFO === 'undefined' ? null : BUILD_MESSAGE_INFO):
      case (typeof GET_DEFAULT_INSTANCE === 'undefined' ? null : GET_DEFAULT_INSTANCE):
      case (typeof GET_PARSER === 'undefined' ? null : GET_PARSER):
      case (typeof GET_MEMOIZED_IS_INITIALIZED === 'undefined' ? null : GET_MEMOIZED_IS_INITIALIZED):
      case (typeof SET_MEMOIZED_IS_INITIALIZED === 'undefined' ? null : SET_MEMOIZED_IS_INITIALIZED):
    }
    throw new UnsupportedOperationException();
  }

  static getDefaultInstance() {
    Join.__clinit();
    return Join.DEFAULT_INSTANCE;
  }

  static parser() {
    Join.__clinit();
    return Join.DEFAULT_INSTANCE.getParserForType();
  }

}


export class Builder extends com.google.protobuf.GeneratedMessageLite.Builder {
  static __ctorParams = {
    0: [],
  };

  constructor() {
    super(DEFAULT_INSTANCE);
  }

  static __clinitDone = false;
  static __clinit() {
    if (Builder.__clinitDone) return;
    Builder.__clinitDone = true;
  }

  getPartyId() {
    return instance.getPartyId();
  }

  setPartyId(value_) {
    copyOnWrite();
    instance.setPartyId(value_);
    return this;
  }

  clearPartyId() {
    copyOnWrite();
    instance.clearPartyId();
    return this;
  }

  getMemberId() {
    return instance.getMemberId();
  }

  setMemberId(value_) {
    copyOnWrite();
    instance.setMemberId(value_);
    return this;
  }

  clearMemberId() {
    copyOnWrite();
    instance.clearMemberId();
    return this;
  }

}


export class PartOrBuilder extends com.google.protobuf.MessageLiteOrBuilder {
  constructor() {
    super();
  }

  static __clinitDone = false;
  static __clinit() {
    if (PartOrBuilder.__clinitDone) return;
    PartOrBuilder.__clinitDone = true;
  }

}


export class Part extends com.google.protobuf.GeneratedMessageLite {
  static __f_DEFAULT_INSTANCE;
  static get DEFAULT_INSTANCE() {
    Part.__clinit();
    return Part.__f_DEFAULT_INSTANCE;
  }
  static set DEFAULT_INSTANCE(v) { Part.__clinit(); Part.__f_DEFAULT_INSTANCE = v; }
  static __f_PARSER;
  static get PARSER() {
    Part.__clinit();
    return Part.__f_PARSER;
  }
  static set PARSER(v) { Part.__clinit(); Part.__f_PARSER = v; }

  static __ctorParams = {
    0: [],
  };

  constructor() {
    super(...arguments);
  }

  static __clinitDone = false;
  static __clinit() {
    if (Part.__clinitDone) return;
    Part.__clinitDone = true;
    let defaultInstance = new Part();
    (Part.DEFAULT_INSTANCE = defaultInstance);
    com.google.protobuf.GeneratedMessageLite.registerDefaultInstance((Part).class, defaultInstance);
  }

  static parseFrom(...__args) {
    if (__args.length === 1) {
      return Part.parseFrom$1(...__args);
      return Part.parseFrom$1(...__args);
      if (typeof __args[0] === 'number') return Part.parseFrom$1(...__args);
      return Part.parseFrom$1(...__args);
      return Part.parseFrom$1(...__args);
    }
    if (__args.length === 2) {
      return Part.parseFrom$2(...__args);
      return Part.parseFrom$2(...__args);
      if (typeof __args[0] === 'number') return Part.parseFrom$2(...__args);
      return Part.parseFrom$2(...__args);
      return Part.parseFrom$2(...__args);
    }
  }

  static parseFrom$1(data) {
    Part.__clinit();
    return com.google.protobuf.GeneratedMessageLite.parseFrom(Part.DEFAULT_INSTANCE, data);
  }

  static parseFrom$2(data, extensionRegistry) {
    Part.__clinit();
    return com.google.protobuf.GeneratedMessageLite.parseFrom(Part.DEFAULT_INSTANCE, data, extensionRegistry);
  }

  static parseFrom$1(data) {
    Part.__clinit();
    return com.google.protobuf.GeneratedMessageLite.parseFrom(Part.DEFAULT_INSTANCE, data);
  }

  static parseFrom$2(data, extensionRegistry) {
    Part.__clinit();
    return com.google.protobuf.GeneratedMessageLite.parseFrom(Part.DEFAULT_INSTANCE, data, extensionRegistry);
  }

  static parseFrom$1(data) {
    Part.__clinit();
    return com.google.protobuf.GeneratedMessageLite.parseFrom(Part.DEFAULT_INSTANCE, data);
  }

  static parseFrom$2(data, extensionRegistry) {
    Part.__clinit();
    return com.google.protobuf.GeneratedMessageLite.parseFrom(Part.DEFAULT_INSTANCE, data, extensionRegistry);
  }

  static parseFrom$1(input) {
    Part.__clinit();
    return com.google.protobuf.GeneratedMessageLite.parseFrom(Part.DEFAULT_INSTANCE, input);
  }

  static parseFrom$2(input, extensionRegistry) {
    Part.__clinit();
    return com.google.protobuf.GeneratedMessageLite.parseFrom(Part.DEFAULT_INSTANCE, input, extensionRegistry);
  }

  static parseFrom$1(input) {
    Part.__clinit();
    return com.google.protobuf.GeneratedMessageLite.parseFrom(Part.DEFAULT_INSTANCE, input);
  }

  static parseFrom$2(input, extensionRegistry) {
    Part.__clinit();
    return com.google.protobuf.GeneratedMessageLite.parseFrom(Part.DEFAULT_INSTANCE, input, extensionRegistry);
  }

  static parseDelimitedFrom(...__args) {
    if (__args.length === 1) {
      return Part.parseDelimitedFrom$1(...__args);
    }
    if (__args.length === 2) {
      return Part.parseDelimitedFrom$2(...__args);
    }
  }

  static parseDelimitedFrom$1(input) {
    Part.__clinit();
    return Part.parseDelimitedFrom(Part.DEFAULT_INSTANCE, input);
  }

  static parseDelimitedFrom$2(input, extensionRegistry) {
    Part.__clinit();
    return Part.parseDelimitedFrom(Part.DEFAULT_INSTANCE, input, extensionRegistry);
  }

  static newBuilder(...__args) {
    if (__args.length === 0) {
      return Part.newBuilder$0(...__args);
    }
    if (__args.length === 1) {
      return Part.newBuilder$1(...__args);
    }
  }

  static newBuilder$0() {
    Part.__clinit();
    return Part.DEFAULT_INSTANCE.createBuilder();
  }

  static newBuilder$1(prototype) {
    Part.__clinit();
    return Part.DEFAULT_INSTANCE.createBuilder(prototype);
  }

  dynamicMethod(method, arg0, arg1) {
    switch (method) {
      case (typeof NEW_MUTABLE_INSTANCE === 'undefined' ? null : NEW_MUTABLE_INSTANCE):
      case (typeof NEW_BUILDER === 'undefined' ? null : NEW_BUILDER):
      case (typeof BUILD_MESSAGE_INFO === 'undefined' ? null : BUILD_MESSAGE_INFO):
      case (typeof GET_DEFAULT_INSTANCE === 'undefined' ? null : GET_DEFAULT_INSTANCE):
      case (typeof GET_PARSER === 'undefined' ? null : GET_PARSER):
      case (typeof GET_MEMOIZED_IS_INITIALIZED === 'undefined' ? null : GET_MEMOIZED_IS_INITIALIZED):
      case (typeof SET_MEMOIZED_IS_INITIALIZED === 'undefined' ? null : SET_MEMOIZED_IS_INITIALIZED):
    }
    throw new UnsupportedOperationException();
  }

  static getDefaultInstance() {
    Part.__clinit();
    return Part.DEFAULT_INSTANCE;
  }

  static parser() {
    Part.__clinit();
    return Part.DEFAULT_INSTANCE.getParserForType();
  }

}


export class Part_Builder extends com.google.protobuf.GeneratedMessageLite.Builder {
  static __ctorParams = {
    0: [],
  };

  constructor() {
    super(DEFAULT_INSTANCE);
  }

  static __clinitDone = false;
  static __clinit() {
    if (Builder.__clinitDone) return;
    Builder.__clinitDone = true;
  }

}


export class DataOrBuilder extends com.google.protobuf.MessageLiteOrBuilder {
  constructor() {
    super();
  }

  static __clinitDone = false;
  static __clinit() {
    if (DataOrBuilder.__clinitDone) return;
    DataOrBuilder.__clinitDone = true;
  }

  getType() {
  }

  getTypeBytes() {
  }

  getData() {
  }

}


export class Data extends com.google.protobuf.GeneratedMessageLite {
  static __f_TYPE_FIELD_NUMBER_done = false;
  static get TYPE_FIELD_NUMBER() {
    if (!Data.__f_TYPE_FIELD_NUMBER_done) { Data.__f_TYPE_FIELD_NUMBER_done = true; Data.__f_TYPE_FIELD_NUMBER = 2; }
    return Data.__f_TYPE_FIELD_NUMBER;
  }
  static set TYPE_FIELD_NUMBER(v) { Data.__f_TYPE_FIELD_NUMBER = v; Data.__f_TYPE_FIELD_NUMBER_done = true; }
  type_;
  static __f_DATA_FIELD_NUMBER_done = false;
  static get DATA_FIELD_NUMBER() {
    if (!Data.__f_DATA_FIELD_NUMBER_done) { Data.__f_DATA_FIELD_NUMBER_done = true; Data.__f_DATA_FIELD_NUMBER = 1; }
    return Data.__f_DATA_FIELD_NUMBER;
  }
  static set DATA_FIELD_NUMBER(v) { Data.__f_DATA_FIELD_NUMBER = v; Data.__f_DATA_FIELD_NUMBER_done = true; }
  data_;
  static __f_DEFAULT_INSTANCE;
  static get DEFAULT_INSTANCE() {
    Data.__clinit();
    return Data.__f_DEFAULT_INSTANCE;
  }
  static set DEFAULT_INSTANCE(v) { Data.__clinit(); Data.__f_DEFAULT_INSTANCE = v; }
  static __f_PARSER;
  static get PARSER() {
    Data.__clinit();
    return Data.__f_PARSER;
  }
  static set PARSER(v) { Data.__clinit(); Data.__f_PARSER = v; }

  static __ctorParams = {
    0: [],
  };

  constructor() {
    super(...arguments);
    (this.type_ = "");
    (this.data_ = com.google.protobuf.ByteString.EMPTY);
  }

  static __clinitDone = false;
  static __clinit() {
    if (Data.__clinitDone) return;
    Data.__clinitDone = true;
    let defaultInstance = new Data();
    (Data.DEFAULT_INSTANCE = defaultInstance);
    com.google.protobuf.GeneratedMessageLite.registerDefaultInstance((Data).class, defaultInstance);
  }

  getType() {
    return this.type_;
  }

  getTypeBytes() {
    return com.google.protobuf.ByteString.copyFromUtf8(this.type_);
  }

  setType(value_) {
    let valueClass = value_.getClass();
    (this.type_ = value_);
  }

  clearType() {
    (this.type_ = Data.getDefaultInstance().getType());
  }

  setTypeBytes(value_) {
    checkByteStringIsUtf8(value_);
    (this.type_ = value_.toStringUtf8());
  }

  getData() {
    return this.data_;
  }

  setData(value_) {
    let valueClass = value_.getClass();
    (this.data_ = value_);
  }

  clearData() {
    (this.data_ = Data.getDefaultInstance().getData());
  }

  static parseFrom(...__args) {
    if (__args.length === 1) {
      return Data.parseFrom$1(...__args);
      return Data.parseFrom$1(...__args);
      if (typeof __args[0] === 'number') return Data.parseFrom$1(...__args);
      return Data.parseFrom$1(...__args);
      return Data.parseFrom$1(...__args);
    }
    if (__args.length === 2) {
      return Data.parseFrom$2(...__args);
      return Data.parseFrom$2(...__args);
      if (typeof __args[0] === 'number') return Data.parseFrom$2(...__args);
      return Data.parseFrom$2(...__args);
      return Data.parseFrom$2(...__args);
    }
  }

  static parseFrom$1(data) {
    Data.__clinit();
    return com.google.protobuf.GeneratedMessageLite.parseFrom(Data.DEFAULT_INSTANCE, data);
  }

  static parseFrom$2(data, extensionRegistry) {
    Data.__clinit();
    return com.google.protobuf.GeneratedMessageLite.parseFrom(Data.DEFAULT_INSTANCE, data, extensionRegistry);
  }

  static parseFrom$1(data) {
    Data.__clinit();
    return com.google.protobuf.GeneratedMessageLite.parseFrom(Data.DEFAULT_INSTANCE, data);
  }

  static parseFrom$2(data, extensionRegistry) {
    Data.__clinit();
    return com.google.protobuf.GeneratedMessageLite.parseFrom(Data.DEFAULT_INSTANCE, data, extensionRegistry);
  }

  static parseFrom$1(data) {
    Data.__clinit();
    return com.google.protobuf.GeneratedMessageLite.parseFrom(Data.DEFAULT_INSTANCE, data);
  }

  static parseFrom$2(data, extensionRegistry) {
    Data.__clinit();
    return com.google.protobuf.GeneratedMessageLite.parseFrom(Data.DEFAULT_INSTANCE, data, extensionRegistry);
  }

  static parseFrom$1(input) {
    Data.__clinit();
    return com.google.protobuf.GeneratedMessageLite.parseFrom(Data.DEFAULT_INSTANCE, input);
  }

  static parseFrom$2(input, extensionRegistry) {
    Data.__clinit();
    return com.google.protobuf.GeneratedMessageLite.parseFrom(Data.DEFAULT_INSTANCE, input, extensionRegistry);
  }

  static parseFrom$1(input) {
    Data.__clinit();
    return com.google.protobuf.GeneratedMessageLite.parseFrom(Data.DEFAULT_INSTANCE, input);
  }

  static parseFrom$2(input, extensionRegistry) {
    Data.__clinit();
    return com.google.protobuf.GeneratedMessageLite.parseFrom(Data.DEFAULT_INSTANCE, input, extensionRegistry);
  }

  static parseDelimitedFrom(...__args) {
    if (__args.length === 1) {
      return Data.parseDelimitedFrom$1(...__args);
    }
    if (__args.length === 2) {
      return Data.parseDelimitedFrom$2(...__args);
    }
  }

  static parseDelimitedFrom$1(input) {
    Data.__clinit();
    return Data.parseDelimitedFrom(Data.DEFAULT_INSTANCE, input);
  }

  static parseDelimitedFrom$2(input, extensionRegistry) {
    Data.__clinit();
    return Data.parseDelimitedFrom(Data.DEFAULT_INSTANCE, input, extensionRegistry);
  }

  static newBuilder(...__args) {
    if (__args.length === 0) {
      return Data.newBuilder$0(...__args);
    }
    if (__args.length === 1) {
      return Data.newBuilder$1(...__args);
    }
  }

  static newBuilder$0() {
    Data.__clinit();
    return Data.DEFAULT_INSTANCE.createBuilder();
  }

  static newBuilder$1(prototype) {
    Data.__clinit();
    return Data.DEFAULT_INSTANCE.createBuilder(prototype);
  }

  dynamicMethod(method, arg0, arg1) {
    switch (method) {
      case (typeof NEW_MUTABLE_INSTANCE === 'undefined' ? null : NEW_MUTABLE_INSTANCE):
      case (typeof NEW_BUILDER === 'undefined' ? null : NEW_BUILDER):
      case (typeof BUILD_MESSAGE_INFO === 'undefined' ? null : BUILD_MESSAGE_INFO):
      case (typeof GET_DEFAULT_INSTANCE === 'undefined' ? null : GET_DEFAULT_INSTANCE):
      case (typeof GET_PARSER === 'undefined' ? null : GET_PARSER):
      case (typeof GET_MEMOIZED_IS_INITIALIZED === 'undefined' ? null : GET_MEMOIZED_IS_INITIALIZED):
      case (typeof SET_MEMOIZED_IS_INITIALIZED === 'undefined' ? null : SET_MEMOIZED_IS_INITIALIZED):
    }
    throw new UnsupportedOperationException();
  }

  static getDefaultInstance() {
    Data.__clinit();
    return Data.DEFAULT_INSTANCE;
  }

  static parser() {
    Data.__clinit();
    return Data.DEFAULT_INSTANCE.getParserForType();
  }

}


export class Data_Builder extends com.google.protobuf.GeneratedMessageLite.Builder {
  static __ctorParams = {
    0: [],
  };

  constructor() {
    super(DEFAULT_INSTANCE);
  }

  static __clinitDone = false;
  static __clinit() {
    if (Builder.__clinitDone) return;
    Builder.__clinitDone = true;
  }

  getType() {
    return instance.getType();
  }

  getTypeBytes() {
    return instance.getTypeBytes();
  }

  setType(value_) {
    copyOnWrite();
    instance.setType(value_);
    return this;
  }

  clearType() {
    copyOnWrite();
    instance.clearType();
    return this;
  }

  setTypeBytes(value_) {
    copyOnWrite();
    instance.setTypeBytes(value_);
    return this;
  }

  getData() {
    return instance.getData();
  }

  setData(value_) {
    copyOnWrite();
    instance.setData(value_);
    return this;
  }

  clearData() {
    copyOnWrite();
    instance.clearData();
    return this;
  }

}


export class C2SOrBuilder extends com.google.protobuf.MessageLiteOrBuilder {
  constructor() {
    super();
  }

  static __clinitDone = false;
  static __clinit() {
    if (C2SOrBuilder.__clinitDone) return;
    C2SOrBuilder.__clinitDone = true;
  }

  hasJoin() {
  }

  getJoin() {
  }

  hasPart() {
  }

  getPart() {
  }

  hasData() {
  }

  getData() {
  }

  getMsgCase() {
  }

}


export class C2S extends com.google.protobuf.GeneratedMessageLite {
  msgCase_ = 0;
  msg_;
  static __f_JOIN_FIELD_NUMBER_done = false;
  static get JOIN_FIELD_NUMBER() {
    if (!C2S.__f_JOIN_FIELD_NUMBER_done) { C2S.__f_JOIN_FIELD_NUMBER_done = true; C2S.__f_JOIN_FIELD_NUMBER = 1; }
    return C2S.__f_JOIN_FIELD_NUMBER;
  }
  static set JOIN_FIELD_NUMBER(v) { C2S.__f_JOIN_FIELD_NUMBER = v; C2S.__f_JOIN_FIELD_NUMBER_done = true; }
  static __f_PART_FIELD_NUMBER_done = false;
  static get PART_FIELD_NUMBER() {
    if (!C2S.__f_PART_FIELD_NUMBER_done) { C2S.__f_PART_FIELD_NUMBER_done = true; C2S.__f_PART_FIELD_NUMBER = 2; }
    return C2S.__f_PART_FIELD_NUMBER;
  }
  static set PART_FIELD_NUMBER(v) { C2S.__f_PART_FIELD_NUMBER = v; C2S.__f_PART_FIELD_NUMBER_done = true; }
  static __f_DATA_FIELD_NUMBER_done = false;
  static get DATA_FIELD_NUMBER() {
    if (!C2S.__f_DATA_FIELD_NUMBER_done) { C2S.__f_DATA_FIELD_NUMBER_done = true; C2S.__f_DATA_FIELD_NUMBER = 3; }
    return C2S.__f_DATA_FIELD_NUMBER;
  }
  static set DATA_FIELD_NUMBER(v) { C2S.__f_DATA_FIELD_NUMBER = v; C2S.__f_DATA_FIELD_NUMBER_done = true; }
  static __f_DEFAULT_INSTANCE;
  static get DEFAULT_INSTANCE() {
    C2S.__clinit();
    return C2S.__f_DEFAULT_INSTANCE;
  }
  static set DEFAULT_INSTANCE(v) { C2S.__clinit(); C2S.__f_DEFAULT_INSTANCE = v; }
  static __f_PARSER;
  static get PARSER() {
    C2S.__clinit();
    return C2S.__f_PARSER;
  }
  static set PARSER(v) { C2S.__clinit(); C2S.__f_PARSER = v; }

  static __ctorParams = {
    0: [],
  };

  constructor() {
    super(...arguments);
  }

  static __clinitDone = false;
  static __clinit() {
    if (C2S.__clinitDone) return;
    C2S.__clinitDone = true;
    let defaultInstance = new C2S();
    (C2S.DEFAULT_INSTANCE = defaultInstance);
    com.google.protobuf.GeneratedMessageLite.registerDefaultInstance((C2S).class, defaultInstance);
  }

  getMsgCase() {
    return MsgCase.forNumber(this.msgCase_);
  }

  clearMsg() {
    (this.msgCase_ = 0);
    (this.msg_ = null);
  }

  hasJoin() {
    return (this.msgCase_ == 1);
  }

  getJoin() {
    if ((this.msgCase_ == 1))
    {
      return this.msg_;
    }
    return net.runelite.client.party.Party.Join.getDefaultInstance();
  }

  setJoin(value_) {
    value_.getClass();
    (this.msg_ = value_);
    (this.msgCase_ = 1);
  }

  mergeJoin(value_) {
    value_.getClass();
    if (((this.msgCase_ == 1) && (this.msg_ != net.runelite.client.party.Party.Join.getDefaultInstance())))
    {
      (this.msg_ = net.runelite.client.party.Party.Join.newBuilder(this.msg_).mergeFrom(value_).buildPartial());
    }
    else
    {
      (this.msg_ = value_);
    }
    (this.msgCase_ = 1);
  }

  clearJoin() {
    if ((this.msgCase_ == 1))
    {
      (this.msgCase_ = 0);
      (this.msg_ = null);
    }
  }

  hasPart() {
    return (this.msgCase_ == 2);
  }

  getPart() {
    if ((this.msgCase_ == 2))
    {
      return this.msg_;
    }
    return net.runelite.client.party.Party.Part.getDefaultInstance();
  }

  setPart(value_) {
    value_.getClass();
    (this.msg_ = value_);
    (this.msgCase_ = 2);
  }

  mergePart(value_) {
    value_.getClass();
    if (((this.msgCase_ == 2) && (this.msg_ != net.runelite.client.party.Party.Part.getDefaultInstance())))
    {
      (this.msg_ = net.runelite.client.party.Party.Part.newBuilder(this.msg_).mergeFrom(value_).buildPartial());
    }
    else
    {
      (this.msg_ = value_);
    }
    (this.msgCase_ = 2);
  }

  clearPart() {
    if ((this.msgCase_ == 2))
    {
      (this.msgCase_ = 0);
      (this.msg_ = null);
    }
  }

  hasData() {
    return (this.msgCase_ == 3);
  }

  getData() {
    if ((this.msgCase_ == 3))
    {
      return this.msg_;
    }
    return net.runelite.client.party.Party.Data.getDefaultInstance();
  }

  setData(value_) {
    value_.getClass();
    (this.msg_ = value_);
    (this.msgCase_ = 3);
  }

  mergeData(value_) {
    value_.getClass();
    if (((this.msgCase_ == 3) && (this.msg_ != net.runelite.client.party.Party.Data.getDefaultInstance())))
    {
      (this.msg_ = net.runelite.client.party.Party.Data.newBuilder(this.msg_).mergeFrom(value_).buildPartial());
    }
    else
    {
      (this.msg_ = value_);
    }
    (this.msgCase_ = 3);
  }

  clearData() {
    if ((this.msgCase_ == 3))
    {
      (this.msgCase_ = 0);
      (this.msg_ = null);
    }
  }

  static parseFrom(...__args) {
    if (__args.length === 1) {
      return C2S.parseFrom$1(...__args);
      return C2S.parseFrom$1(...__args);
      if (typeof __args[0] === 'number') return C2S.parseFrom$1(...__args);
      return C2S.parseFrom$1(...__args);
      return C2S.parseFrom$1(...__args);
    }
    if (__args.length === 2) {
      return C2S.parseFrom$2(...__args);
      return C2S.parseFrom$2(...__args);
      if (typeof __args[0] === 'number') return C2S.parseFrom$2(...__args);
      return C2S.parseFrom$2(...__args);
      return C2S.parseFrom$2(...__args);
    }
  }

  static parseFrom$1(data) {
    C2S.__clinit();
    return com.google.protobuf.GeneratedMessageLite.parseFrom(C2S.DEFAULT_INSTANCE, data);
  }

  static parseFrom$2(data, extensionRegistry) {
    C2S.__clinit();
    return com.google.protobuf.GeneratedMessageLite.parseFrom(C2S.DEFAULT_INSTANCE, data, extensionRegistry);
  }

  static parseFrom$1(data) {
    C2S.__clinit();
    return com.google.protobuf.GeneratedMessageLite.parseFrom(C2S.DEFAULT_INSTANCE, data);
  }

  static parseFrom$2(data, extensionRegistry) {
    C2S.__clinit();
    return com.google.protobuf.GeneratedMessageLite.parseFrom(C2S.DEFAULT_INSTANCE, data, extensionRegistry);
  }

  static parseFrom$1(data) {
    C2S.__clinit();
    return com.google.protobuf.GeneratedMessageLite.parseFrom(C2S.DEFAULT_INSTANCE, data);
  }

  static parseFrom$2(data, extensionRegistry) {
    C2S.__clinit();
    return com.google.protobuf.GeneratedMessageLite.parseFrom(C2S.DEFAULT_INSTANCE, data, extensionRegistry);
  }

  static parseFrom$1(input) {
    C2S.__clinit();
    return com.google.protobuf.GeneratedMessageLite.parseFrom(C2S.DEFAULT_INSTANCE, input);
  }

  static parseFrom$2(input, extensionRegistry) {
    C2S.__clinit();
    return com.google.protobuf.GeneratedMessageLite.parseFrom(C2S.DEFAULT_INSTANCE, input, extensionRegistry);
  }

  static parseFrom$1(input) {
    C2S.__clinit();
    return com.google.protobuf.GeneratedMessageLite.parseFrom(C2S.DEFAULT_INSTANCE, input);
  }

  static parseFrom$2(input, extensionRegistry) {
    C2S.__clinit();
    return com.google.protobuf.GeneratedMessageLite.parseFrom(C2S.DEFAULT_INSTANCE, input, extensionRegistry);
  }

  static parseDelimitedFrom(...__args) {
    if (__args.length === 1) {
      return C2S.parseDelimitedFrom$1(...__args);
    }
    if (__args.length === 2) {
      return C2S.parseDelimitedFrom$2(...__args);
    }
  }

  static parseDelimitedFrom$1(input) {
    C2S.__clinit();
    return C2S.parseDelimitedFrom(C2S.DEFAULT_INSTANCE, input);
  }

  static parseDelimitedFrom$2(input, extensionRegistry) {
    C2S.__clinit();
    return C2S.parseDelimitedFrom(C2S.DEFAULT_INSTANCE, input, extensionRegistry);
  }

  static newBuilder(...__args) {
    if (__args.length === 0) {
      return C2S.newBuilder$0(...__args);
    }
    if (__args.length === 1) {
      return C2S.newBuilder$1(...__args);
    }
  }

  static newBuilder$0() {
    C2S.__clinit();
    return C2S.DEFAULT_INSTANCE.createBuilder();
  }

  static newBuilder$1(prototype) {
    C2S.__clinit();
    return C2S.DEFAULT_INSTANCE.createBuilder(prototype);
  }

  dynamicMethod(method, arg0, arg1) {
    switch (method) {
      case (typeof NEW_MUTABLE_INSTANCE === 'undefined' ? null : NEW_MUTABLE_INSTANCE):
      case (typeof NEW_BUILDER === 'undefined' ? null : NEW_BUILDER):
      case (typeof BUILD_MESSAGE_INFO === 'undefined' ? null : BUILD_MESSAGE_INFO):
      case (typeof GET_DEFAULT_INSTANCE === 'undefined' ? null : GET_DEFAULT_INSTANCE):
      case (typeof GET_PARSER === 'undefined' ? null : GET_PARSER):
      case (typeof GET_MEMOIZED_IS_INITIALIZED === 'undefined' ? null : GET_MEMOIZED_IS_INITIALIZED):
      case (typeof SET_MEMOIZED_IS_INITIALIZED === 'undefined' ? null : SET_MEMOIZED_IS_INITIALIZED):
    }
    throw new UnsupportedOperationException();
  }

  static getDefaultInstance() {
    C2S.__clinit();
    return C2S.DEFAULT_INSTANCE;
  }

  static parser() {
    C2S.__clinit();
    return C2S.DEFAULT_INSTANCE.getParserForType();
  }

}


export class MsgCase {
  static JOIN = Object.assign(new MsgCase(), { __enumName: "JOIN" });
  static PART = Object.assign(new MsgCase(), { __enumName: "PART" });
  static DATA = Object.assign(new MsgCase(), { __enumName: "DATA" });
  static MSG_NOT_SET = Object.assign(new MsgCase(), { __enumName: "MSG_NOT_SET" });
  name() { return this.__enumName; }
  static values() { return [MsgCase.JOIN, MsgCase.PART, MsgCase.DATA, MsgCase.MSG_NOT_SET]; }

  value_ = 0;

  static __ctorParams = {
    1: [{ type: "int" }],
  };

  constructor(value_) {
    (this.value_ = value_);
  }

  static __clinitDone = false;
  static __clinit() {
    if (MsgCase.__clinitDone) return;
    MsgCase.__clinitDone = true;
  }

  static valueOf(value_) {
    MsgCase.__clinit();
    return MsgCase.forNumber(value_);
  }

  static forNumber(value_) {
    MsgCase.__clinit();
    switch (value_) {
      case 1:
      case 2:
      case 3:
      case 0:
      default:
    }
  }

  getNumber() {
    return this.value_;
  }

}


export class C2S_Builder extends com.google.protobuf.GeneratedMessageLite.Builder {
  static __ctorParams = {
    0: [],
  };

  constructor() {
    super(DEFAULT_INSTANCE);
  }

  static __clinitDone = false;
  static __clinit() {
    if (Builder.__clinitDone) return;
    Builder.__clinitDone = true;
  }

  getMsgCase() {
    return instance.getMsgCase();
  }

  clearMsg() {
    copyOnWrite();
    instance.clearMsg();
    return this;
  }

  hasJoin() {
    return instance.hasJoin();
  }

  getJoin() {
    return instance.getJoin();
  }

  setJoin(...__args) {
    if (__args.length === 1) {
      return this.setJoin$1(...__args);
      return this.setJoin$1(...__args);
    }
  }

  setJoin$1(value_) {
    copyOnWrite();
    instance.setJoin(value_);
    return this;
  }

  setJoin$1(builderForValue) {
    copyOnWrite();
    instance.setJoin(builderForValue.build());
    return this;
  }

  mergeJoin(value_) {
    copyOnWrite();
    instance.mergeJoin(value_);
    return this;
  }

  clearJoin() {
    copyOnWrite();
    instance.clearJoin();
    return this;
  }

  hasPart() {
    return instance.hasPart();
  }

  getPart() {
    return instance.getPart();
  }

  setPart(...__args) {
    if (__args.length === 1) {
      return this.setPart$1(...__args);
      return this.setPart$1(...__args);
    }
  }

  setPart$1(value_) {
    copyOnWrite();
    instance.setPart(value_);
    return this;
  }

  setPart$1(builderForValue) {
    copyOnWrite();
    instance.setPart(builderForValue.build());
    return this;
  }

  mergePart(value_) {
    copyOnWrite();
    instance.mergePart(value_);
    return this;
  }

  clearPart() {
    copyOnWrite();
    instance.clearPart();
    return this;
  }

  hasData() {
    return instance.hasData();
  }

  getData() {
    return instance.getData();
  }

  setData(...__args) {
    if (__args.length === 1) {
      return this.setData$1(...__args);
      return this.setData$1(...__args);
    }
  }

  setData$1(value_) {
    copyOnWrite();
    instance.setData(value_);
    return this;
  }

  setData$1(builderForValue) {
    copyOnWrite();
    instance.setData(builderForValue.build());
    return this;
  }

  mergeData(value_) {
    copyOnWrite();
    instance.mergeData(value_);
    return this;
  }

  clearData() {
    copyOnWrite();
    instance.clearData();
    return this;
  }

}


export class UserJoinOrBuilder extends com.google.protobuf.MessageLiteOrBuilder {
  constructor() {
    super();
  }

  static __clinitDone = false;
  static __clinit() {
    if (UserJoinOrBuilder.__clinitDone) return;
    UserJoinOrBuilder.__clinitDone = true;
  }

  getPartyId() {
  }

  getMemberId() {
  }

}


export class UserJoin extends com.google.protobuf.GeneratedMessageLite {
  static __f_PARTYID_FIELD_NUMBER_done = false;
  static get PARTYID_FIELD_NUMBER() {
    if (!UserJoin.__f_PARTYID_FIELD_NUMBER_done) { UserJoin.__f_PARTYID_FIELD_NUMBER_done = true; UserJoin.__f_PARTYID_FIELD_NUMBER = 1; }
    return UserJoin.__f_PARTYID_FIELD_NUMBER;
  }
  static set PARTYID_FIELD_NUMBER(v) { UserJoin.__f_PARTYID_FIELD_NUMBER = v; UserJoin.__f_PARTYID_FIELD_NUMBER_done = true; }
  partyId_;
  static __f_MEMBERID_FIELD_NUMBER_done = false;
  static get MEMBERID_FIELD_NUMBER() {
    if (!UserJoin.__f_MEMBERID_FIELD_NUMBER_done) { UserJoin.__f_MEMBERID_FIELD_NUMBER_done = true; UserJoin.__f_MEMBERID_FIELD_NUMBER = 2; }
    return UserJoin.__f_MEMBERID_FIELD_NUMBER;
  }
  static set MEMBERID_FIELD_NUMBER(v) { UserJoin.__f_MEMBERID_FIELD_NUMBER = v; UserJoin.__f_MEMBERID_FIELD_NUMBER_done = true; }
  memberId_;
  static __f_DEFAULT_INSTANCE;
  static get DEFAULT_INSTANCE() {
    UserJoin.__clinit();
    return UserJoin.__f_DEFAULT_INSTANCE;
  }
  static set DEFAULT_INSTANCE(v) { UserJoin.__clinit(); UserJoin.__f_DEFAULT_INSTANCE = v; }
  static __f_PARSER;
  static get PARSER() {
    UserJoin.__clinit();
    return UserJoin.__f_PARSER;
  }
  static set PARSER(v) { UserJoin.__clinit(); UserJoin.__f_PARSER = v; }

  static __ctorParams = {
    0: [],
  };

  constructor() {
    super(...arguments);
  }

  static __clinitDone = false;
  static __clinit() {
    if (UserJoin.__clinitDone) return;
    UserJoin.__clinitDone = true;
    let defaultInstance = new UserJoin();
    (UserJoin.DEFAULT_INSTANCE = defaultInstance);
    com.google.protobuf.GeneratedMessageLite.registerDefaultInstance((UserJoin).class, defaultInstance);
  }

  getPartyId() {
    return this.partyId_;
  }

  setPartyId(value_) {
    (this.partyId_ = value_);
  }

  clearPartyId() {
    (this.partyId_ = 0);
  }

  getMemberId() {
    return this.memberId_;
  }

  setMemberId(value_) {
    (this.memberId_ = value_);
  }

  clearMemberId() {
    (this.memberId_ = 0);
  }

  static parseFrom(...__args) {
    if (__args.length === 1) {
      return UserJoin.parseFrom$1(...__args);
      return UserJoin.parseFrom$1(...__args);
      if (typeof __args[0] === 'number') return UserJoin.parseFrom$1(...__args);
      return UserJoin.parseFrom$1(...__args);
      return UserJoin.parseFrom$1(...__args);
    }
    if (__args.length === 2) {
      return UserJoin.parseFrom$2(...__args);
      return UserJoin.parseFrom$2(...__args);
      if (typeof __args[0] === 'number') return UserJoin.parseFrom$2(...__args);
      return UserJoin.parseFrom$2(...__args);
      return UserJoin.parseFrom$2(...__args);
    }
  }

  static parseFrom$1(data) {
    UserJoin.__clinit();
    return com.google.protobuf.GeneratedMessageLite.parseFrom(UserJoin.DEFAULT_INSTANCE, data);
  }

  static parseFrom$2(data, extensionRegistry) {
    UserJoin.__clinit();
    return com.google.protobuf.GeneratedMessageLite.parseFrom(UserJoin.DEFAULT_INSTANCE, data, extensionRegistry);
  }

  static parseFrom$1(data) {
    UserJoin.__clinit();
    return com.google.protobuf.GeneratedMessageLite.parseFrom(UserJoin.DEFAULT_INSTANCE, data);
  }

  static parseFrom$2(data, extensionRegistry) {
    UserJoin.__clinit();
    return com.google.protobuf.GeneratedMessageLite.parseFrom(UserJoin.DEFAULT_INSTANCE, data, extensionRegistry);
  }

  static parseFrom$1(data) {
    UserJoin.__clinit();
    return com.google.protobuf.GeneratedMessageLite.parseFrom(UserJoin.DEFAULT_INSTANCE, data);
  }

  static parseFrom$2(data, extensionRegistry) {
    UserJoin.__clinit();
    return com.google.protobuf.GeneratedMessageLite.parseFrom(UserJoin.DEFAULT_INSTANCE, data, extensionRegistry);
  }

  static parseFrom$1(input) {
    UserJoin.__clinit();
    return com.google.protobuf.GeneratedMessageLite.parseFrom(UserJoin.DEFAULT_INSTANCE, input);
  }

  static parseFrom$2(input, extensionRegistry) {
    UserJoin.__clinit();
    return com.google.protobuf.GeneratedMessageLite.parseFrom(UserJoin.DEFAULT_INSTANCE, input, extensionRegistry);
  }

  static parseFrom$1(input) {
    UserJoin.__clinit();
    return com.google.protobuf.GeneratedMessageLite.parseFrom(UserJoin.DEFAULT_INSTANCE, input);
  }

  static parseFrom$2(input, extensionRegistry) {
    UserJoin.__clinit();
    return com.google.protobuf.GeneratedMessageLite.parseFrom(UserJoin.DEFAULT_INSTANCE, input, extensionRegistry);
  }

  static parseDelimitedFrom(...__args) {
    if (__args.length === 1) {
      return UserJoin.parseDelimitedFrom$1(...__args);
    }
    if (__args.length === 2) {
      return UserJoin.parseDelimitedFrom$2(...__args);
    }
  }

  static parseDelimitedFrom$1(input) {
    UserJoin.__clinit();
    return UserJoin.parseDelimitedFrom(UserJoin.DEFAULT_INSTANCE, input);
  }

  static parseDelimitedFrom$2(input, extensionRegistry) {
    UserJoin.__clinit();
    return UserJoin.parseDelimitedFrom(UserJoin.DEFAULT_INSTANCE, input, extensionRegistry);
  }

  static newBuilder(...__args) {
    if (__args.length === 0) {
      return UserJoin.newBuilder$0(...__args);
    }
    if (__args.length === 1) {
      return UserJoin.newBuilder$1(...__args);
    }
  }

  static newBuilder$0() {
    UserJoin.__clinit();
    return UserJoin.DEFAULT_INSTANCE.createBuilder();
  }

  static newBuilder$1(prototype) {
    UserJoin.__clinit();
    return UserJoin.DEFAULT_INSTANCE.createBuilder(prototype);
  }

  dynamicMethod(method, arg0, arg1) {
    switch (method) {
      case (typeof NEW_MUTABLE_INSTANCE === 'undefined' ? null : NEW_MUTABLE_INSTANCE):
      case (typeof NEW_BUILDER === 'undefined' ? null : NEW_BUILDER):
      case (typeof BUILD_MESSAGE_INFO === 'undefined' ? null : BUILD_MESSAGE_INFO):
      case (typeof GET_DEFAULT_INSTANCE === 'undefined' ? null : GET_DEFAULT_INSTANCE):
      case (typeof GET_PARSER === 'undefined' ? null : GET_PARSER):
      case (typeof GET_MEMOIZED_IS_INITIALIZED === 'undefined' ? null : GET_MEMOIZED_IS_INITIALIZED):
      case (typeof SET_MEMOIZED_IS_INITIALIZED === 'undefined' ? null : SET_MEMOIZED_IS_INITIALIZED):
    }
    throw new UnsupportedOperationException();
  }

  static getDefaultInstance() {
    UserJoin.__clinit();
    return UserJoin.DEFAULT_INSTANCE;
  }

  static parser() {
    UserJoin.__clinit();
    return UserJoin.DEFAULT_INSTANCE.getParserForType();
  }

}


export class UserJoin_Builder extends com.google.protobuf.GeneratedMessageLite.Builder {
  static __ctorParams = {
    0: [],
  };

  constructor() {
    super(DEFAULT_INSTANCE);
  }

  static __clinitDone = false;
  static __clinit() {
    if (Builder.__clinitDone) return;
    Builder.__clinitDone = true;
  }

  getPartyId() {
    return instance.getPartyId();
  }

  setPartyId(value_) {
    copyOnWrite();
    instance.setPartyId(value_);
    return this;
  }

  clearPartyId() {
    copyOnWrite();
    instance.clearPartyId();
    return this;
  }

  getMemberId() {
    return instance.getMemberId();
  }

  setMemberId(value_) {
    copyOnWrite();
    instance.setMemberId(value_);
    return this;
  }

  clearMemberId() {
    copyOnWrite();
    instance.clearMemberId();
    return this;
  }

}


export class UserPartOrBuilder extends com.google.protobuf.MessageLiteOrBuilder {
  constructor() {
    super();
  }

  static __clinitDone = false;
  static __clinit() {
    if (UserPartOrBuilder.__clinitDone) return;
    UserPartOrBuilder.__clinitDone = true;
  }

  getPartyId() {
  }

  getMemberId() {
  }

}


export class UserPart extends com.google.protobuf.GeneratedMessageLite {
  static __f_PARTYID_FIELD_NUMBER_done = false;
  static get PARTYID_FIELD_NUMBER() {
    if (!UserPart.__f_PARTYID_FIELD_NUMBER_done) { UserPart.__f_PARTYID_FIELD_NUMBER_done = true; UserPart.__f_PARTYID_FIELD_NUMBER = 1; }
    return UserPart.__f_PARTYID_FIELD_NUMBER;
  }
  static set PARTYID_FIELD_NUMBER(v) { UserPart.__f_PARTYID_FIELD_NUMBER = v; UserPart.__f_PARTYID_FIELD_NUMBER_done = true; }
  partyId_;
  static __f_MEMBERID_FIELD_NUMBER_done = false;
  static get MEMBERID_FIELD_NUMBER() {
    if (!UserPart.__f_MEMBERID_FIELD_NUMBER_done) { UserPart.__f_MEMBERID_FIELD_NUMBER_done = true; UserPart.__f_MEMBERID_FIELD_NUMBER = 2; }
    return UserPart.__f_MEMBERID_FIELD_NUMBER;
  }
  static set MEMBERID_FIELD_NUMBER(v) { UserPart.__f_MEMBERID_FIELD_NUMBER = v; UserPart.__f_MEMBERID_FIELD_NUMBER_done = true; }
  memberId_;
  static __f_DEFAULT_INSTANCE;
  static get DEFAULT_INSTANCE() {
    UserPart.__clinit();
    return UserPart.__f_DEFAULT_INSTANCE;
  }
  static set DEFAULT_INSTANCE(v) { UserPart.__clinit(); UserPart.__f_DEFAULT_INSTANCE = v; }
  static __f_PARSER;
  static get PARSER() {
    UserPart.__clinit();
    return UserPart.__f_PARSER;
  }
  static set PARSER(v) { UserPart.__clinit(); UserPart.__f_PARSER = v; }

  static __ctorParams = {
    0: [],
  };

  constructor() {
    super(...arguments);
  }

  static __clinitDone = false;
  static __clinit() {
    if (UserPart.__clinitDone) return;
    UserPart.__clinitDone = true;
    let defaultInstance = new UserPart();
    (UserPart.DEFAULT_INSTANCE = defaultInstance);
    com.google.protobuf.GeneratedMessageLite.registerDefaultInstance((UserPart).class, defaultInstance);
  }

  getPartyId() {
    return this.partyId_;
  }

  setPartyId(value_) {
    (this.partyId_ = value_);
  }

  clearPartyId() {
    (this.partyId_ = 0);
  }

  getMemberId() {
    return this.memberId_;
  }

  setMemberId(value_) {
    (this.memberId_ = value_);
  }

  clearMemberId() {
    (this.memberId_ = 0);
  }

  static parseFrom(...__args) {
    if (__args.length === 1) {
      return UserPart.parseFrom$1(...__args);
      return UserPart.parseFrom$1(...__args);
      if (typeof __args[0] === 'number') return UserPart.parseFrom$1(...__args);
      return UserPart.parseFrom$1(...__args);
      return UserPart.parseFrom$1(...__args);
    }
    if (__args.length === 2) {
      return UserPart.parseFrom$2(...__args);
      return UserPart.parseFrom$2(...__args);
      if (typeof __args[0] === 'number') return UserPart.parseFrom$2(...__args);
      return UserPart.parseFrom$2(...__args);
      return UserPart.parseFrom$2(...__args);
    }
  }

  static parseFrom$1(data) {
    UserPart.__clinit();
    return com.google.protobuf.GeneratedMessageLite.parseFrom(UserPart.DEFAULT_INSTANCE, data);
  }

  static parseFrom$2(data, extensionRegistry) {
    UserPart.__clinit();
    return com.google.protobuf.GeneratedMessageLite.parseFrom(UserPart.DEFAULT_INSTANCE, data, extensionRegistry);
  }

  static parseFrom$1(data) {
    UserPart.__clinit();
    return com.google.protobuf.GeneratedMessageLite.parseFrom(UserPart.DEFAULT_INSTANCE, data);
  }

  static parseFrom$2(data, extensionRegistry) {
    UserPart.__clinit();
    return com.google.protobuf.GeneratedMessageLite.parseFrom(UserPart.DEFAULT_INSTANCE, data, extensionRegistry);
  }

  static parseFrom$1(data) {
    UserPart.__clinit();
    return com.google.protobuf.GeneratedMessageLite.parseFrom(UserPart.DEFAULT_INSTANCE, data);
  }

  static parseFrom$2(data, extensionRegistry) {
    UserPart.__clinit();
    return com.google.protobuf.GeneratedMessageLite.parseFrom(UserPart.DEFAULT_INSTANCE, data, extensionRegistry);
  }

  static parseFrom$1(input) {
    UserPart.__clinit();
    return com.google.protobuf.GeneratedMessageLite.parseFrom(UserPart.DEFAULT_INSTANCE, input);
  }

  static parseFrom$2(input, extensionRegistry) {
    UserPart.__clinit();
    return com.google.protobuf.GeneratedMessageLite.parseFrom(UserPart.DEFAULT_INSTANCE, input, extensionRegistry);
  }

  static parseFrom$1(input) {
    UserPart.__clinit();
    return com.google.protobuf.GeneratedMessageLite.parseFrom(UserPart.DEFAULT_INSTANCE, input);
  }

  static parseFrom$2(input, extensionRegistry) {
    UserPart.__clinit();
    return com.google.protobuf.GeneratedMessageLite.parseFrom(UserPart.DEFAULT_INSTANCE, input, extensionRegistry);
  }

  static parseDelimitedFrom(...__args) {
    if (__args.length === 1) {
      return UserPart.parseDelimitedFrom$1(...__args);
    }
    if (__args.length === 2) {
      return UserPart.parseDelimitedFrom$2(...__args);
    }
  }

  static parseDelimitedFrom$1(input) {
    UserPart.__clinit();
    return UserPart.parseDelimitedFrom(UserPart.DEFAULT_INSTANCE, input);
  }

  static parseDelimitedFrom$2(input, extensionRegistry) {
    UserPart.__clinit();
    return UserPart.parseDelimitedFrom(UserPart.DEFAULT_INSTANCE, input, extensionRegistry);
  }

  static newBuilder(...__args) {
    if (__args.length === 0) {
      return UserPart.newBuilder$0(...__args);
    }
    if (__args.length === 1) {
      return UserPart.newBuilder$1(...__args);
    }
  }

  static newBuilder$0() {
    UserPart.__clinit();
    return UserPart.DEFAULT_INSTANCE.createBuilder();
  }

  static newBuilder$1(prototype) {
    UserPart.__clinit();
    return UserPart.DEFAULT_INSTANCE.createBuilder(prototype);
  }

  dynamicMethod(method, arg0, arg1) {
    switch (method) {
      case (typeof NEW_MUTABLE_INSTANCE === 'undefined' ? null : NEW_MUTABLE_INSTANCE):
      case (typeof NEW_BUILDER === 'undefined' ? null : NEW_BUILDER):
      case (typeof BUILD_MESSAGE_INFO === 'undefined' ? null : BUILD_MESSAGE_INFO):
      case (typeof GET_DEFAULT_INSTANCE === 'undefined' ? null : GET_DEFAULT_INSTANCE):
      case (typeof GET_PARSER === 'undefined' ? null : GET_PARSER):
      case (typeof GET_MEMOIZED_IS_INITIALIZED === 'undefined' ? null : GET_MEMOIZED_IS_INITIALIZED):
      case (typeof SET_MEMOIZED_IS_INITIALIZED === 'undefined' ? null : SET_MEMOIZED_IS_INITIALIZED):
    }
    throw new UnsupportedOperationException();
  }

  static getDefaultInstance() {
    UserPart.__clinit();
    return UserPart.DEFAULT_INSTANCE;
  }

  static parser() {
    UserPart.__clinit();
    return UserPart.DEFAULT_INSTANCE.getParserForType();
  }

}


export class UserPart_Builder extends com.google.protobuf.GeneratedMessageLite.Builder {
  static __ctorParams = {
    0: [],
  };

  constructor() {
    super(DEFAULT_INSTANCE);
  }

  static __clinitDone = false;
  static __clinit() {
    if (Builder.__clinitDone) return;
    Builder.__clinitDone = true;
  }

  getPartyId() {
    return instance.getPartyId();
  }

  setPartyId(value_) {
    copyOnWrite();
    instance.setPartyId(value_);
    return this;
  }

  clearPartyId() {
    copyOnWrite();
    instance.clearPartyId();
    return this;
  }

  getMemberId() {
    return instance.getMemberId();
  }

  setMemberId(value_) {
    copyOnWrite();
    instance.setMemberId(value_);
    return this;
  }

  clearMemberId() {
    copyOnWrite();
    instance.clearMemberId();
    return this;
  }

}


export class PartyDataOrBuilder extends com.google.protobuf.MessageLiteOrBuilder {
  constructor() {
    super();
  }

  static __clinitDone = false;
  static __clinit() {
    if (PartyDataOrBuilder.__clinitDone) return;
    PartyDataOrBuilder.__clinitDone = true;
  }

  getPartyId() {
  }

  getMemberId() {
  }

  getType() {
  }

  getTypeBytes() {
  }

  getData() {
  }

}


export class PartyData extends com.google.protobuf.GeneratedMessageLite {
  static __f_PARTYID_FIELD_NUMBER_done = false;
  static get PARTYID_FIELD_NUMBER() {
    if (!PartyData.__f_PARTYID_FIELD_NUMBER_done) { PartyData.__f_PARTYID_FIELD_NUMBER_done = true; PartyData.__f_PARTYID_FIELD_NUMBER = 1; }
    return PartyData.__f_PARTYID_FIELD_NUMBER;
  }
  static set PARTYID_FIELD_NUMBER(v) { PartyData.__f_PARTYID_FIELD_NUMBER = v; PartyData.__f_PARTYID_FIELD_NUMBER_done = true; }
  partyId_;
  static __f_MEMBERID_FIELD_NUMBER_done = false;
  static get MEMBERID_FIELD_NUMBER() {
    if (!PartyData.__f_MEMBERID_FIELD_NUMBER_done) { PartyData.__f_MEMBERID_FIELD_NUMBER_done = true; PartyData.__f_MEMBERID_FIELD_NUMBER = 2; }
    return PartyData.__f_MEMBERID_FIELD_NUMBER;
  }
  static set MEMBERID_FIELD_NUMBER(v) { PartyData.__f_MEMBERID_FIELD_NUMBER = v; PartyData.__f_MEMBERID_FIELD_NUMBER_done = true; }
  memberId_;
  static __f_TYPE_FIELD_NUMBER_done = false;
  static get TYPE_FIELD_NUMBER() {
    if (!PartyData.__f_TYPE_FIELD_NUMBER_done) { PartyData.__f_TYPE_FIELD_NUMBER_done = true; PartyData.__f_TYPE_FIELD_NUMBER = 4; }
    return PartyData.__f_TYPE_FIELD_NUMBER;
  }
  static set TYPE_FIELD_NUMBER(v) { PartyData.__f_TYPE_FIELD_NUMBER = v; PartyData.__f_TYPE_FIELD_NUMBER_done = true; }
  type_;
  static __f_DATA_FIELD_NUMBER_done = false;
  static get DATA_FIELD_NUMBER() {
    if (!PartyData.__f_DATA_FIELD_NUMBER_done) { PartyData.__f_DATA_FIELD_NUMBER_done = true; PartyData.__f_DATA_FIELD_NUMBER = 3; }
    return PartyData.__f_DATA_FIELD_NUMBER;
  }
  static set DATA_FIELD_NUMBER(v) { PartyData.__f_DATA_FIELD_NUMBER = v; PartyData.__f_DATA_FIELD_NUMBER_done = true; }
  data_;
  static __f_DEFAULT_INSTANCE;
  static get DEFAULT_INSTANCE() {
    PartyData.__clinit();
    return PartyData.__f_DEFAULT_INSTANCE;
  }
  static set DEFAULT_INSTANCE(v) { PartyData.__clinit(); PartyData.__f_DEFAULT_INSTANCE = v; }
  static __f_PARSER;
  static get PARSER() {
    PartyData.__clinit();
    return PartyData.__f_PARSER;
  }
  static set PARSER(v) { PartyData.__clinit(); PartyData.__f_PARSER = v; }

  static __ctorParams = {
    0: [],
  };

  constructor() {
    super(...arguments);
    (this.type_ = "");
    (this.data_ = com.google.protobuf.ByteString.EMPTY);
  }

  static __clinitDone = false;
  static __clinit() {
    if (PartyData.__clinitDone) return;
    PartyData.__clinitDone = true;
    let defaultInstance = new PartyData();
    (PartyData.DEFAULT_INSTANCE = defaultInstance);
    com.google.protobuf.GeneratedMessageLite.registerDefaultInstance((PartyData).class, defaultInstance);
  }

  getPartyId() {
    return this.partyId_;
  }

  setPartyId(value_) {
    (this.partyId_ = value_);
  }

  clearPartyId() {
    (this.partyId_ = 0);
  }

  getMemberId() {
    return this.memberId_;
  }

  setMemberId(value_) {
    (this.memberId_ = value_);
  }

  clearMemberId() {
    (this.memberId_ = 0);
  }

  getType() {
    return this.type_;
  }

  getTypeBytes() {
    return com.google.protobuf.ByteString.copyFromUtf8(this.type_);
  }

  setType(value_) {
    let valueClass = value_.getClass();
    (this.type_ = value_);
  }

  clearType() {
    (this.type_ = PartyData.getDefaultInstance().getType());
  }

  setTypeBytes(value_) {
    checkByteStringIsUtf8(value_);
    (this.type_ = value_.toStringUtf8());
  }

  getData() {
    return this.data_;
  }

  setData(value_) {
    let valueClass = value_.getClass();
    (this.data_ = value_);
  }

  clearData() {
    (this.data_ = PartyData.getDefaultInstance().getData());
  }

  static parseFrom(...__args) {
    if (__args.length === 1) {
      return PartyData.parseFrom$1(...__args);
      return PartyData.parseFrom$1(...__args);
      if (typeof __args[0] === 'number') return PartyData.parseFrom$1(...__args);
      return PartyData.parseFrom$1(...__args);
      return PartyData.parseFrom$1(...__args);
    }
    if (__args.length === 2) {
      return PartyData.parseFrom$2(...__args);
      return PartyData.parseFrom$2(...__args);
      if (typeof __args[0] === 'number') return PartyData.parseFrom$2(...__args);
      return PartyData.parseFrom$2(...__args);
      return PartyData.parseFrom$2(...__args);
    }
  }

  static parseFrom$1(data) {
    PartyData.__clinit();
    return com.google.protobuf.GeneratedMessageLite.parseFrom(PartyData.DEFAULT_INSTANCE, data);
  }

  static parseFrom$2(data, extensionRegistry) {
    PartyData.__clinit();
    return com.google.protobuf.GeneratedMessageLite.parseFrom(PartyData.DEFAULT_INSTANCE, data, extensionRegistry);
  }

  static parseFrom$1(data) {
    PartyData.__clinit();
    return com.google.protobuf.GeneratedMessageLite.parseFrom(PartyData.DEFAULT_INSTANCE, data);
  }

  static parseFrom$2(data, extensionRegistry) {
    PartyData.__clinit();
    return com.google.protobuf.GeneratedMessageLite.parseFrom(PartyData.DEFAULT_INSTANCE, data, extensionRegistry);
  }

  static parseFrom$1(data) {
    PartyData.__clinit();
    return com.google.protobuf.GeneratedMessageLite.parseFrom(PartyData.DEFAULT_INSTANCE, data);
  }

  static parseFrom$2(data, extensionRegistry) {
    PartyData.__clinit();
    return com.google.protobuf.GeneratedMessageLite.parseFrom(PartyData.DEFAULT_INSTANCE, data, extensionRegistry);
  }

  static parseFrom$1(input) {
    PartyData.__clinit();
    return com.google.protobuf.GeneratedMessageLite.parseFrom(PartyData.DEFAULT_INSTANCE, input);
  }

  static parseFrom$2(input, extensionRegistry) {
    PartyData.__clinit();
    return com.google.protobuf.GeneratedMessageLite.parseFrom(PartyData.DEFAULT_INSTANCE, input, extensionRegistry);
  }

  static parseFrom$1(input) {
    PartyData.__clinit();
    return com.google.protobuf.GeneratedMessageLite.parseFrom(PartyData.DEFAULT_INSTANCE, input);
  }

  static parseFrom$2(input, extensionRegistry) {
    PartyData.__clinit();
    return com.google.protobuf.GeneratedMessageLite.parseFrom(PartyData.DEFAULT_INSTANCE, input, extensionRegistry);
  }

  static parseDelimitedFrom(...__args) {
    if (__args.length === 1) {
      return PartyData.parseDelimitedFrom$1(...__args);
    }
    if (__args.length === 2) {
      return PartyData.parseDelimitedFrom$2(...__args);
    }
  }

  static parseDelimitedFrom$1(input) {
    PartyData.__clinit();
    return PartyData.parseDelimitedFrom(PartyData.DEFAULT_INSTANCE, input);
  }

  static parseDelimitedFrom$2(input, extensionRegistry) {
    PartyData.__clinit();
    return PartyData.parseDelimitedFrom(PartyData.DEFAULT_INSTANCE, input, extensionRegistry);
  }

  static newBuilder(...__args) {
    if (__args.length === 0) {
      return PartyData.newBuilder$0(...__args);
    }
    if (__args.length === 1) {
      return PartyData.newBuilder$1(...__args);
    }
  }

  static newBuilder$0() {
    PartyData.__clinit();
    return PartyData.DEFAULT_INSTANCE.createBuilder();
  }

  static newBuilder$1(prototype) {
    PartyData.__clinit();
    return PartyData.DEFAULT_INSTANCE.createBuilder(prototype);
  }

  dynamicMethod(method, arg0, arg1) {
    switch (method) {
      case (typeof NEW_MUTABLE_INSTANCE === 'undefined' ? null : NEW_MUTABLE_INSTANCE):
      case (typeof NEW_BUILDER === 'undefined' ? null : NEW_BUILDER):
      case (typeof BUILD_MESSAGE_INFO === 'undefined' ? null : BUILD_MESSAGE_INFO):
      case (typeof GET_DEFAULT_INSTANCE === 'undefined' ? null : GET_DEFAULT_INSTANCE):
      case (typeof GET_PARSER === 'undefined' ? null : GET_PARSER):
      case (typeof GET_MEMOIZED_IS_INITIALIZED === 'undefined' ? null : GET_MEMOIZED_IS_INITIALIZED):
      case (typeof SET_MEMOIZED_IS_INITIALIZED === 'undefined' ? null : SET_MEMOIZED_IS_INITIALIZED):
    }
    throw new UnsupportedOperationException();
  }

  static getDefaultInstance() {
    PartyData.__clinit();
    return PartyData.DEFAULT_INSTANCE;
  }

  static parser() {
    PartyData.__clinit();
    return PartyData.DEFAULT_INSTANCE.getParserForType();
  }

}


export class PartyData_Builder extends com.google.protobuf.GeneratedMessageLite.Builder {
  static __ctorParams = {
    0: [],
  };

  constructor() {
    super(DEFAULT_INSTANCE);
  }

  static __clinitDone = false;
  static __clinit() {
    if (Builder.__clinitDone) return;
    Builder.__clinitDone = true;
  }

  getPartyId() {
    return instance.getPartyId();
  }

  setPartyId(value_) {
    copyOnWrite();
    instance.setPartyId(value_);
    return this;
  }

  clearPartyId() {
    copyOnWrite();
    instance.clearPartyId();
    return this;
  }

  getMemberId() {
    return instance.getMemberId();
  }

  setMemberId(value_) {
    copyOnWrite();
    instance.setMemberId(value_);
    return this;
  }

  clearMemberId() {
    copyOnWrite();
    instance.clearMemberId();
    return this;
  }

  getType() {
    return instance.getType();
  }

  getTypeBytes() {
    return instance.getTypeBytes();
  }

  setType(value_) {
    copyOnWrite();
    instance.setType(value_);
    return this;
  }

  clearType() {
    copyOnWrite();
    instance.clearType();
    return this;
  }

  setTypeBytes(value_) {
    copyOnWrite();
    instance.setTypeBytes(value_);
    return this;
  }

  getData() {
    return instance.getData();
  }

  setData(value_) {
    copyOnWrite();
    instance.setData(value_);
    return this;
  }

  clearData() {
    copyOnWrite();
    instance.clearData();
    return this;
  }

}


export class S2COrBuilder extends com.google.protobuf.MessageLiteOrBuilder {
  constructor() {
    super();
  }

  static __clinitDone = false;
  static __clinit() {
    if (S2COrBuilder.__clinitDone) return;
    S2COrBuilder.__clinitDone = true;
  }

  hasJoin() {
  }

  getJoin() {
  }

  hasPart() {
  }

  getPart() {
  }

  hasData() {
  }

  getData() {
  }

  getMsgCase() {
  }

}


export class S2C extends com.google.protobuf.GeneratedMessageLite {
  msgCase_ = 0;
  msg_;
  static __f_JOIN_FIELD_NUMBER_done = false;
  static get JOIN_FIELD_NUMBER() {
    if (!S2C.__f_JOIN_FIELD_NUMBER_done) { S2C.__f_JOIN_FIELD_NUMBER_done = true; S2C.__f_JOIN_FIELD_NUMBER = 1; }
    return S2C.__f_JOIN_FIELD_NUMBER;
  }
  static set JOIN_FIELD_NUMBER(v) { S2C.__f_JOIN_FIELD_NUMBER = v; S2C.__f_JOIN_FIELD_NUMBER_done = true; }
  static __f_PART_FIELD_NUMBER_done = false;
  static get PART_FIELD_NUMBER() {
    if (!S2C.__f_PART_FIELD_NUMBER_done) { S2C.__f_PART_FIELD_NUMBER_done = true; S2C.__f_PART_FIELD_NUMBER = 2; }
    return S2C.__f_PART_FIELD_NUMBER;
  }
  static set PART_FIELD_NUMBER(v) { S2C.__f_PART_FIELD_NUMBER = v; S2C.__f_PART_FIELD_NUMBER_done = true; }
  static __f_DATA_FIELD_NUMBER_done = false;
  static get DATA_FIELD_NUMBER() {
    if (!S2C.__f_DATA_FIELD_NUMBER_done) { S2C.__f_DATA_FIELD_NUMBER_done = true; S2C.__f_DATA_FIELD_NUMBER = 3; }
    return S2C.__f_DATA_FIELD_NUMBER;
  }
  static set DATA_FIELD_NUMBER(v) { S2C.__f_DATA_FIELD_NUMBER = v; S2C.__f_DATA_FIELD_NUMBER_done = true; }
  static __f_DEFAULT_INSTANCE;
  static get DEFAULT_INSTANCE() {
    S2C.__clinit();
    return S2C.__f_DEFAULT_INSTANCE;
  }
  static set DEFAULT_INSTANCE(v) { S2C.__clinit(); S2C.__f_DEFAULT_INSTANCE = v; }
  static __f_PARSER;
  static get PARSER() {
    S2C.__clinit();
    return S2C.__f_PARSER;
  }
  static set PARSER(v) { S2C.__clinit(); S2C.__f_PARSER = v; }

  static __ctorParams = {
    0: [],
  };

  constructor() {
    super(...arguments);
  }

  static __clinitDone = false;
  static __clinit() {
    if (S2C.__clinitDone) return;
    S2C.__clinitDone = true;
    let defaultInstance = new S2C();
    (S2C.DEFAULT_INSTANCE = defaultInstance);
    com.google.protobuf.GeneratedMessageLite.registerDefaultInstance((S2C).class, defaultInstance);
  }

  getMsgCase() {
    return S2C_MsgCase.forNumber(this.msgCase_);
  }

  clearMsg() {
    (this.msgCase_ = 0);
    (this.msg_ = null);
  }

  hasJoin() {
    return (this.msgCase_ == 1);
  }

  getJoin() {
    if ((this.msgCase_ == 1))
    {
      return this.msg_;
    }
    return net.runelite.client.party.Party.UserJoin.getDefaultInstance();
  }

  setJoin(value_) {
    value_.getClass();
    (this.msg_ = value_);
    (this.msgCase_ = 1);
  }

  mergeJoin(value_) {
    value_.getClass();
    if (((this.msgCase_ == 1) && (this.msg_ != net.runelite.client.party.Party.UserJoin.getDefaultInstance())))
    {
      (this.msg_ = net.runelite.client.party.Party.UserJoin.newBuilder(this.msg_).mergeFrom(value_).buildPartial());
    }
    else
    {
      (this.msg_ = value_);
    }
    (this.msgCase_ = 1);
  }

  clearJoin() {
    if ((this.msgCase_ == 1))
    {
      (this.msgCase_ = 0);
      (this.msg_ = null);
    }
  }

  hasPart() {
    return (this.msgCase_ == 2);
  }

  getPart() {
    if ((this.msgCase_ == 2))
    {
      return this.msg_;
    }
    return net.runelite.client.party.Party.UserPart.getDefaultInstance();
  }

  setPart(value_) {
    value_.getClass();
    (this.msg_ = value_);
    (this.msgCase_ = 2);
  }

  mergePart(value_) {
    value_.getClass();
    if (((this.msgCase_ == 2) && (this.msg_ != net.runelite.client.party.Party.UserPart.getDefaultInstance())))
    {
      (this.msg_ = net.runelite.client.party.Party.UserPart.newBuilder(this.msg_).mergeFrom(value_).buildPartial());
    }
    else
    {
      (this.msg_ = value_);
    }
    (this.msgCase_ = 2);
  }

  clearPart() {
    if ((this.msgCase_ == 2))
    {
      (this.msgCase_ = 0);
      (this.msg_ = null);
    }
  }

  hasData() {
    return (this.msgCase_ == 3);
  }

  getData() {
    if ((this.msgCase_ == 3))
    {
      return this.msg_;
    }
    return net.runelite.client.party.Party.PartyData.getDefaultInstance();
  }

  setData(value_) {
    value_.getClass();
    (this.msg_ = value_);
    (this.msgCase_ = 3);
  }

  mergeData(value_) {
    value_.getClass();
    if (((this.msgCase_ == 3) && (this.msg_ != net.runelite.client.party.Party.PartyData.getDefaultInstance())))
    {
      (this.msg_ = net.runelite.client.party.Party.PartyData.newBuilder(this.msg_).mergeFrom(value_).buildPartial());
    }
    else
    {
      (this.msg_ = value_);
    }
    (this.msgCase_ = 3);
  }

  clearData() {
    if ((this.msgCase_ == 3))
    {
      (this.msgCase_ = 0);
      (this.msg_ = null);
    }
  }

  static parseFrom(...__args) {
    if (__args.length === 1) {
      return S2C.parseFrom$1(...__args);
      return S2C.parseFrom$1(...__args);
      if (typeof __args[0] === 'number') return S2C.parseFrom$1(...__args);
      return S2C.parseFrom$1(...__args);
      return S2C.parseFrom$1(...__args);
    }
    if (__args.length === 2) {
      return S2C.parseFrom$2(...__args);
      return S2C.parseFrom$2(...__args);
      if (typeof __args[0] === 'number') return S2C.parseFrom$2(...__args);
      return S2C.parseFrom$2(...__args);
      return S2C.parseFrom$2(...__args);
    }
  }

  static parseFrom$1(data) {
    S2C.__clinit();
    return com.google.protobuf.GeneratedMessageLite.parseFrom(S2C.DEFAULT_INSTANCE, data);
  }

  static parseFrom$2(data, extensionRegistry) {
    S2C.__clinit();
    return com.google.protobuf.GeneratedMessageLite.parseFrom(S2C.DEFAULT_INSTANCE, data, extensionRegistry);
  }

  static parseFrom$1(data) {
    S2C.__clinit();
    return com.google.protobuf.GeneratedMessageLite.parseFrom(S2C.DEFAULT_INSTANCE, data);
  }

  static parseFrom$2(data, extensionRegistry) {
    S2C.__clinit();
    return com.google.protobuf.GeneratedMessageLite.parseFrom(S2C.DEFAULT_INSTANCE, data, extensionRegistry);
  }

  static parseFrom$1(data) {
    S2C.__clinit();
    return com.google.protobuf.GeneratedMessageLite.parseFrom(S2C.DEFAULT_INSTANCE, data);
  }

  static parseFrom$2(data, extensionRegistry) {
    S2C.__clinit();
    return com.google.protobuf.GeneratedMessageLite.parseFrom(S2C.DEFAULT_INSTANCE, data, extensionRegistry);
  }

  static parseFrom$1(input) {
    S2C.__clinit();
    return com.google.protobuf.GeneratedMessageLite.parseFrom(S2C.DEFAULT_INSTANCE, input);
  }

  static parseFrom$2(input, extensionRegistry) {
    S2C.__clinit();
    return com.google.protobuf.GeneratedMessageLite.parseFrom(S2C.DEFAULT_INSTANCE, input, extensionRegistry);
  }

  static parseFrom$1(input) {
    S2C.__clinit();
    return com.google.protobuf.GeneratedMessageLite.parseFrom(S2C.DEFAULT_INSTANCE, input);
  }

  static parseFrom$2(input, extensionRegistry) {
    S2C.__clinit();
    return com.google.protobuf.GeneratedMessageLite.parseFrom(S2C.DEFAULT_INSTANCE, input, extensionRegistry);
  }

  static parseDelimitedFrom(...__args) {
    if (__args.length === 1) {
      return S2C.parseDelimitedFrom$1(...__args);
    }
    if (__args.length === 2) {
      return S2C.parseDelimitedFrom$2(...__args);
    }
  }

  static parseDelimitedFrom$1(input) {
    S2C.__clinit();
    return S2C.parseDelimitedFrom(S2C.DEFAULT_INSTANCE, input);
  }

  static parseDelimitedFrom$2(input, extensionRegistry) {
    S2C.__clinit();
    return S2C.parseDelimitedFrom(S2C.DEFAULT_INSTANCE, input, extensionRegistry);
  }

  static newBuilder(...__args) {
    if (__args.length === 0) {
      return S2C.newBuilder$0(...__args);
    }
    if (__args.length === 1) {
      return S2C.newBuilder$1(...__args);
    }
  }

  static newBuilder$0() {
    S2C.__clinit();
    return S2C.DEFAULT_INSTANCE.createBuilder();
  }

  static newBuilder$1(prototype) {
    S2C.__clinit();
    return S2C.DEFAULT_INSTANCE.createBuilder(prototype);
  }

  dynamicMethod(method, arg0, arg1) {
    switch (method) {
      case (typeof NEW_MUTABLE_INSTANCE === 'undefined' ? null : NEW_MUTABLE_INSTANCE):
      case (typeof NEW_BUILDER === 'undefined' ? null : NEW_BUILDER):
      case (typeof BUILD_MESSAGE_INFO === 'undefined' ? null : BUILD_MESSAGE_INFO):
      case (typeof GET_DEFAULT_INSTANCE === 'undefined' ? null : GET_DEFAULT_INSTANCE):
      case (typeof GET_PARSER === 'undefined' ? null : GET_PARSER):
      case (typeof GET_MEMOIZED_IS_INITIALIZED === 'undefined' ? null : GET_MEMOIZED_IS_INITIALIZED):
      case (typeof SET_MEMOIZED_IS_INITIALIZED === 'undefined' ? null : SET_MEMOIZED_IS_INITIALIZED):
    }
    throw new UnsupportedOperationException();
  }

  static getDefaultInstance() {
    S2C.__clinit();
    return S2C.DEFAULT_INSTANCE;
  }

  static parser() {
    S2C.__clinit();
    return S2C.DEFAULT_INSTANCE.getParserForType();
  }

}


export class S2C_MsgCase {
  static JOIN = Object.assign(new MsgCase(), { __enumName: "JOIN" });
  static PART = Object.assign(new MsgCase(), { __enumName: "PART" });
  static DATA = Object.assign(new MsgCase(), { __enumName: "DATA" });
  static MSG_NOT_SET = Object.assign(new MsgCase(), { __enumName: "MSG_NOT_SET" });
  name() { return this.__enumName; }
  static values() { return [MsgCase.JOIN, MsgCase.PART, MsgCase.DATA, MsgCase.MSG_NOT_SET]; }

  value_ = 0;

  static __ctorParams = {
    1: [{ type: "int" }],
  };

  constructor(value_) {
    (this.value_ = value_);
  }

  static __clinitDone = false;
  static __clinit() {
    if (MsgCase.__clinitDone) return;
    MsgCase.__clinitDone = true;
  }

  static valueOf(value_) {
    MsgCase.__clinit();
    return MsgCase.forNumber(value_);
  }

  static forNumber(value_) {
    MsgCase.__clinit();
    switch (value_) {
      case 1:
      case 2:
      case 3:
      case 0:
      default:
    }
  }

  getNumber() {
    return this.value_;
  }

}


export class S2C_Builder extends com.google.protobuf.GeneratedMessageLite.Builder {
  static __ctorParams = {
    0: [],
  };

  constructor() {
    super(DEFAULT_INSTANCE);
  }

  static __clinitDone = false;
  static __clinit() {
    if (Builder.__clinitDone) return;
    Builder.__clinitDone = true;
  }

  getMsgCase() {
    return instance.getMsgCase();
  }

  clearMsg() {
    copyOnWrite();
    instance.clearMsg();
    return this;
  }

  hasJoin() {
    return instance.hasJoin();
  }

  getJoin() {
    return instance.getJoin();
  }

  setJoin(...__args) {
    if (__args.length === 1) {
      return this.setJoin$1(...__args);
      return this.setJoin$1(...__args);
    }
  }

  setJoin$1(value_) {
    copyOnWrite();
    instance.setJoin(value_);
    return this;
  }

  setJoin$1(builderForValue) {
    copyOnWrite();
    instance.setJoin(builderForValue.build());
    return this;
  }

  mergeJoin(value_) {
    copyOnWrite();
    instance.mergeJoin(value_);
    return this;
  }

  clearJoin() {
    copyOnWrite();
    instance.clearJoin();
    return this;
  }

  hasPart() {
    return instance.hasPart();
  }

  getPart() {
    return instance.getPart();
  }

  setPart(...__args) {
    if (__args.length === 1) {
      return this.setPart$1(...__args);
      return this.setPart$1(...__args);
    }
  }

  setPart$1(value_) {
    copyOnWrite();
    instance.setPart(value_);
    return this;
  }

  setPart$1(builderForValue) {
    copyOnWrite();
    instance.setPart(builderForValue.build());
    return this;
  }

  mergePart(value_) {
    copyOnWrite();
    instance.mergePart(value_);
    return this;
  }

  clearPart() {
    copyOnWrite();
    instance.clearPart();
    return this;
  }

  hasData() {
    return instance.hasData();
  }

  getData() {
    return instance.getData();
  }

  setData(...__args) {
    if (__args.length === 1) {
      return this.setData$1(...__args);
      return this.setData$1(...__args);
    }
  }

  setData$1(value_) {
    copyOnWrite();
    instance.setData(value_);
    return this;
  }

  setData$1(builderForValue) {
    copyOnWrite();
    instance.setData(builderForValue.build());
    return this;
  }

  mergeData(value_) {
    copyOnWrite();
    instance.mergeData(value_);
    return this;
  }

  clearData() {
    copyOnWrite();
    instance.clearData();
    return this;
  }

}

