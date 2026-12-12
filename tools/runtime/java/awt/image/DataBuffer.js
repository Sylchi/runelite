/** java.awt.image.DataBuffer — pixel storage stub. */
export class DataBuffer {
  constructor(type = 0, size = 0) { this.type = type; this.data = new IntArray(size); }
  static TYPE_BYTE = 0;
  static TYPE_USHORT = 3;
  static TYPE_INT = 4;
  static TYPE_DOUBLE = 6;
  static TYPE_SHORT = 7;
  static TYPE_USHORT_BYTE = 8;
  static TYPE_USHORT_SHORT = 9;
  static TYPE_INT_RGB = 10;
  static TYPE_INT_ARGB = 11;
  static TYPE_INT_ARGB_PRE = 12;
  static TYPE_INT_BGR = 13;
  static TYPE_3DC_BYTE = 14;
  static TYPE_3DC_USHORT = 15;
  static TYPE_3DC_INT = 16;
  static TYPE_USHORT_555_RGB = 17;
  static TYPE_USHORT_565_RGB = 18;
  static TYPE_USHORT_GRAY = 19;
  static TYPE_BYTE_BINARY = 20;
  static TYPE_BYTE_RGB = 21;
  static TYPE_BYTE_BGR = 22;
  static TYPE_CUSTOM = 23;
  getSize() { return this.data.length; }
  getSampleModel() { return null; }
  getNumBands() { return 1; }
  getBankIndex(band) { return 0; }
  setSamples(offset, array) { for (let i = 0; i < array.length; i++) this.data[offset + i] = array[i]; }
  getSamples(offset, array) { for (let i = 0; i < array.length; i++) array[i] = this.data[offset + i]; return array; }
}
class IntArray extends Array {}
export default DataBuffer;
