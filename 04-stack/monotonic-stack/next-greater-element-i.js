/*
Next Greater Element I
https://leetcode.com/problems/next-greater-element-i/

Input:
- `nums1`: an array of integers, every value is also in `nums2`
- `nums2`: an array of integers

Goal:
- for each value in `nums1`, find its position in `nums2`, then find the first bigger number to the right of that position in `nums2`

Output:
- an array the same length as `nums1`, where each slot holds that next greater number, or -1 if there is none

Rules:
- all the numbers in `nums1` and `nums2` are different
- "next greater" means the first number to the right that is strictly bigger, not the biggest one
- the answer for a number depends only on `nums2`, so you can work out the answer for every number of `nums2` once and look up the ones in `nums1`

Algorithm:
- going through `nums2` from left to right, keep a stack of numbers that are still waiting for a bigger number to their right
- the stack stays sorted from big at the bottom to small at the top, because a number only waits if nothing bigger has shown up yet
- when a new number arrives, it is the next greater number for every waiting number on top of the stack that is smaller than it
- pop each of those smaller numbers and remember in a Map that this new number is its next greater
- then push the new number, since it now waits for its own bigger number
- when `nums2` ends, the numbers still on the stack never found a bigger number, so their answer is -1
- finally, for each number in `nums1`, look up its next greater in the Map, using -1 if it isn't there

Constraints:
- 1 <= nums1.length <= nums2.length <= 1000
- 0 <= nums1[i], nums2[i] <= 10^4
- all the numbers in `nums1` and `nums2` are unique
- all the numbers in `nums1` also appear in `nums2`

Examples:
nextGreaterElement([4, 1, 2], [1, 3, 4, 2]); // [-1, 3, -1], 4 has nothing bigger after it, 1 is followed by 3, 2 is last
nextGreaterElement([2, 4], [1, 2, 3, 4]);    // [3, -1]
nextGreaterElement([1], [1]);                // [-1]

TODO time:
TODO space:
*/

function nextGreaterElement(nums1, nums2) {
  const stack = [];
  const nextGreater = new Map();

  for (let i = nums2.length - 1; i >= 0; i--) {
    const num = nums2[i];
    while (stack.length > 0 && stack[stack.length - 1] <= num) {
      stack.pop();
    }
    nextGreater.set(num, stack.length > 0 ? stack[stack.length - 1] : -1);
    stack.push(num);
  }

  const result = [];
  for (let i = 0; i < nums1.length; i++) {
    result.push(nextGreater.get(nums1[i]) ?? -1);
  }
  return result;
}

module.exports = nextGreaterElement;
