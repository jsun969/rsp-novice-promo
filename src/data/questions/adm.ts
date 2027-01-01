import type { Question } from "../types";

export const adm: Question[] = [
  {
    id: "hash-collide", pool: "adm", topic: "Hashing", short: "Hashing", difficulty: "easy",
    ask: "How does a hash table work, and what happens when two keys land in the same slot?",
    listen: [
      "A hash function turns the key into a number, and mod table size gives the slot.",
      "Chaining: each slot holds a list.",
      "Open addressing: probe for the next free slot in the table itself.",
    ],
    cost: [["Search, expected", "O(1 + n/m)"], ["Search, worst", "O(n)"], ["Resize", "O(n), amortised O(1)"]],
    why: [
      ["Why can you not avoid collisions altogether?", "There are far more possible keys than slots. Even with spare slots they turn up early, as in the birthday paradox."],
      ["Why do we call it O(1) when the worst case is O(n)?", "With a good hash and a bounded load factor, each slot holds a constant number of keys on average."],
      ["Why is deleting awkward with open addressing?", "An emptied slot breaks the probe run, so later keys look missing. Use a tombstone or reinsert the rest of the run."],
      ["Why resize before the table is full?", "Long chains or probe runs make everything slower. Keeping n/m bounded keeps operations constant."],
    ],
    ref: "ADM p. 93 to 95",
  },
  {
    id: "hash-design", pool: "adm", topic: "Hashing", short: "Hashing", difficulty: "medium",
    ask: "How would you turn a string into a slot number? What makes a hash function good or bad?",
    listen: [
      "Treat the letters as digits in some base, then take mod table size.",
      "Good: same input gives the same output, spreads keys evenly, quick to compute.",
      "Collisions still happen, so chaining or open addressing is needed.",
    ],
    cost: [["Hash a string, length L", "O(L)"], ["Lookup, expected", "O(L)"], ["Lookup, worst", "O(n × L)"]],
    why: [
      ["Why not just add up the letter values?", "Order is lost, so every anagram collides. Short strings also crowd into a small range."],
      ["Why is the table size often a prime?", "Keys with a pattern can share a factor with the size and pile into few slots. A prime avoids most of that."],
      ["Why must equal objects have equal hashes?", "Otherwise a lookup goes to a different slot and never finds the stored key."],
      ["Why is changing a key after inserting it dangerous?", "Its hash changes but it stays in the old slot, so it cannot be found."],
    ],
    ref: "ADM p. 93 to 95",
  },
  {
    id: "memo-fib", pool: "adm", topic: "Memoization", short: "Memo", difficulty: "easy",
    ask: "What is memoization? Use Fibonacci to show me what it changes.",
    listen: [
      "Store each result the first time, and check the store before computing.",
      "Plain recursion solves the same values over and over.",
      "With a cache, each value from 0 to n is computed once.",
    ],
    cost: [["Plain recursion", "about O(1.6ⁿ)"], ["Memoized time", "O(n)"], ["Memoized space", "O(n)"], ["Last two values only", "O(1) space"]],
    why: [
      ["Why is the plain version exponential?", "Each call makes two more, and the leaves are only 0s and 1s that must add up to F(n), which itself grows like 1.6 to the n."],
      ["Why does it become O(n)?", "There are n + 1 distinct inputs, each computed once with constant work. Repeat calls return at once."],
      ["Why would memoization do nothing for merge sort?", "Every call gets a different subarray, so no stored result is ever reused."],
      ["Why might you go bottom-up instead?", "No recursion depth limit, less overhead, and you can drop old values. Top-down only solves the states it needs."],
    ],
    ref: "ADM p. 308 to 312",
  },
  {
    id: "cycle-undirected", pool: "adm", topic: "Graph cycles", short: "Cycles", difficulty: "medium",
    ask: "How do you tell whether an undirected graph has a cycle?",
    listen: [
      "DFS, remembering the parent of each vertex.",
      "Reaching a visited vertex that is not the parent means a cycle.",
      "Start again from every unvisited vertex to cover all components.",
    ],
    cost: [["Time", "O(V + E)"], ["Space", "O(V)"]],
    why: [
      ["Why do you ignore the parent?", "An undirected edge is stored from both ends. Going straight back along it is not a cycle."],
      ["Why does an edge to another visited vertex prove a cycle?", "In undirected DFS it leads to an ancestor. The tree path between them plus this edge is the loop."],
      ["Why might one DFS not be enough?", "It only reaches one component. The cycle may be in another."],
      ["How would you do it with union-find, and why does it work?", "Union the ends of each edge. If they already share a root, a path exists, so this edge closes a cycle."],
    ],
    ref: "ADM p. 224 to 225",
  },
  {
    id: "cycle-directed", pool: "adm", topic: "Graph cycles", short: "Cycles", difficulty: "medium",
    ask: "How do you find a cycle in a directed graph? Is a visited set enough?",
    listen: [
      "DFS with three states: not seen, in progress, finished.",
      "An edge to an in-progress vertex is a back edge, so there is a cycle.",
      "A visited set alone is not enough.",
    ],
    cost: [["Time", "O(V + E)"], ["Space", "O(V)"]],
    why: [
      ["Why is a visited set alone not enough?", "A to B, A to C, B to D, C to D. D is reached twice but there is no cycle."],
      ["Why does reaching an in-progress vertex mean a cycle?", "It is still on the current path, so it can reach you, and now you can reach it."],
      ["Why is a finished vertex safe?", "Everything reachable from it was fully explored without finding a way back to the current path."],
      ["Can you do it without DFS? Why does that work?", "Repeatedly remove vertices with no incoming edges. Vertices on a cycle never reach zero, so some are left over."],
    ],
    ref: "ADM p. 224, 230 to 232",
  },
  {
    id: "backtrack-core", pool: "adm", topic: "Backtracking", short: "Backtrack", difficulty: "medium",
    ask: "Explain backtracking by generating every permutation of 1, 2, 3.",
    listen: [
      "Build a partial answer one choice at a time.",
      "Choose, recurse, then undo the choice and try the next.",
      "Record the answer when it is complete. 3! gives 6 results.",
    ],
    cost: [["All permutations", "O(n × n!)"], ["All subsets", "O(n × 2ⁿ)"], ["Extra space", "O(n)"]],
    why: [
      ["Why do you have to undo the choice?", "All branches share one partial answer. Without undoing it, the next branch starts from the wrong state."],
      ["Why copy the answer when you record it?", "The same list keeps changing. Storing a reference leaves you with the same, final state every time."],
      ["Why n times n factorial, not just n factorial?", "There are n! results and writing each one takes n steps."],
      ["Why does pruning matter if the worst case stays exponential?", "Cutting a branch early removes its whole subtree, so real inputs can go from impossible to quick."],
    ],
    ref: "ADM p. 281 to 289",
  },
  {
    id: "backtrack-queens", pool: "adm", topic: "Backtracking", short: "Backtrack", difficulty: "hard",
    ask: "How would you place 8 queens on a chessboard so none attack each other? Explain the technique.",
    listen: [
      "Backtracking: one queen per row, try each column.",
      "Skip columns and diagonals already under attack.",
      "No column works: go back, move the previous queen, continue.",
    ],
    cost: [["Upper bound", "O(n!)"], ["Conflict check with sets", "O(1)"], ["Extra space", "O(n)"]],
    why: [
      ["Why go row by row, not square by square?", "Each row must hold exactly one queen, so this rules out a huge number of boards before starting."],
      ["How do you check diagonals in O(1), and why does it work?", "Row minus column is constant on one diagonal direction, row plus column on the other. Keep both in sets."],
      ["Why check as you place, not once all 8 are down?", "An early conflict rules out every board that contains it, so the whole branch is skipped."],
      ["Why depth-first and not breadth-first?", "Depth-first stores one partial board. Breadth-first would store every partial board on a level."],
    ],
    ref: "ADM p. 281 to 289",
  },
  {
    id: "topo-core", pool: "adm", topic: "Topological sort", short: "Topo sort", difficulty: "medium",
    ask: "Some courses need others first. How do you find an order to take them all?",
    listen: [
      "Courses are vertices, prerequisites are directed edges. This is a topological sort.",
      "DFS: push each vertex when it finishes, then read the stack from the top.",
      "Or Kahn's: repeatedly take a vertex with no incoming edges and remove its edges.",
    ],
    cost: [["Time", "O(V + E)"], ["Space", "O(V)"]],
    why: [
      ["Why does it only work without cycles?", "On a cycle every course needs another one first, so none of them can go first."],
      ["Why does reversing the DFS finish order work?", "A vertex finishes only after everything it points to has finished, so reversed it comes before all of them."],
      ["Why not use the order DFS first visits them?", "A to B, A to C, C to B. DFS may visit A, B, C, but C has to come before B."],
      ["Why can there be more than one answer?", "Two courses with no path between them can go in either order."],
    ],
    ref: "ADM p. 231 to 232",
  },
  {
    id: "dc-binary", pool: "adm", topic: "Divide and conquer", short: "Divide", difficulty: "easy",
    ask: "What is divide and conquer? Explain it using binary search, then merge sort.",
    listen: [
      "Split into smaller versions of the same problem, solve them, combine the answers.",
      "Binary search keeps one half and has nothing to combine.",
      "Merge sort keeps both halves and combines them in O(n).",
    ],
    cost: [["Binary search", "O(log n)"], ["Merge sort", "O(n log n)"], ["Binary search, iterative space", "O(1)"]],
    why: [
      ["Why must the array be sorted for binary search?", "Comparing with the middle only rules out a half if everything in that half is on the same side of it."],
      ["Why log n steps?", "Each step halves what is left, and n halves down to 1 in log n steps."],
      ["Why write low + (high - low) / 2?", "low + high can overflow a fixed-size integer. This form cannot."],
      ["Why mid + 1 and mid - 1, not just mid?", "Mid has been checked. Keeping it in range can leave the range unchanged and loop forever."],
    ],
    ref: "ADM p. 147 to 155",
  },
  {
    id: "dc-recurrence", pool: "adm", topic: "Divide and conquer", short: "Divide", difficulty: "hard",
    ask: "A divide and conquer algorithm makes two calls on half the input, plus O(n) work to combine. What is its big O, and how do you know?",
    listen: [
      "T(n) = 2T(n/2) + O(n), which is O(n log n). Merge sort is an example.",
      "Draws or describes the recursion tree: log n levels, n work on each.",
      "Can change the combine step and work out the new answer.",
    ],
    cost: [["2T(n/2) + O(n)", "O(n log n)"], ["2T(n/2) + O(1)", "O(n)"], ["2T(n/2) + O(n²)", "O(n²)"], ["T(n/2) + O(1)", "O(log n)"]],
    why: [
      ["Why is every level n work?", "Level k has 2 to the k calls, each on n over 2 to the k items. They multiply to n."],
      ["Combining now costs O(1). Why is it O(n)?", "Work doubles at each level down, so the n leaves dominate."],
      ["Combining now costs O(n²). Why is there no log?", "n² + n²/2 + n²/4 and so on stays below 2n². The top level dominates."],
      ["Why would caching not speed this up?", "The two halves do not overlap, so no subproblem repeats. When they do repeat, it is dynamic programming."],
    ],
    ref: "ADM p. 153 to 155",
  },
];
