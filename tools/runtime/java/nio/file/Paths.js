/** java.nio.file.Paths — path factory. */
import { Path } from './Path.js';
export const Paths = {
  get: (...parts) => Path.of(...parts),
};
export default Paths;
