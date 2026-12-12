import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../java-runtime.js';
import { LinkedList } from '../../../../../tools/runtime/java/util/LinkedList.js';
import { List } from '../../../../../tools/runtime/java/util/List.js';
import { Float } from '../../../../../tools/runtime/java/lang/Float.js';
import { Math } from '../../../../../tools/runtime/java/lang/Math.js';

export class Geometry {
  static __clinitDone = false;
  static __clinit() {
    if (Geometry.__clinitDone) return;
    Geometry.__clinitDone = true;
  }

  static lineIntersectionPoint(x1, y1, x2, y2, x3, y3, x4, y4) {
    Geometry.__clinit();
    let p1x = (x2 - x1);
    let p1y = (y2 - y1);
    let p2x = (x4 - x3);
    let p2y = (y4 - y3);
    let s = (Math.trunc((((-p1y) * (x1 - x3)) + (p1x * (y1 - y3))) / (((-p2x) * p1y) + (p1x * p2y))));
    let t = (Math.trunc(((p2x * (y1 - y3)) - (p2y * (x1 - x3))) / (((-p2x) * p1y) + (p1x * p2y))));
    if (((((s >= 0) && (s <= 1)) && (t >= 0)) && (t <= 1)))
    {
      let x = (x1 + (t * p1x));
      let y = (y1 + (t * p1y));
      return new Point2D.Float(x, y);
    }
    return null;
  }

  static intersectionPoints(shape, x1, y1, x2, y2) {
    Geometry.__clinit();
    let intersections = new LinkedList();
    let it = shape.getPathIterator(new AffineTransform());
    let coords = new Float32Array(2);
    let prevCoords = new Float32Array(2);
    let start = new Float32Array(2);
    while ((!it.isDone()))
    {
      let type = it.currentSegment(coords);
      if ((type == PathIterator.SEG_MOVETO))
      {
        (start[0] = coords[0]);
        (start[1] = coords[1]);
        (prevCoords[0] = coords[0]);
        (prevCoords[1] = coords[1]);
      }
      else
      if ((type == PathIterator.SEG_LINETO))
      {
        let intersection = Geometry.lineIntersectionPoint(prevCoords[0], prevCoords[1], coords[0], coords[1], x1, y1, x2, y2);
        if ((intersection != null))
        {
          intersections.add(intersection);
        }
        (prevCoords[0] = coords[0]);
        (prevCoords[1] = coords[1]);
      }
      else
      if ((type == PathIterator.SEG_CLOSE))
      {
        let intersection = Geometry.lineIntersectionPoint(coords[0], coords[1], start[0], start[1], x1, y1, x2, y2);
        if ((intersection != null))
        {
          intersections.add(intersection);
        }
      }
      it.next();
    }
    return intersections;
  }

  static transformPath(...__args) {
    if (__args.length === 2) {
      return Geometry.transformPath$2(...__args);
      return Geometry.transformPath$2(...__args);
    }
  }

  static transformPath$2(it, method) {
    Geometry.__clinit();
    let path = new GeneralPath();
    let coords = new Float32Array(2);
    while ((!it.isDone()))
    {
      let type = it.currentSegment(coords);
      if ((type == PathIterator.SEG_MOVETO))
      {
        method.accept(coords);
        path.moveTo(coords[0], coords[1]);
      }
      else
      if ((type == PathIterator.SEG_LINETO))
      {
        method.accept(coords);
        path.lineTo(coords[0], coords[1]);
      }
      else
      if ((type == PathIterator.SEG_CLOSE))
      {
        path.closePath();
      }
      it.next();
    }
    return path;
  }

  static transformPath$2(path, method) {
    Geometry.__clinit();
    return Geometry.transformPath(path.getPathIterator(new AffineTransform()), method);
  }

  static appendSegmentLines(path, segmentLength, x1, y1, x2, y2) {
    Geometry.__clinit();
    let x = x1;
    let y = y1;
    let angle = Math.atan2((y2 - y1), (x2 - x1));
    let dx = (Math.cos(angle) * segmentLength);
    let dy = (Math.sin(angle) * segmentLength);
    let length = Math.hypot((x2 - x1), (y2 - y1));
    let steps = ((((length - 0.0001) / segmentLength)) | 0);
    for (let i = 0; (i < steps); (i++))
    {
      (x += dx);
      (y += dy);
      path.lineTo(x, y);
    }
  }

  static splitIntoSegments(...__args) {
    if (__args.length === 2) {
      if (typeof __args[1] === 'number') return Geometry.splitIntoSegments$2(...__args);
      if (typeof __args[1] === 'number') return Geometry.splitIntoSegments$2(...__args);
    }
  }

  static splitIntoSegments$2(it, segmentLength) {
    Geometry.__clinit();
    let newPath = new GeneralPath();
    let prevCoords = new Float32Array(2);
    let coords = new Float32Array(2);
    let startCoords = new Float32Array(2);
    while ((!it.isDone()))
    {
      let type = it.currentSegment(coords);
      if ((type == PathIterator.SEG_MOVETO))
      {
        (startCoords[0] = coords[0]);
        (startCoords[1] = coords[1]);
        newPath.moveTo(coords[0], coords[1]);
        (prevCoords[0] = coords[0]);
        (prevCoords[1] = coords[1]);
      }
      else
      if ((type == PathIterator.SEG_LINETO))
      {
        Geometry.appendSegmentLines(newPath, segmentLength, prevCoords[0], prevCoords[1], coords[0], coords[1]);
        newPath.lineTo(coords[0], coords[1]);
        (prevCoords[0] = coords[0]);
        (prevCoords[1] = coords[1]);
      }
      else
      if ((type == PathIterator.SEG_CLOSE))
      {
        Geometry.appendSegmentLines(newPath, segmentLength, coords[0], coords[1], startCoords[0], startCoords[1]);
        newPath.closePath();
      }
      it.next();
    }
    return newPath;
  }

  static splitIntoSegments$2(path, segmentLength) {
    Geometry.__clinit();
    return Geometry.splitIntoSegments(path.getPathIterator(new AffineTransform()), segmentLength);
  }

  static filterPath(...__args) {
    if (__args.length === 2) {
      return Geometry.filterPath$2(...__args);
      return Geometry.filterPath$2(...__args);
    }
  }

  static filterPath$2(it, method) {
    Geometry.__clinit();
    let newPath = new GeneralPath();
    let prevCoords = new Float32Array(2);
    let coords = new Float32Array(2);
    let start = new Float32Array(2);
    let shouldMoveNext = false;
    while ((!it.isDone()))
    {
      let type = it.currentSegment(coords);
      if ((type == PathIterator.SEG_MOVETO))
      {
        (start[0] = coords[0]);
        (start[1] = coords[1]);
        (prevCoords[0] = coords[0]);
        (prevCoords[1] = coords[1]);
        (shouldMoveNext = true);
      }
      else
      if ((type == PathIterator.SEG_LINETO))
      {
        if (method.test(prevCoords, coords))
        {
          if (shouldMoveNext)
          {
            newPath.moveTo(prevCoords[0], prevCoords[1]);
            (shouldMoveNext = false);
          }
          newPath.lineTo(coords[0], coords[1]);
        }
        else
        {
          (shouldMoveNext = true);
        }
        (prevCoords[0] = coords[0]);
        (prevCoords[1] = coords[1]);
      }
      else
      if ((type == PathIterator.SEG_CLOSE))
      {
        if (shouldMoveNext)
        {
          newPath.moveTo(prevCoords[0], prevCoords[1]);
        }
        if (method.test(prevCoords, start))
        {
          newPath.lineTo(start[0], start[1]);
        }
        (shouldMoveNext = false);
      }
      it.next();
    }
    return newPath;
  }

  static filterPath$2(path, method) {
    Geometry.__clinit();
    return Geometry.filterPath(path.getPathIterator(new AffineTransform()), method);
  }

  static clipPath(...__args) {
    if (__args.length === 2) {
      return Geometry.clipPath$2(...__args);
      return Geometry.clipPath$2(...__args);
    }
  }

  static clipPath$2(it, shape) {
    Geometry.__clinit();
    let newPath = new GeneralPath();
    let prevCoords = new Float32Array(2);
    let coords = new Float32Array(2);
    let start = new Float32Array(2);
    let nextMove = new Float32Array(2);
    let shouldMove = false;
    let wasInside = false;
    while ((!it.isDone()))
    {
      let type = it.currentSegment(coords);
      if ((type == PathIterator.SEG_MOVETO))
      {
        (start[0] = coords[0]);
        (start[1] = coords[1]);
        (wasInside = shape.contains(coords[0], coords[1]));
        if (wasInside)
        {
          (nextMove[0] = coords[0]);
          (nextMove[1] = coords[1]);
          (shouldMove = true);
        }
        (prevCoords[0] = coords[0]);
        (prevCoords[1] = coords[1]);
      }
      else
      if (((type == PathIterator.SEG_LINETO) || (type == PathIterator.SEG_CLOSE)))
      {
        if ((type == PathIterator.SEG_CLOSE))
        {
          (coords[0] = start[0]);
          (coords[1] = start[1]);
        }
        let intersections = Geometry.intersectionPoints(shape, prevCoords[0], prevCoords[1], coords[0], coords[1]);
        intersections.sort((a, b) => {
          let diff = (a.distance(prevCoords[0], prevCoords[1]) - b.distance(prevCoords[0], prevCoords[1]));
          if ((diff < 0))
          {
            return (-1);
          }
          if ((diff > 0))
          {
            return 1;
          }
          return 0;
});
        for (const intersection of intersections)
        {
          if (wasInside)
          {
            if (shouldMove)
            {
              newPath.moveTo(nextMove[0], nextMove[1]);
              (shouldMove = false);
            }
            newPath.lineTo(intersection.getX(), intersection.getY());
          }
          else
          {
            (nextMove[0] = intersection.x);
            (nextMove[1] = intersection.y);
            (shouldMove = true);
          }
          (wasInside = (!wasInside));
          (prevCoords[0] = intersection.x);
          (prevCoords[1] = intersection.y);
        }
        (wasInside = shape.contains(coords[0], coords[1]));
        if (wasInside)
        {
          if (shouldMove)
          {
            newPath.moveTo(nextMove[0], nextMove[1]);
            (shouldMove = false);
          }
          newPath.lineTo(coords[0], coords[1]);
        }
        else
        {
          (nextMove[0] = coords[0]);
          (nextMove[1] = coords[1]);
          (shouldMove = true);
        }
        (prevCoords[0] = coords[0]);
        (prevCoords[1] = coords[1]);
      }
      it.next();
    }
    return newPath;
  }

  static clipPath$2(path, shape) {
    Geometry.__clinit();
    return Geometry.clipPath(path.getPathIterator(new AffineTransform()), shape);
  }

}

