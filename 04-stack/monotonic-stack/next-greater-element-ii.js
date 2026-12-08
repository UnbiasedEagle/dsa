/*
Next Greater Element II
https://leetcode.com/problems/next-greater-element-ii/

Input:
- `nums`: a circular array of integers, so after the last number you go back to the first one

Goal:
- for each number in `nums`, find the first bigger number you meet when moving to the right, wrapping around to the start if you reach the end

Output:
- an array the same length as `nums`, where each slot holds that next greater number, or -1 if there is none

Rules:
- "next greater" means the first number that is strictly bigger, not the biggest one
- the search can wrap around, so a number near the end can find its answer at the start
- the search goes around at most once, so it stops before reaching the number itself again
- the numbers can repeat, so store positions (indices) on the stack, not values

Algorithm:
- this is the same idea as Next Greater Element I: keep a stack of positions whose numbers are still waiting for a bigger number
- going left to right, when a new number arrives, it is the answer for every waiting number on top of the stack that is smaller than it
- pop each of those and write the new number as their answer
- to handle the wrap-around, go through the array twice, so the second pass lets the numbers near the end see the numbers at the start
- only push positions on the first pass, because every position only needs to wait once
- positions still on the stack after both passes have no bigger number anywhere, so their answer stays -1

Constraints:
- 1 <= nums.length <= 10^4
- -10^9 <= nums[i] <= 10^9

Examples:
nextGreaterElements([1, 2, 1]);       // [2, -1, 2], the last 1 wraps around to find 2
nextGreaterElements([1, 2, 3, 4, 3]); // [2, 3, 4, -1, 4]
nextGreaterElements([5]);             // [-1]

TODO time:
TODO space:
*/

function nextGreaterElements(nums) {
  const stack = [];
  const n = nums.length;
  const result = Array(n).fill(-1);

  for (let i = 0; i < 2 * n; i++) {
    const num = nums[i % n];
    while (stack.length > 0 && nums[stack[stack.length - 1]] < num) {
      const idx = stack.pop();
      result[idx] = num;
    }
    if (i < n) {
      stack.push(i);
    }
  }
  return result;
}

module.exports = nextGreaterElements;
