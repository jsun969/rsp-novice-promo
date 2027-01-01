import type { Question } from "../types";

export const vector: Question[] = [
  {
    id: "vector-grow", pool: "vector", topic: "Vector amortised time", short: "Vector", difficulty: 1,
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
      ["Does every push cost the same? Why?", "No. Most only write one item, but the one that finds it full has to copy everything."],
    ],
    ref: "ADM p. 70 to 71",
  },
  {
    id: "vector-proof", pool: "vector", topic: "Vector amortised time", short: "Vector", difficulty: 3,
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
    id: "vector-array", pool: "vector", topic: "Vector amortised time", short: "Vector", difficulty: 1,
    ask: "What is the difference between a normal array and a vector?",
    listen: [
      "A normal array has a fixed size. A vector grows when it needs to.",
      "A vector keeps an array inside, usually with some spare room.",
      "Size is how many items it holds. Capacity is how many would fit.",
    ],
    cost: [["Access by index, both", "O(1)"], ["Push to a vector, amortised", "O(1)"], ["Push when full", "O(n)"]],
    why: [
      ["Why does a vector keep spare room?", "So most pushes only write one item and nothing has to move."],
      ["Why is reading by index still O(1)?", "The items still sit side by side in one block."],
      ["Why does it have to copy everything when it grows?", "The items must stay in one block, and the old block has no room."],
    ],
    ref: "ADM p. 70 to 71",
  },
  {
    id: "vector-amortised", pool: "vector", topic: "Vector amortised time", short: "Vector", difficulty: 2,
    ask: "What does amortised time mean? Explain it using a vector.",
    listen: [
      "The average cost per operation over a long run of operations.",
      "Most pushes cost 1. A few cost a lot because everything is copied.",
      "Spread across all the pushes, the cost is constant.",
    ],
    cost: [["One push, worst", "O(n)"], ["One push, amortised", "O(1)"], ["n pushes in total", "O(n)"]],
    why: [
      ["Why is it fair to spread the cost?", "An expensive push can only happen after many cheap ones, so they pay for it."],
      ["Why do expensive pushes get rarer?", "Capacity doubles, so each gap between resizes is twice as long as the last."],
      ["Why is amortised O(1) not the same as always O(1)?", "One single push can still be O(n). Only the total is guaranteed."],
    ],
    ref: "ADM p. 70 to 71",
  },
  {
    id: "vector-front", pool: "vector", topic: "Vector amortised time", short: "Vector", difficulty: 2,
    ask: "Why is adding to the end of a vector cheap, but adding to the front expensive?",
    listen: [
      "The end usually has spare room, so nothing moves.",
      "Adding at the front shifts every item along by one.",
      "The end is O(1) amortised. The front is O(n) every time.",
    ],
    cost: [["Add at the end, amortised", "O(1)"], ["Add at the front", "O(n)"], ["Remove from the end", "O(1)"]],
    why: [
      ["Why does every item have to shift?", "Items must stay side by side and in order, so the first slot has to be freed."],
      ["Why does amortised cost not rescue adding at the front?", "Every single one shifts everything. There are no cheap ones to spread the cost over."],
      ["Why is adding at the end only amortised O(1)?", "Sometimes it is full and has to copy everything to a bigger block."],
    ],
    ref: "ADM p. 70 to 71",
  },
  {
    id: "vector-double", pool: "vector", topic: "Vector amortised time", short: "Vector", difficulty: 3,
    ask: "Why does a vector double its size, and not just add a fixed number of slots?",
    listen: [
      "Doubling makes resizes rarer as the vector grows.",
      "Total copying with doubling stays under 2n.",
      "Adding a fixed number means resizing at a steady rate, and each copy gets bigger.",
    ],
    cost: [["Doubling, n pushes", "O(n)"], ["Fixed growth, n pushes", "O(n²)"], ["Resizes when doubling", "O(log n)"]],
    why: [
      ["Why is fixed growth O(n²) in total?", "There are about n resizes divided by a constant, and each copies up to n items."],
      ["Why are there only log n resizes when doubling?", "You can only double about log n times before reaching n."],
      ["What is the downside of doubling?", "Just after a resize, about half of the space is empty."],
    ],
    ref: "ADM p. 70 to 71",
  },
  {
    id: "vector-factor", pool: "vector", topic: "Vector amortised time", short: "Vector", difficulty: 4,
    ask: "Pushing is O(1) amortised when a vector doubles. Is that still true if it grows by 1.5 times? Explain why.",
    listen: [
      "Yes, any fixed multiple above 1 works.",
      "The copies form a series where each one is a fixed fraction of the next.",
      "That series adds up to a constant times n.",
    ],
    cost: [["Grow by any multiple, per push", "O(1) amortised"], ["Grow by a fixed amount, per push", "O(n) amortised"]],
    why: [
      ["Why does the series stay small?", "The last copy is the biggest and each earlier one shrinks by the same ratio, so the sum is a constant times the last."],
      ["What do you gain and lose with 1.5?", "Less empty space, but more resizes and more copying."],
      ["Why does adding a fixed amount break the argument?", "Copies then grow by a constant step, like 10, 20, 30, and that adds up to about n²."],
    ],
    ref: "ADM p. 70 to 71",
  },
];
