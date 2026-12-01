/*
Search a 2D Matrix II
https://leetcode.com/problems/search-a-2d-matrix-ii/

Input:
- `matrix`: a 2D array of integers with `m` rows and `n` columns
- `target`: an integer to look for

Goal:
- find out if `target` is in `matrix`

Output:
- `true` if `target` is in the matrix, `false` otherwise

Rules:
- each row is sorted in increasing order, left to right
- each column is sorted in increasing order, top to bottom
- unlike Search a 2D Matrix, a row does not start above where the previous row ended, so you can't treat the matrix as one sorted line
- start from a corner where one direction gets bigger and the other gets smaller, like the top-right corner
- at that corner, a number that is too big means the whole column below it is too big, and a number that is too small means the whole row to its left is too small
- so each step removes one row or one column

Constraints:
- m == matrix.length
- n == matrix[i].length
- 1 <= n, m <= 300
- -10^9 <= matrix[i][j] <= 10^9
- all the numbers in each row are sorted in increasing order
- all the numbers in each column are sorted in increasing order
- -10^9 <= target <= 10^9

Examples:
searchMatrix([[1, 4, 7, 11, 15], [2, 5, 8, 12, 19], [3, 6, 9, 16, 22], [10, 13, 14, 17, 24], [18, 21, 23, 26, 30]], 5);  // true
searchMatrix([[1, 4, 7, 11, 15], [2, 5, 8, 12, 19], [3, 6, 9, 16, 22], [10, 13, 14, 17, 24], [18, 21, 23, 26, 30]], 20); // false
searchMatrix([[-5]], -5);                                                                                                // true

TODO time:
TODO space:
*/

function searchMatrix(matrix, target) {
  let row = 0;
  let col = matrix[0].length - 1;

  while (row < matrix.length && col >= 0) {
    if (matrix[row][col] === target) {
      return true;
    } else if (matrix[row][col] > target) {
      col--;
    } else {
      row++;
    }
  }

  return false;
}

module.exports = searchMatrix;
