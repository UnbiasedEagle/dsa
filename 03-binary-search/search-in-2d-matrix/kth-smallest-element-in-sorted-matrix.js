/*
Kth Smallest Element in a Sorted Matrix
https://leetcode.com/problems/kth-smallest-element-in-a-sorted-matrix/

Input:
- `matrix`: an `n x n` 2D array of integers
- `k`: a position, counting from the smallest

Goal:
- find the `k`-th smallest number in the whole matrix

Output:
- that number, as a number

Rules:
- each row is sorted in increasing order, left to right
- each column is sorted in increasing order, top to bottom
- the `k`-th smallest counts repeated values, it is not the `k`-th distinct value
- you can binary search on the value itself, between the top-left number (the smallest) and the bottom-right number (the biggest)
- to test a value `x`, count how many numbers in the matrix are less than or equal to `x`
- you can count in O(n) by starting at the bottom-left corner: if the number is at most `x`, the whole column above it is too, so add them and move right; otherwise move up
- if the count is at least `k`, the answer is `x` or smaller; if the count is less than `k`, the answer is bigger than `x`

Constraints:
- n == matrix.length == matrix[i].length
- 1 <= n <= 300
- -10^9 <= matrix[i][j] <= 10^9
- 1 <= k <= n^2

Examples:
kthSmallest([[1, 5, 9], [10, 11, 13], [12, 13, 15]], 8); // 13, the sorted numbers are 1, 5, 9, 10, 11, 12, 13, 13, 15
kthSmallest([[-5]], 1);                                  // -5
kthSmallest([[1, 2], [1, 3]], 2);                        // 1, the sorted numbers are 1, 1, 2, 3

TODO time:
TODO space:
*/

function kthSmallest(matrix, k) {
  const n = matrix.length;

  let left = matrix[0][0];
  let right = matrix[n - 1][n - 1];

  while (left < right) {
    const mid = Math.floor((left + right) / 2);
    let count = 0;
    let row = n - 1;
    let col = 0;

    while (row >= 0 && col < n) {
      if (mid >= matrix[row][col]) {
        count += row + 1;
        col++;
      } else {
        row--;
      }
    }
    if (count >= k) {
      right = mid;
    } else {
      left = mid + 1;
    }
  }

  return left;
}

module.exports = kthSmallest;
