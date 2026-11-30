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
  // setup
  // TODO: if there are fewer books than students, return -1
  if (arr.length < k) return -1;

  // TODO: set `left` to the biggest single book
  let left = Math.max(...arr);

  // TODO: set `right` to the sum of all pages
  let right = arr.reduce((sum, pages) => sum + pages, 0);
  // TODO: create `answer` to remember the best limit that worked
  let answer = right;

  // main loop
  // TODO: while `left` is not past `right`, pick the middle page limit
  while (left <= right) {
    const mid = Math.floor((left + right) / 2);

    // TODO: start with 1 student and 0 pages given to them
    let students = 1;
    let pages = 0;

    // TODO: go through the books in order
    for (const book of arr) {
      // TODO: if adding the book would pass the middle limit, move on to a new student and start their pages with this book
      if (pages + book > mid) {
        students++;
        pages = book;
      } else {
        // TODO: otherwise add the book's pages to the current student
        pages += book;
      }
    }

    // TODO: if the students needed are at most `k`, the middle limit works, so save it as `answer` and try a smaller limit
    if (students <= k) {
      answer = mid;
      right = mid - 1;
    } else {
      // TODO: otherwise the middle limit is too small, so try a bigger one
      left = mid + 1;
    }
  }

  // TODO: start with 1 student and 0 pages given to them

  // TODO: go through the books in order

  // TODO: if adding the book would pass the middle limit, move on to a new student and start their pages with this book

  // TODO: otherwise add the book's pages to the current student

  // TODO: if the students needed are at most `k`, the middle limit works, so save it as `answer` and try a smaller limit

  // TODO: otherwise the middle limit is too small, so try a bigger one

  // return
  // TODO: return `answer`
  return answer;
}

module.exports = findPages;
