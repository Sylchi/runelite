import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../../../java-runtime.js';
import { Pathfinder } from './Pathfinder.js';
import { ArrayList } from '../../../../../../../../tools/runtime/java/util/ArrayList.js';
import { List } from '../../../../../../../../tools/runtime/java/util/List.js';
import { PuzzleState } from '../PuzzleState.js';
import { Heuristic } from '../heuristics/Heuristic.js';

export class IDAStar extends Pathfinder {
  static __ctorParams = {
    1: [{ type: "Heuristic" }],
  };

  constructor(heuristic) {
    super(heuristic);
  }

  static __clinitDone = false;
  static __clinit() {
    if (IDAStar.__clinitDone) return;
    IDAStar.__clinitDone = true;
  }

  computePath(root) {
    let goalNode = path(root);
    let path = new ArrayList();
    let parent = goalNode;
    while ((parent != null))
    {
      path.add(0, parent);
      (parent = parent.getParent());
    }
    return path;
  }

  path(root) {
    let bound = root.getHeuristicValue(getHeuristic());
    while (true)
    {
      let t = this.search(root, 0, bound);
      if ((t != null))
      {
        return t;
      }
      (bound += 1);
    }
  }

  search(node, g, bound) {
    let h = node.getHeuristicValue(getHeuristic());
    let f = (g + h);
    if ((f > bound))
    {
      return null;
    }
    if ((h == 0))
    {
      return node;
    }
    for (const successor of node.computeMoves())
    {
      let t = this.search(successor, (g + 1), bound);
      if ((t != null))
      {
        return t;
      }
    }
    return null;
  }

}

