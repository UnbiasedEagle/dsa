/*
Two Sum
https://leetcode.com/problems/two-sum/

Input:
- `nums`: an array of integers
- `target`: an integer

Goal:
- find two different positions in `nums` whose values add up to `target`

Output:
- an array of the two indices, in any order

Rules:
- exactly one answer exists
- you can't use the same element twice
- for each number, the partner you need is `target - number`
- a Map from value to index lets you check "did I already see my partner?" in O(1)

Constraints:
- 2 <= nums.length <= 10^4
- -10^9 <= nums[i] <= 10^9
- -10^9 <= target <= 10^9

Examples:
twoSum([2, 7, 11, 15], 9); // [0, 1], because 2 + 7 = 9
twoSum([3, 2, 4], 6);      // [1, 2], because 2 + 4 = 6
twoSum([3, 3], 6);         // [0, 1]

Time: O(n)
Space: O(n) for the Map
*/

function twoSum(nums, target) {
  const indexByValue = new Map();

  for (let i = 0; i < nums.length; i++) {
    const partner = target - nums[i];
    if (indexByValue.has(partner)) return [indexByValue.get(partner), i];
    indexByValue.set(nums[i], i);
  }
}

module.exports = twoSum;
