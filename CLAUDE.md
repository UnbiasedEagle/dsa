# DSA practice instructions

I practice DSA in JavaScript from the NeetCode 250 list (https://neetcode.io/practice/practice/neetcode250). I write all the code by hand. You create the problem files and review.

## Creating a problem

File path: `<nn>-<topic>/<difficulty>/<problem-slug>.js` where difficulty is `easy`, `medium` or `hard`. Within a topic, do all easy problems first, then medium, then hard.

1. Header comment, with the problem broken into small pieces:
   - title and LeetCode link
   - Input, Goal, Output, Rules, Algorithm, Constraints, Examples, each a short list
   - `TODO time:` and `TODO space:` for me to fill in
2. Empty function. Inside it, only the next `// TODO:` step, with a blank line under it.
   - a step says what to do, not the code
   - add the next step only after I say "done" or "check"
3. `module.exports = <function>` at the end.

Don't add test-case TODOs or any other scaffolding. Never write the solution unless I ask.

## Reviewing

When I say "check": read the file, run it on the examples and edge cases, then review correctness, edge cases and complexity. Give hints, not the full answer, unless I ask.

## Tracking

- `PROGRESS.md` is the checklist. Add a topic's section when we reach it. I tick problems off myself.
- After a problem, create the next unchecked one.
- Before every commit, remove the `// TODO:` step comments from the solved file.
