/*
Concatenation of Array
https://leetcode.com/problems/concatenation-of-array/

Input:
- `nums`: an array of integers

Goal:
- build a new array that is `nums` followed by `nums` again

Output:
- a new array of length `2 * nums.length`, where `ans[i] == nums[i]` and `ans[i + n] == nums[i]`

Rules:
- return a new array, don't change `nums`
- the order of the numbers stays the same in both halves

Algorithm:
- create an empty result array
- walk through `nums` twice, from the first number to the last
- on each pass, add every number to the result
- return the result

Constraints:
- 1 <= nums.length <= 1000
- 1 <= nums[i] <= 1000

Examples:
getConcatenation([1, 2, 1]);    // [1, 2, 1, 1, 2, 1]
getConcatenation([1, 3, 2, 1]); // [1, 3, 2, 1, 1, 3, 2, 1]

TODO time:
TODO space:
*/

function getConcatenation(nums) {
  const result = [];
  for (let i = 0; i < nums.length; i++) {
    result.push(nums[i]);
  }
  for (let i = 0; i < nums.length; i++) {
    result.push(nums[i]);
  }
  return result;
}

module.exports = getConcatenation;
