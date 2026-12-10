/*
Daily Temperatures
https://leetcode.com/problems/daily-temperatures/

Input:
- `temperatures`: an array of integers, `temperatures[i]` is the temperature on day `i`

Goal:
- for each day, find how many days you have to wait until a warmer day

Output:
- an array the same length as `temperatures`, where slot `i` holds the number of days to wait after day `i`, or 0 if no warmer day ever comes

Rules:
- "warmer" means strictly higher, an equal temperature doesn't count
- the answer is a number of days (a distance between positions), not the warmer temperature itself, so store positions (indices) on the stack

Algorithm:
- this is the same idea as Next Greater Element: keep a stack of days that are still waiting for a warmer day
- going through the days from left to right, when a new day arrives, check the day on top of the stack
- if the new day is warmer than that waiting day, that day's wait is over: its answer is the new day's position minus the waiting day's position
- pop it and check the next waiting day, and keep going while the new day is still warmer
- then push the new day, since it now waits for its own warmer day
- days still on the stack at the end never found a warmer day, so their answer stays 0

Constraints:
- 1 <= temperatures.length <= 10^5
- 30 <= temperatures[i] <= 100

Examples:
dailyTemperatures([73, 74, 75, 71, 69, 72, 76, 73]); // [1, 1, 4, 2, 1, 1, 0, 0]
dailyTemperatures([30, 40, 50, 60]);                 // [1, 1, 1, 0]
dailyTemperatures([30, 60, 90]);                     // [1, 1, 0]

TODO time:
TODO space:
*/

function dailyTemperatures(temperatures) {
  const result = new Array(temperatures.length).fill(0);
  const stack = [
    [temperatures[temperatures.length - 1], temperatures.length - 1],
  ];

  for (let i = temperatures.length - 2; i >= 0; i--) {
    while (stack.length > 0 && temperatures[i] >= stack[stack.length - 1][0]) {
      stack.pop();
    }
    if (stack.length > 0) {
      result[i] = stack[stack.length - 1][1] - i;
    }
    stack.push([temperatures[i], i]);
  }
  return result;
}

module.exports = dailyTemperatures;
