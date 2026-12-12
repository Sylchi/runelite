/** java.lang.Runnable — hand-written marker. */
export class Runnable {
  run() { throw new Error('abstract'); }
}
