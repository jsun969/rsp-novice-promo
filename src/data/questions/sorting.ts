import type { Question } from "../types";

export const sorting: Question[] = [
  {
    id: "merge-walk", pool: "sort", topic: "Merge sort", short: "Merge", difficulty: "medium",
    ask: "Walk me through merge sort on 5, 2, 4, 1. Explain exactly how the merge step works.",
    listen: [
      "Splits to [5, 2] and [4, 1], then to single items, which are already sorted.",
      "Merges back to [2, 5] and [1, 4], then [1, 2, 4, 5].",
      "Merge compares the two front items, takes the smaller, and repeats. Leftovers are copied over.",
    ],
    cost: [["Best, average, worst", "O(n log n)"], ["Extra space, arrays", "O(n)"], ["One merge level", "O(n)"]],
    why: [
      ["Why are there log n levels?", "The size halves each level, and n can be halved log n times before reaching 1."],
      ["Why is each level O(n)?", "Every element belongs to exactly one subarray per level and is copied once in that level's merges."],
      ["Why does it need extra space for arrays?", "Merging into the same array would overwrite left half items before they have been used."],
      ["Why is it good for linked lists?", "Merging only reads from the front, so no random access is needed, and nodes can be relinked without a buffer."],
      ["What makes it stable, and where is that in the code?", "On a tie, take from the left half. That is the less than or equal in the comparison."],
    ],
    ref: "ADM p. 127 to 130",
  },
  {
    id: "merge-choose", pool: "sort", topic: "Merge sort", short: "Merge", difficulty: "medium",
    ask: "Explain how merge sort works. When would you pick it over quicksort?",
    listen: [
      "Split in half, sort each half recursively, merge the two sorted halves.",
      "Pick it for a guaranteed O(n log n), a stable sort, linked lists, or data too big for memory.",
      "Gives up O(n) extra space on arrays.",
    ],
    cost: [["Merge sort, worst", "O(n log n)"], ["Quicksort, average", "O(n log n)"], ["Quicksort, worst", "O(n²)"], ["Merge sort space", "O(n)"]],
    why: [
      ["Why is merge sort never O(n²)?", "It always splits exactly in half, whatever the values are, so the depth is always log n."],
      ["Then why is quicksort often faster in practice?", "Its inner loop is simpler, it works in place and it is cache friendly. Big O hides those constants."],
      ["Why would anyone care about stability?", "Sort by name, then by grade. A stable sort keeps names in order within each grade."],
      ["Why can no comparison sort beat n log n in the worst case?", "There are n! possible orders and each comparison at best halves them. log of n! is about n log n."],
    ],
    ref: "ADM p. 127 to 137",
  },
  {
    id: "quick-walk", pool: "sort", topic: "Quicksort", short: "Quick", difficulty: "medium",
    ask: "Walk me through quicksort. Spend most of your time on how partition works.",
    listen: [
      "Pick a pivot. Smaller items go left, larger or equal go right.",
      "Partition is one linear scan that swaps smaller items behind a moving boundary.",
      "Swap the pivot into the boundary, then recurse on each side.",
    ],
    cost: [["Best, average", "O(n log n)"], ["Worst", "O(n²)"], ["Partition", "O(n)"], ["Stack, average", "O(log n)"]],
    why: [
      ["Why is the pivot finished after one partition?", "Everything smaller is on its left and everything else on its right, so it is already in its final position."],
      ["Why can it be O(n²)? Give me an input that does it.", "A sorted array with the last item as pivot. Each partition removes only one item, so depth is n."],
      ["Why does a random pivot help if the worst case still exists?", "No fixed input triggers it any more. It depends on bad luck, and the expected time is O(n log n) on every input."],
      ["Why is there no merge step?", "Partition does the ordering before the recursion, so sorted sides are already in place."],
      ["Why does it use stack space if it sorts in place?", "Recursion. O(log n) on average, O(n) at worst. Recursing into the smaller side first and looping on the other caps it at O(log n)."],
    ],
    ref: "ADM p. 130 to 135",
  },
  {
    id: "quick-equal", pool: "sort", topic: "Quicksort", short: "Quick", difficulty: "hard",
    ask: "Explain quicksort, then tell me what happens when every value in the array is the same.",
    listen: [
      "Pivot, partition, recurse on both sides.",
      "With a basic two-way partition, all the equal items land on one side.",
      "Each call removes one item, so it becomes O(n²). Three-way partition fixes it.",
    ],
    cost: [["Average", "O(n log n)"], ["All equal, two-way", "O(n²)"], ["All equal, three-way", "O(n)"]],
    why: [
      ["Why does a random pivot not save you here?", "Every pivot has the same value, so every choice gives the same bad split."],
      ["Why is three-way partition O(n) on this input?", "One pass groups everything equal to the pivot. Nothing is left on either side to recurse into."],
      ["Why is the average still good when pivots are rarely the median?", "Half of all pivots land in the middle half, leaving at most 3/4 of the items. That is still O(log n) depth."],
      ["Why not find the true median every time?", "It is possible in O(n) but the constant is large. A random pivot is cheaper and good enough."],
    ],
    ref: "ADM p. 130 to 135",
  },
];
