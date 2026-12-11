/*
Largest Rectangle in Histogram
https://leetcode.com/problems/largest-rectangle-in-histogram/

Input:
- `heights`: an array of integers, `heights[i]` is the height of the bar at position `i`, every bar has width 1

Goal:
- find the area of the largest rectangle that fits inside the histogram

Output:
- a single number, the largest area

Rules:
- the rectangle is made of consecutive bars side by side
- its height is limited by the shortest bar it covers
- area = height * number of bars covered

Algorithm:
- for each bar, the biggest rectangle that uses its full height reaches left and right until it hits a shorter bar
- so for every bar we need to know where the first shorter bar is on the left and on the right
- keep a stack of bars (their positions) with heights going up, these are bars whose rectangle can still grow to the right
- when a new bar is shorter than the bar on top, that top bar can't grow any further: pop it and calculate its rectangle
- its height is the popped bar's height, its right edge is just before the new bar, its left edge is just after the bar now on top of the stack (or the very start if the stack is empty)
- keep popping while the new bar is shorter, then push the new bar
- at the end, bars left on the stack could stretch to the very end, so pop them the same way
- the answer is the largest area seen

Constraints:
- 1 <= heights.length <= 10^5
- 0 <= heights[i] <= 10^4

Examples:
largestRectangleArea([2, 1, 5, 6, 2, 3]); // 10
largestRectangleArea([2, 4]);             // 4
largestRectangleArea([1, 1]);             // 2

TODO time:
TODO space:
*/

function largestRectangleArea(heights) {
  let maxArea = 0;
  const stack = [];

  for (let i = 0; i < heights.length; i++) {
    while (stack.length > 0 && heights[i] < heights[stack[stack.length - 1]]) {
      const height = heights[stack.pop()];
      const width = stack.length === 0 ? i : i - stack[stack.length - 1] - 1;
      maxArea = Math.max(maxArea, height * width);
    }
    stack.push(i);
  }

  while (stack.length > 0) {
    const height = heights[stack.pop()];
    const width =
      stack.length === 0
        ? heights.length
        : heights.length - stack[stack.length - 1] - 1;
    maxArea = Math.max(maxArea, height * width);
  }

  return maxArea;
}

module.exports = largestRectangleArea;
