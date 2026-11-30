/*
Magnetic Force Between Two Balls
https://leetcode.com/problems/magnetic-force-between-two-balls/

Input:
- `position`: an array of integers, the positions of the baskets on a line (not sorted, all different)
- `m`: the number of balls to place, one ball per basket

Goal:
- place the `m` balls in the baskets so the smallest distance between any two balls is as large as possible

Output:
- that largest possible minimum distance, as a number

Rules:
- the force between two balls is the distance between their baskets
- sort `position` first, so neighbors in the array are neighbors on the line
- if a distance `d` works, any smaller distance also works

Constraints:
- n == position.length
- 2 <= n <= 10^5
- 1 <= position[i] <= 10^9
- all positions are different
- 2 <= m <= n

Examples:
maxDistance([1, 2, 3, 4, 7], 3);             // 3, balls at 1, 4, 7
maxDistance([5, 4, 3, 2, 1, 1000000000], 2); // 999999999, balls at 1 and 1000000000

TODO time:
TODO space:
*/

function maxDistance(position, m) {
  // setup
  // TODO: sort `position` in increasing order
  position.sort((a, b) => a - b);
  // TODO: set `left` to the smallest possible distance, which is 1
  let left = 1;

  // TODO: set `right` to the largest possible distance, which is the last position minus the first
  let right = position[position.length - 1] - position[0];

  // TODO: create `answer` to remember the best distance that worked
  let answer = 0;

  // main loop
  // TODO: while `left` is not past `right`, pick the middle distance
  while (left <= right) {
    const mid = Math.floor((left + right) / 2);

    // TODO: place the first ball in the first basket and remember that basket as the last one used
    let count = 1;
    let last = position[0];

    // TODO: go through the rest of the baskets in order
    for (let i = 1; i < position.length; i++) {
      // TODO: if a basket is at least the middle distance away from the last used one, place a ball there and make it the last used
      if (position[i] - last >= mid) {
        count++;
        last = position[i];
      }
    }

    // TODO: if all `m` balls were placed, the middle distance works, so save it as `answer` and try a bigger distance
    if (count >= m) {
      answer = mid;
      left = mid + 1;
    } else {
      // TODO: otherwise the middle distance is too big, so try a smaller one
      right = mid - 1;
    }
  }

  // return
  // TODO: return `answer`
  return answer;
}

module.exports = maxDistance;
