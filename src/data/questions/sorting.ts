import type { Question } from "../types";

export const sorting: Question[] = [
  {
    id: "merge-walk", pool: "sort", topic: "Merge sort", short: "Merge", difficulty: 2,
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
      ["What makes it stable?", "On a tie, the merge takes from the left half first, so equal items keep their order."],
    ],
    ref: "ADM p. 127 to 130",
  },
  {
    id: "merge-choose", pool: "sort", topic: "Merge sort", short: "Merge", difficulty: 3,
    ask: "Explain how merge sort works. How does it compare with quicksort?",
    listen: [
      "Split in half, sort each half recursively, merge the two sorted halves.",
      "Merge sort is always O(n log n) and stable. Quicksort can hit O(n²) and is usually not stable.",
      "Merge sort needs O(n) extra space on arrays. Quicksort works in place.",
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
    id: "quick-walk", pool: "sort", topic: "Quicksort", short: "Quick", difficulty: 3,
    ask: "Explain how quicksort works, mostly what partition does. Four or five numbers are enough.",
    listen: [
      "Pick a pivot. Smaller items go left, larger or equal go right.",
      "Partition compares every item with the pivot once.",
      "The pivot ends up between the two sides, then each side is sorted the same way.",
    ],
    cost: [["Best, average", "O(n log n)"], ["Worst", "O(n²)"], ["Partition", "O(n)"], ["Stack, average", "O(log n)"]],
    why: [
      ["Why is the pivot finished after one partition?", "Everything smaller is on its left and everything else on its right, so it is already in its final position."],
      ["Why can it be O(n²)? Give me an input that does it.", "A sorted array with the last item as pivot. Each partition removes only one item, so depth is n."],
      ["Why does a random pivot help if the worst case still exists?", "No fixed input triggers it any more. It depends on bad luck, and the expected time is O(n log n) on every input."],
      ["Why is there no merge step?", "Partition does the ordering before the recursion, so sorted sides are already in place."],
      ["Why does it use stack space if it sorts in place?", "Each recursive call waits for the ones inside it. That is O(log n) deep on average and O(n) at worst."],
    ],
    ref: "ADM p. 130 to 135",
  },
  {
    id: "quick-equal", pool: "sort", topic: "Quicksort", short: "Quick", difficulty: 4,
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
  {
    id: "merge-step", pool: "sort", topic: "Merge sort", short: "Merge", difficulty: 2,
    ask: "In merge sort, how do two sorted halves become one sorted list?",
    listen: [
      "Look at the front of each half and take the smaller item.",
      "Repeat until one half is empty.",
      "Then copy over whatever is left in the other.",
    ],
    cost: [["Merge n items", "O(n)"], ["Whole sort", "O(n log n)"], ["Extra space", "O(n)"]],
    why: [
      ["Why do you only need to look at the front items?", "Both halves are sorted, so the smallest item left must be at one of the two fronts."],
      ["Why is merging O(n)?", "Each comparison places one item for good, and there are n items."],
      ["Why do single items count as sorted?", "One item has nothing to be out of order with. That is where the splitting stops."],
    ],
    ref: "ADM p. 127 to 130",
  },
  {
    id: "merge-cost", pool: "sort", topic: "Merge sort", short: "Merge", difficulty: 3,
    ask: "Why is merge sort always O(n log n), even on its worst input?",
    listen: [
      "It always splits exactly in half, so there are log n levels.",
      "Merging all the pieces on one level takes O(n).",
      "The values never change how it splits.",
    ],
    cost: [["Best, average, worst", "O(n log n)"], ["Levels", "O(log n)"], ["Work per level", "O(n)"]],
    why: [
      ["Why does already sorted input not make it O(n)?", "The basic version still splits and merges everything. It never checks whether it is sorted."],
      ["Why is each level O(n)?", "The pieces on a level together hold all n items, and each is copied once."],
      ["Why can quicksort not promise the same?", "Its split depends on the pivot, so one side can be almost everything."],
    ],
    ref: "ADM p. 127 to 130",
  },
  {
    id: "sort-bound", pool: "sort", topic: "Merge sort", short: "Merge", difficulty: 5,
    ask: "Merge sort is O(n log n). Why can no sort that works by comparing items do better in the worst case?",
    listen: [
      "There are n! possible orders for n items.",
      "Each comparison has two outcomes, so at best it halves the orders still possible.",
      "You need about log of n! comparisons, which is about n log n.",
    ],
    cost: [["Possible orders", "n!"], ["Comparisons needed", "about n log n"], ["Merge sort", "O(n log n)"]],
    why: [
      ["Why does each comparison only halve what is left?", "The answer is yes or no, and in the worst case you get the one that leaves more orders."],
      ["Why is log of n! about n log n?", "It is log 1 + log 2 up to log n, and half of those terms are at least log of n/2."],
      ["How can counting sort be faster, then?", "It never compares items. It uses their values directly, so this limit does not apply."],
    ],
    ref: "ADM p. 127 to 137",
  },
  {
    id: "quick-pivot", pool: "sort", topic: "Quicksort", short: "Quick", difficulty: 3,
    ask: "Why does the choice of pivot matter so much in quicksort?",
    listen: [
      "The pivot decides how evenly the list splits.",
      "Near the middle gives two halves and about log n levels.",
      "The smallest or largest item leaves one side empty and about n levels.",
    ],
    cost: [["Good pivots", "O(n log n)"], ["Always the worst pivot", "O(n²)"], ["One partition", "O(n)"]],
    why: [
      ["Why is always picking the first item risky?", "On a sorted list it is always the smallest, which is the worst split every time."],
      ["Why does picking at random help?", "No particular input is bad any more. You would need bad luck again and again."],
      ["Why does a 1 to 9 split still give O(n log n)?", "The larger side shrinks by a fixed fraction each time, so there are still O(log n) levels."],
    ],
    ref: "ADM p. 130 to 135",
  },
  {
    id: "quick-average", pool: "sort", topic: "Quicksort", short: "Quick", difficulty: 4,
    ask: "Why is quicksort O(n log n) on average but O(n²) at worst?",
    listen: [
      "Every level of partitioning costs up to n.",
      "Usually the splits are good enough for about log n levels.",
      "At worst each split removes only the pivot, so there are n levels.",
    ],
    cost: [["Average", "O(n log n)"], ["Worst", "O(n²)"], ["Levels at worst", "O(n)"]],
    why: [
      ["Why does the worst case add up to n²?", "The work is n + (n - 1) + (n - 2) down to 1, which is about n²/2."],
      ["Why are perfect splits not needed?", "Half of all pivots land in the middle half, and those alone shrink the list fast enough."],
      ["Why is it often faster than merge sort anyway?", "It works in place and moves through memory in order, so its constant is small."],
    ],
    ref: "ADM p. 130 to 135",
  },
];
