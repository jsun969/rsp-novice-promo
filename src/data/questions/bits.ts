import type { Question } from "../types";

export const bits: Question[] = [
  {
    id: "bits-basics", pool: "bits", topic: "Bit manipulation", short: "Bits", difficulty: "easy",
    ask: "How do you check, set, clear and toggle bit i of a number?",
    listen: [
      "Check: (x >> i) & 1. Set: x | (1 << i).",
      "Clear: x & ~(1 << i). Toggle: x ^ (1 << i).",
      "Explains that 1 << i is a mask with only bit i on.",
    ],
    cost: [["Each operation", "O(1)"], ["Count set bits, x & (x - 1)", "O(set bits)"]],
    why: [
      ["Why does OR set a bit without touching the others?", "Anything OR 0 stays the same, and anything OR 1 becomes 1. The mask is 1 only at bit i."],
      ["Why does x & (x - 1) remove the lowest set bit?", "Subtracting 1 turns that bit off and every 0 below it on. AND wipes all of them and keeps the higher bits."],
      ["How does that test for a power of two, and why?", "A power of two has one set bit, so the result is 0. Check x is above 0 as well."],
    ],
    ref: "CTCI chapter 5",
  },
  {
    id: "bits-xor", pool: "bits", topic: "Bit manipulation", short: "Bits", difficulty: "medium",
    ask: "Every number in an array appears twice, except one. Find it without using extra space.",
    listen: [
      "XOR everything together. What is left is the single number.",
      "A number XOR itself is 0, and a number XOR 0 is itself.",
      "Traces a small example in binary.",
    ],
    cost: [["XOR, time", "O(n)"], ["XOR, space", "O(1)"], ["Hash set, space", "O(n)"]],
    why: [
      ["Why does the order of the numbers not matter?", "XOR can be reordered and regrouped freely, so each pair can be brought together to make 0."],
      ["Why does this fail if the others appear three times?", "Two copies cancel and one is left, so every number stays in the mix."],
      ["Now two numbers appear once. How, and why does it work?", "XOR all gives a XOR b. Any set bit in it is where they differ. Split the array on that bit and XOR each group."],
    ],
    ref: "CTCI chapter 5",
  },
  {
    id: "bits-negative", pool: "bits", topic: "Bit manipulation", short: "Bits", difficulty: "hard",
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
];
