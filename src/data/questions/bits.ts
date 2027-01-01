import type { Question } from "../types";

export const bits: Question[] = [
  {
    id: "bits-basics", pool: "bits", topic: "Bit manipulation", short: "Bits", difficulty: 2,
    ask: "What do AND, OR, XOR and shifting do to bits? How could they check one bit, or turn it on?",
    listen: [
      "AND gives 1 if both bits are 1, OR if either is, XOR if they differ. Shifting moves every bit along.",
      "Shift a 1 into place to get a mask with only that bit on.",
      "AND with the mask checks the bit, OR turns it on, XOR flips it.",
    ],
    cost: [["Each operation", "O(1)"], ["Count set bits, x & (x - 1)", "O(set bits)"]],
    why: [
      ["Why does OR set a bit without touching the others?", "Anything OR 0 stays the same, and anything OR 1 becomes 1. The mask is 1 only at the bit you want."],
      ["Why does x & (x - 1) remove the lowest set bit?", "Subtracting 1 turns that bit off and every 0 below it on. AND wipes all of them and keeps the higher bits."],
      ["How does that test for a power of two, and why?", "A power of two has one set bit, so the result is 0. Check x is above 0 as well."],
    ],
    ref: "CTCI chapter 5",
  },
  {
    id: "bits-negative", pool: "bits", topic: "Bit manipulation", short: "Bits", difficulty: 4,
    ask: "How does a computer store negative integers? What does x & -x give you?",
    listen: [
      "Two's complement: flip every bit, then add 1.",
      "In 4 bits, 3 is 0011 and -3 is 1101.",
      "x & -x keeps only the lowest set bit.",
    ],
    cost: [["Each operation", "O(1)"], ["Range, 32 bits", "-2³¹ to 2³¹ - 1"]],
    why: [
      ["Why not just use one bit for the sign?", "You get two zeros and need separate circuits. In two's complement normal addition just works."],
      ["Why does x & -x leave only the lowest set bit?", "Flipping and adding 1 restores the lowest set bit and the 0s below it. Everything above stays flipped, so AND clears it."],
      ["Why are there two kinds of right shift?", "Arithmetic copies the sign bit, which keeps negatives negative. Logical fills with 0 and treats it as raw bits."],
    ],
    ref: "CTCI chapter 5",
  },
  {
    id: "bits-mask", pool: "bits", topic: "Bit manipulation", short: "Bits", difficulty: 1,
    ask: "What is a bit mask, and what is it for?",
    listen: [
      "A number whose 1s mark the bits you care about.",
      "Combine it with another number using AND, OR or XOR.",
      "It lets you check or change some bits and leave the rest alone.",
    ],
    cost: [["Apply a mask", "O(1)"], ["Make a mask for one bit", "O(1)"]],
    why: [
      ["Why does AND with a mask keep only some bits?", "Anything AND 0 is 0, and anything AND 1 stays as it is."],
      ["Why does OR turn bits on?", "Anything OR 1 is 1, and anything OR 0 stays as it is."],
      ["Why are these O(1)?", "The number has a fixed number of bits and the processor handles them all at once."],
    ],
    ref: "CTCI chapter 5",
  },
  {
    id: "bits-shift", pool: "bits", topic: "Bit manipulation", short: "Bits", difficulty: 2,
    ask: "What happens to a number when you shift its bits left or right?",
    listen: [
      "Left by one doubles it, as long as nothing falls off the end.",
      "Right by one halves it and rounds down.",
      "For example, 5 is 101. Left gives 1010, which is 10. Right gives 10, which is 2.",
    ],
    cost: [["One shift", "O(1)"], ["Look at every bit of n", "O(log n)"]],
    why: [
      ["Why does shifting left double the number?", "Each bit moves to a place worth twice as much."],
      ["Why does shifting right round down?", "The last bit falls off, and it was the part that made the number odd."],
      ["Why does n have about log n bits?", "Each extra bit doubles how high you can count."],
    ],
    ref: "CTCI chapter 5",
  },
  {
    id: "bits-xor-rules", pool: "bits", topic: "Bit manipulation", short: "Bits", difficulty: 3,
    ask: "What is special about XOR? What do you get when you XOR a number with itself, or with 0?",
    listen: [
      "XOR gives 1 when the two bits differ.",
      "A number XOR itself is 0. A number XOR 0 is itself.",
      "So doing the same XOR twice brings you back to the start.",
    ],
    cost: [["One XOR", "O(1)"], ["XOR n numbers together", "O(n)"]],
    why: [
      ["Why is a number XOR itself 0?", "Every bit matches itself, and matching bits give 0."],
      ["Why does the order not matter when you XOR many numbers?", "Each result bit only depends on whether the number of 1s in that place is odd or even."],
      ["Why does XOR flip bits where AND and OR cannot?", "XOR with 1 turns 0 into 1 and 1 into 0. AND and OR each push bits only one way."],
    ],
    ref: "CTCI chapter 5",
  },
  {
    id: "bits-power", pool: "bits", topic: "Bit manipulation", short: "Bits", difficulty: 4,
    ask: "What do powers of two look like in binary, and why does x & (x - 1) give 0 for them?",
    listen: [
      "A power of two has exactly one bit on.",
      "Subtracting 1 turns that bit off and all the lower ones on.",
      "The two share no bits, so AND gives 0.",
    ],
    cost: [["The check", "O(1)"], ["Count bits this way", "O(set bits)"]],
    why: [
      ["What does x & (x - 1) do to other numbers?", "It removes the lowest bit that is on and keeps the rest."],
      ["Why does 0 need its own check?", "0 & anything is 0, so it passes, but 0 is not a power of two."],
      ["Why does subtracting 1 change all the lower bits?", "It borrows from the lowest bit that is on, and every 0 below it becomes 1."],
    ],
    ref: "CTCI chapter 5",
  },
];
