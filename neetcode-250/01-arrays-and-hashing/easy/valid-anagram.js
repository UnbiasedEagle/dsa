/*
Valid Anagram
https://leetcode.com/problems/valid-anagram/

Input:
- `s`: a string
- `t`: a string

Goal:
- find out if `t` is an anagram of `s`, meaning `t` uses exactly the same letters as `s`, each the same number of times, in any order

Output:
- `true` if `t` is an anagram of `s`, `false` otherwise

Rules:
- if the two strings have different lengths, they can never be anagrams
- an anagram has the same count for every letter, so count the letters of one string and compare with the other
- a Map (or an array of 26 counts) keeps a count per letter

Constraints:
- 1 <= s.length, t.length <= 5 * 10^4
- `s` and `t` have only lowercase English letters

Examples:
isAnagram("anagram", "nagaram"); // true
isAnagram("rat", "car");         // false, different letters

Time: O(n)
Space: O(1), at most 26 letters in the Map
*/

function isAnagram(s, t) {
  if (s.length !== t.length) return false;

  const counts = new Map();

  for (const letter of s) {
    counts.set(letter, (counts.get(letter) || 0) + 1);
  }

  for (const letter of t) {
    if (!counts.get(letter)) return false;
    counts.set(letter, counts.get(letter) - 1);
  }

  return true;
}

module.exports = isAnagram;
