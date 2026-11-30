/*
Contains Duplicate
https://leetcode.com/problems/contains-duplicate/

Input:
- `nums`: an array of integers

Goal:
- find out if any value shows up at least twice in `nums`

Output:
- `true` if some value appears at least twice, `false` if every value is different

Rules:
- you only need to know if a repeat exists, not which value repeats or how many times
- a Set remembers values you have already seen and checks "have I seen this?" in O(1)

Constraints:
- 1 <= nums.length <= 10^5
- -10^9 <= nums[i] <= 10^9

Examples:
containsDuplicate([1, 2, 3, 1]);                   // true, 1 appears twice
containsDuplicate([1, 2, 3, 4]);                   // false, all different
containsDuplicate([1, 1, 1, 3, 3, 4, 3, 2, 4, 2]); // true

Time: O(n)
Space: O(n) for the Set
*/

function containsDuplicate(nums) {
  const seen = new Set();

  for (const num of nums) {
    if (seen.has(num)) return true;
    seen.add(num);
  }

  return false;
}

module.exports = containsDuplicate;
