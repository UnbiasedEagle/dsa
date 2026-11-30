/*
Split Array Largest Sum
https://leetcode.com/problems/split-array-largest-sum/

Input:
- `nums`: an array of non-negative integers
- `k`: the number of non-empty pieces to cut `nums` into

Goal:
- cut `nums` into exactly `k` pieces of neighbors, so the piece with the biggest sum has the smallest sum possible

Output:
- that smallest possible largest piece sum, as a number

Rules:
- each piece is a continuous part of `nums`, in the original order
- every element goes into exactly one piece
- the answer is at least the biggest single element, and at most the sum of all elements
- a bigger sum limit is always easier, so "this limit works" is false for small limits and true from some limit upward

Constraints:
- 1 <= nums.length <= 1000
- 0 <= nums[i] <= 10^6
- 1 <= k <= min(50, nums.length)

Examples:
splitArray([7, 2, 5, 10, 8], 2); // 18, pieces [7, 2, 5] and [10, 8]
splitArray([1, 2, 3, 4, 5], 2);  // 9, pieces [1, 2, 3] and [4, 5]
splitArray([1, 4, 4], 3);        // 4, each element is its own piece

TODO time:
TODO space:
*/

function splitArray(nums, k) {
  let left = Math.max(...nums);
  let right = nums.reduce((sum, num) => sum + num, 0);
  let answer = right;

  while (left <= right) {
    const mid = Math.floor((left + right) / 2);

    let pieces = 1;
    let sum = 0;

    for (const num of nums) {
      if (sum + num > mid) {
        pieces++;
        sum = num;
      } else {
        sum += num;
      }
    }

    if (pieces <= k) {
      answer = mid;
      right = mid - 1;
    } else {
      left = mid + 1;
    }
  }

  return answer;
}

module.exports = splitArray;
