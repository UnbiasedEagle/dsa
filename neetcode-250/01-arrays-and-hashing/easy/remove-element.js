/*
Remove Element
https://leetcode.com/problems/remove-element/

Input:
- `nums`: an array of integers
- `val`: an integer to remove

Goal:
- remove every `val` from `nums` in place, by moving the other numbers to the front

Output:
- `k`, the number of elements in `nums` that are not equal to `val`
- the first `k` slots of `nums` must hold those elements, in any order
- what is in the slots after `k` doesn't matter

Rules:
- do it in place, don't create another array
- use a second index that marks the next slot to write a kept number into

Constraints:
- 0 <= nums.length <= 100
- 0 <= nums[i] <= 50
- 0 <= val <= 100

Examples:
removeElement([3, 2, 2, 3], 3);              // 2, nums starts with [2, 2]
removeElement([0, 1, 2, 2, 3, 0, 4, 2], 2);  // 5, nums starts with [0, 1, 4, 0, 3] in any order
removeElement([], 1);                        // 0

TODO time:
TODO space:
*/

function removeElement(nums, val) {
  // setup
  // TODO: create `k` as the next slot to write a kept number into, starting at 0
  let k = 0;

  // main loop
  // TODO: go through each number in `nums`
  for (const num of nums) {
    // TODO: if the number is not equal to `val`, write it into slot `k`
    if (num !== val) {
      nums[k] = num;
      // TODO: move `k` forward by one after writing
      k++;
    }
  }

  // TODO: if the number is not equal to `val`, write it into slot `k`

  // TODO: move `k` forward by one after writing

  // return
  // TODO: return `k`
  return k;
}

module.exports = removeElement;
