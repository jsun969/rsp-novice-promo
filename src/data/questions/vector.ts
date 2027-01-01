import type { Question } from "../types";

export const vector: Question[] = [
  {
    id: "vector-grow", pool: "vector", topic: "Vector amortised time", short: "Vector", difficulty: "easy",
    ask: "What happens inside a vector when you push to it and it is already full?",
    listen: [
      "Allocates a bigger block, usually double, and moves everything across.",
      "Frees the old block, then adds the new item.",
      "That one push is O(n), but pushes are O(1) amortised.",
    ],
    cost: [["Push, amortised", "O(1)"], ["Push, worst single", "O(n)"], ["Access by index", "O(1)"], ["Insert at front", "O(n)"]],
    why: [
      ["Why double it? Why not add 10 slots each time?", "Adding 10 means a resize every 10 pushes, so total copying is O(n²). Doubling keeps total copying O(n)."],
      ["Why can it not just extend the block it already has?", "The memory right after it may belong to something else, and the array has to stay contiguous."],
      ["Why might a real-time system care about this?", "A single push can still take O(n). Reserving capacity up front avoids the spike."],
    ],
    ref: "ADM p. 70 to 71",
  },
  {
    id: "vector-proof", pool: "vector", topic: "Vector amortised time", short: "Vector", difficulty: "medium",
    ask: "People say pushing to a vector is O(1) amortised. Convince me.",
    listen: [
      "Resizes happen at sizes 1, 2, 4, 8 and so on up to n.",
      "Total copies are 1 + 2 + 4 + ... + n, which is less than 2n.",
      "O(n) work spread across n pushes is O(1) each.",
    ],
    cost: [["n pushes in total", "O(n)"], ["Each push, amortised", "O(1)"], ["Number of resizes", "O(log n)"]],
    why: [
      ["Why does 1 + 2 + 4 up to n come to less than 2n?", "Each term is as big as all earlier terms together plus one. Working back from n: n + n/2 + n/4 and so on approaches 2n."],
      ["Why is amortised not the same as average case?", "Amortised is a guarantee over any sequence of operations. Average case relies on assumptions about the input."],
      ["Would growing by 1.5 times still be O(1)? Why?", "Yes. Any constant factor above 1 gives a geometric series. 1.5 wastes less memory but copies more."],
    ],
    ref: "ADM p. 70 to 71",
  },
  {
    id: "vector-shrink", pool: "vector", topic: "Vector amortised time", short: "Vector", difficulty: "hard",
    ask: "A vector doubles when full. Say I also halve it as soon as it is half full. What goes wrong?",
    listen: [
      "At the boundary, push then pop then push resizes every time.",
      "Each of those operations costs O(n), so amortised O(1) is lost.",
      "Fix: only halve when it drops to a quarter full.",
    ],
    cost: [["Bad policy, per operation", "O(n)"], ["Shrink at a quarter", "O(1) amortised"]],
    why: [
      ["Why does waiting for a quarter fix it?", "After any resize the array is about half full, so it takes O(n) cheap operations before the next resize. They pay for it."],
      ["Why is a normal growing vector O(1) amortised in the first place?", "Copies total 1 + 2 + 4 + ... + n, less than 2n, across n pushes."],
      ["Why do many libraries never shrink by themselves?", "The space is often needed again, and shrinking moves elements, which breaks pointers into the array."],
    ],
    ref: "ADM p. 70 to 71",
  },
];
