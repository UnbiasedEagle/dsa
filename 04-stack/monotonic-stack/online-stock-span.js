/*
Online Stock Span
https://leetcode.com/problems/online-stock-span/

Input:
- calls to `next(price)`, one per day, each giving that day's stock price

Goal:
- for each new price, find the span: how many consecutive days (going back from today, including today) the price was less than or equal to today's price

Output:
- `next(price)` returns the span of today's price as a number

Rules:
- this is a class: prices arrive one at a time and you only see the past, never the future
- today always counts, so the smallest span is 1
- "less than or equal" means an equal price still counts toward the span
- the span stops at the first earlier day with a strictly higher price

Algorithm:
- keep a stack of prices that are still "blocking", each stored together with its span
- when a new price arrives, start with span 1 for today
- while the price on top of the stack is less than or equal to today's, pop it and add its span to today's span, because all those days are now covered
- then push today's price with its span
- the span you computed is the answer for today

Constraints:
- 1 <= price <= 10^5
- at most 10^4 calls to `next`

Examples:
const spanner = new StockSpanner();
spanner.next(100); // 1
spanner.next(80);  // 1
spanner.next(60);  // 1
spanner.next(70);  // 2
spanner.next(60);  // 1
spanner.next(75);  // 4
spanner.next(85);  // 6

TODO time:
TODO space:
*/

class StockSpanner {
  constructor() {
    this.stack = [];
  }

  next(price) {
    let span = 1;
    while (
      this.stack.length > 0 &&
      this.stack[this.stack.length - 1][0] <= price
    ) {
      span += this.stack.pop()[1];
    }
    this.stack.push([price, span]);
    return span;
  }
}

module.exports = StockSpanner;
