/**
 * org.apache.commons.text.similarity.JaroWinklerDistance — similarity score
 * between two strings (Jaro–Winkler, prefix bonus 0.1, threshold 0.7).
 */

function jaro(a, b) {
  if (a === b) return 1;
  if (!a.length || !b.length) return 0;
  const maxDist = Math.max(Math.floor(Math.max(a.length, b.length) / 2) - 1, 0);
  const aMatch = new Array(a.length).fill(false);
  const bMatch = new Array(b.length).fill(false);
  let matches = 0;
  for (let i = 0; i < a.length; i++) {
    const lo = Math.max(0, i - maxDist);
    const hi = Math.min(i + maxDist + 1, b.length);
    for (let j = lo; j < hi; j++) {
      if (!bMatch[j] && a[i] === b[j]) {
        aMatch[i] = bMatch[j] = true;
        matches++;
        break;
      }
    }
  }
  if (!matches) return 0;
  let transpositions = 0;
  let k = 0;
  for (let i = 0; i < a.length; i++) {
    if (!aMatch[i]) continue;
    while (!bMatch[k]) k++;
    if (a[i] !== b[k]) transpositions++;
    k++;
  }
  transpositions = Math.floor(transpositions / 2);
  return (matches / a.length + matches / b.length + (matches - transpositions) / matches) / 3;
}

export class JaroWinklerDistance {
  apply(a, b) {
    if (a === b) return 1;
    if (!a || !b) return 0;
    const jaroScore = jaro(a, b);
    if (jaroScore <= 0.7) return jaroScore;
    let prefix = 0;
    for (let i = 0; i < Math.min(4, a.length, b.length); i++) {
      if (a[i] === b[i]) prefix++;
      else break;
    }
    return jaroScore + prefix * 0.1 * (1 - jaroScore);
  }
}

export default JaroWinklerDistance;