/*
Search a 2D Matrix
https://leetcode.com/problems/search-a-2d-matrix/

Input:
- `matrix`: a 2D array of integers with `m` rows and `n` columns
- `target`: an integer to look for

Goal:
- find out if `target` is in `matrix`

Output:
- `true` if `target` is in the matrix, `false` otherwise

Rules:
- each row is sorted in increasing order
- the first number of each row is bigger than the last number of the row above
- so if you read the rows one after another, all `m * n` numbers are in one sorted line
- treat the matrix as that line: index `i` in the line is row `Math.floor(i / n)` and column `i % n`
- you must do it in O(log(m * n)) time

Constraints:
- m == matrix.length
- n == matrix[i].length
- 1 <= m, n <= 100
- -10^4 <= matrix[i][j], target <= 10^4

Examples:
searchMatrix([[1, 3, 5, 7], [10, 11, 16, 20], [23, 30, 34, 60]], 3);  // true
searchMatrix([[1, 3, 5, 7], [10, 11, 16, 20], [23, 30, 34, 60]], 13); // false
searchMatrix([[1]], 1);                                                // true

TODO time:
TODO space:
*/

function searchMatrix(matrix, target) {
  const rows = matrix.length;
  const cols = matrix[0].length;

  let left = 0;
  let right = rows * cols - 1;

  while (left <= right) {
    const mid = Math.floor((left + right) / 2);

    const row = Math.floor(mid / cols);
    const col = mid % cols;

    if (matrix[row][col] === target) {
      return true;
    } else if (matrix[row][col] < target) {
      left = mid + 1;
    } else {
      right = mid - 1;
    }
  }

  return false;
}

module.exports = searchMatrix;
