/*
Longest Common Prefix
https://leetcode.com/problems/longest-common-prefix/

Input:
- `strs`: an array of strings

Goal:
- find the longest prefix that every string in `strs` starts with

Output:
- that prefix as a string, or "" if the strings share no prefix

Rules:
- a prefix starts at index 0, so compare the strings letter by letter from the front
- stop at the first position where any string has a different letter or has run out of letters

Constraints:
- 1 <= strs.length <= 200
- 0 <= strs[i].length <= 200
- `strs[i]` has only lowercase English letters if it is non-empty

Examples:
longestCommonPrefix(["flower", "flow", "flight"]); // "fl"
longestCommonPrefix(["dog", "racecar", "car"]);    // "", no common prefix

Time: O(n * m), where n is the number of strings and m is the length of the shortest one
Space: O(1) extra
*/

function longestCommonPrefix(strs) {
  const first = strs[0];

  for (let i = 0; i < first.length; i++) {
    for (const str of strs) {
      if (i === str.length || str[i] !== first[i]) {
        return first.slice(0, i);
      }
    }
  }

  return first;
}

module.exports = longestCommonPrefix;
