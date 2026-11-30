/*
Allocate Minimum Number of Pages
https://www.geeksforgeeks.org/problems/allocate-minimum-number-of-pages0937/1

Input:
- `arr`: an array of integers, `arr[i]` is the number of pages in book `i`
- `k`: the number of students

Goal:
- give the books to the `k` students so the student with the most pages has as few pages as possible

Output:
- that smallest possible maximum number of pages, or -1 if it can't be done

Rules:
- every student gets at least one book
- every book goes to exactly one student
- each student gets books that are next to each other in `arr`, in order
- if there are fewer books than students (`arr.length < k`), return -1
- the answer is at least the biggest single book, and at most the sum of all pages
- a bigger page limit is always easier, so "this limit works" is false for small limits and true from some limit upward

Constraints:
- 1 <= arr.length, k <= 10^6
- 1 <= arr[i] <= 10^3

Examples:
findPages([12, 34, 67, 90], 2); // 113, students get [12, 34, 67] and [90]
findPages([15, 17, 20], 5);     // -1, more students than books

TODO time:
TODO space:
*/

function findPages(arr, k) {
  if (arr.length < k) return -1;

  let left = Math.max(...arr);
  let right = arr.reduce((sum, pages) => sum + pages, 0);
  let answer = right;

  while (left <= right) {
    const mid = Math.floor((left + right) / 2);

    let students = 1;
    let pages = 0;

    for (const book of arr) {
      if (pages + book > mid) {
        students++;
        pages = book;
      } else {
        pages += book;
      }
    }

    if (students <= k) {
      answer = mid;
      right = mid - 1;
    } else {
      left = mid + 1;
    }
  }

  return answer;
}

module.exports = findPages;
