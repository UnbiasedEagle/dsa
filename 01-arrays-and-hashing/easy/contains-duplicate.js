/*
Contains Duplicate
https://leetcode.com/problems/contains-duplicate/

Input:
- `nums`: an array of integers

Goal:
- find out if any number shows up more than once

Output:
- `true` if at least one number appears two or more times, `false` if every number is different

Rules:
- the numbers can be negative or zero
- the order of the numbers doesn't matter

Algorithm:
- keep a Set of the numbers you have already seen
- go through `nums` one by one
- if the current number is already in the Set, you found a duplicate, return `true` right away
- otherwise add it to the Set and move on
- if you reach the end without a repeat, return `false`

Constraints:
- 1 <= nums.length <= 10^5
- -10^9 <= nums[i] <= 10^9

Examples:
containsDuplicate([1, 2, 3, 1]);                 // true
containsDuplicate([1, 2, 3, 4]);                 // false
containsDuplicate([1, 1, 1, 3, 3, 4, 3, 2, 4, 2]); // true

TODO time:
TODO space:
*/

function containsDuplicate(nums) {
  const seen = new Set();
  for (const num of nums) {
    if (seen.has(num)) {
      return true;
    }
    seen.add(num);
  }
  return false;
}

module.exports = containsDuplicate;
