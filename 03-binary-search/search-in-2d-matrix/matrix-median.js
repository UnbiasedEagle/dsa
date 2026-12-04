/*
Matrix Median
https://www.geeksforgeeks.org/problems/median-in-a-row-wise-sorted-matrix1527/1

Input:
- `matrix`: a 2D array of integers with `r` rows and `c` columns, where each row is sorted in increasing order (the columns are not sorted)

Goal:
- find the median of all the numbers in the matrix, the middle number if you sorted all of them

Output:
- that median, as a number

Rules:
- `r * c` is always odd, so the median is a single middle number, at position `(r * c + 1) / 2` when counting from 1
- only the rows are sorted, so you can't walk the matrix like in Kth Smallest Element in Sorted Matrix
- you can binary search on the value itself, between the smallest and the biggest number in the matrix
- the smallest number is in the first column of some row, and the biggest is in the last column of some row
- to test a value `x`, count how many numbers are less than or equal to `x`
- each row is sorted, so binary search each row to count its numbers that are at most `x`
- the median is the smallest value whose count is at least `(r * c + 1) / 2`

Algorithm:
- the median is the number that has exactly `(r * c + 1) / 2` numbers at or below it
- we can't sort everything (too slow), so we guess the answer and check the guess
- the answer is somewhere between the smallest and the biggest number in the matrix, so that's our search range
- guess the middle of the range, and count how many numbers in the matrix are at most that guess
- to count fast, each row is sorted, so binary search each row for how many of its numbers are at most the guess
- if the count is at least `(r * c + 1) / 2`, the guess is big enough, so the answer is the guess or smaller, and we shrink the range to the left half including the guess
- if the count is less, the guess is too small, so the answer is bigger, and we shrink the range to the right half after the guess
- repeat until the range is one number, and that number is the median

Constraints:
- 1 <= r, c <= 400
- 1 <= matrix[i][j] <= 2000
- r * c is odd

Examples:
matrixMedian([[1, 3, 5], [2, 6, 9], [3, 6, 9]]); // 5, the sorted numbers are 1, 2, 3, 3, 5, 6, 6, 9, 9
matrixMedian([[1], [2], [3]]);                   // 2
matrixMedian([[7]]);                             // 7

TODO time:
TODO space:
*/

function matrixMedian(matrix) {
  let left = Infinity;
  let right = -Infinity;
  for (const row of matrix) {
    left = Math.min(left, row[0]);
    right = Math.max(right, row[row.length - 1]);
  }

  const rows = matrix.length;
  const cols = matrix[0].length;
  const needed = (rows * cols + 1) / 2;

  while (left < right) {
    const mid = Math.floor((left + right) / 2);
    let count = 0;

    for (const row of matrix) {
      let l = 0;
      let r = row.length;
      while (l < r) {
        const m = Math.floor((l + r) / 2);
        if (row[m] <= mid) {
          l = m + 1;
        } else {
          r = m;
        }
      }
      count += l;
    }

    if (count < needed) {
      left = mid + 1;
    } else {
      right = mid;
    }
  }

  return left;
}

module.exports = matrixMedian;
