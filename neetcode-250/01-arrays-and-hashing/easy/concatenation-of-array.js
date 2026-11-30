/*
Concatenation of Array
https://leetcode.com/problems/concatenation-of-array/

Input:
- `nums`: an array of integers

Goal:
- build a new array `ans` of length 2 * n, where n is `nums.length`
- `ans` is `nums` followed by `nums` again

Output:
- the new array `ans`

Rules:
- ans[i] == nums[i] for 0 <= i < n
- ans[i + n] == nums[i] for 0 <= i < n
- build a new array, don't change `nums`

Constraints:
- 1 <= nums.length <= 1000
- 1 <= nums[i] <= 1000

Examples:
getConcatenation([1, 2, 1]);    // [1, 2, 1, 1, 2, 1]
getConcatenation([1, 3, 2, 1]); // [1, 3, 2, 1, 1, 3, 2, 1]

Time: O(n)
Space: O(n) for the new array
*/

function getConcatenation(nums) {
  const n = nums.length;
  const ans = new Array(2 * n);

  for (let i = 0; i < n; i++) {
    ans[i] = nums[i];
    ans[i + n] = nums[i];
  }

  return ans;
}

module.exports = getConcatenation;
