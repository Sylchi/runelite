/** com.google.inject.Key — annotation/type key. */
export class Key {
  constructor(type, annotation) { this.type = type; this.annotation = annotation; }
  static get(typeAnnotation) { return typeAnnotation; }
}
export default Key;
