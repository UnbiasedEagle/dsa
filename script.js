/**
 * @param {number[]} bloomDay
 * @param {number} m
 * @param {number} k
 * @return {number}
 */
var minDays = function (bloomDay, m, k) {
  if (m * k > bloomDay.length) return -1;

  function canMake(day) {
    let bouquets = 0;
    let flowers = 0;
    for (let bloom of bloomDay) {
      if (bloom <= day) {
        flowers++;
        if (flowers === k) {
          bouquets++;
          flowers = 0;
        }
      } else {
        flowers = 0;
      }
    }
    return bouquets >= m;
  }

  let left = Math.min(...bloomDay);
  let right = Math.max(...bloomDay);
  let ans = -1;
  while (left <= right) {
    const mid = Math.floor((left + right) / 2);
    if (canMake(mid)) {
      ans = mid;
      right = mid - 1;
    } else {
      left = mid + 1;
    }
  }
  return ans;
};
