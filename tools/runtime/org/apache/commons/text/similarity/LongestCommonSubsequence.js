/**
 * org.apache.commons.text.similarity.LongestCommonSubsequence — the longest
 * common subsequence of two strings (first one on ties, matching the
 * commons-text implementation's backtracking order).
 */

export class LongestCommonSubsequence {
  longestCommonSubsequence(a, b) {
    if (!a || !b) return '';
    const m = a.length;
    const n = b.length;
    // dp[i][j] = LCS length of a[i..], b[j..]
    const dp = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(0));
    for (let i = m - 1; i >= 0; i--) {
      for (let j = n - 1; j >= 0; j--) {
        dp[i][j] = a[i] === b[j]
          ? dp[i + 1][j + 1] + 1
          : Math.max(dp[i + 1][j], dp[i][j + 1]);
      }
    }
    let out = '';
    let i = 0;
    let j = 0;
    while (i < m && j < n) {
      if (a[i] === b[j]) {
        out += a[i];
        i++;
        j++;
      } else if (dp[i + 1][j] >= dp[i][j + 1]) {
        i++;
      } else {
        j++;
      }
    }
    return out;
  }
}

export default LongestCommonSubsequence;