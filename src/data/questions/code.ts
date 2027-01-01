import type { Question } from "../types";

export const code: Question[] = [
  {
    id: "code-list", pool: "code", topic: "Linked list", short: "List", difficulty: "easy",
    ask: "Open your linked list. Walk me through inserting at the head, then deleting a node.",
    listen: [
      "Insert: the new node points at the old head, then the head pointer moves to the new node.",
      "Delete: find the node before it, then point that node's next past the deleted one.",
      "Names the edge cases: empty list, deleting the head, value not found.",
    ],
    cost: [["Insert at head", "O(1)"], ["Search", "O(n)"], ["Delete by value", "O(n)"], ["Delete, predecessor known", "O(1)"]],
    why: [
      ["Why do you need the node before the one you are deleting?", "Its next pointer is the one that has to change. A singly linked node cannot look backwards."],
      ["Why is deleting the head a special case in your code?", "There is no previous node, so the head pointer itself moves. A dummy node in front removes the special case."],
      ["Why is a linked list often slower than an array, even when the big O matches?", "Nodes are scattered in memory, so each step is likely a cache miss. Arrays are contiguous. Pointers also cost extra space."],
    ],
    ref: "ADM p. 71 to 75",
  },
  {
    id: "code-list-reverse", pool: "code", topic: "Linked list", short: "List", difficulty: "medium",
    ask: "Using your own linked list, add a reverse method now. Talk me through it as you type.",
    listen: [
      "Keeps three pointers: previous, current and next.",
      "Saves next, points current back at previous, then moves both forward.",
      "Returns previous as the new head. Types comfortably in their own code.",
    ],
    cost: [["Time", "O(n)"], ["Space, iterative", "O(1)"], ["Space, recursive", "O(n)"]],
    why: [
      ["Why do you save next before changing the pointer?", "Overwriting current.next loses the only reference to the rest of the list."],
      ["Why is previous the new head, not current?", "The loop ends when current is null. Previous is the last real node."],
      ["Why does the recursive version use O(n) space?", "Every node adds a stack frame before any of them return."],
    ],
    ref: "ADM p. 71 to 75",
  },
  {
    id: "code-tree", pool: "code", topic: "Binary tree", short: "Tree", difficulty: "easy",
    ask: "Open your binary tree. Show me the node, then trace your in-order traversal on a small tree you make up.",
    listen: [
      "A node holds a value, a left child and a right child.",
      "In-order: go left, visit the node, go right.",
      "The trace matches what the code really does.",
    ],
    cost: [["Traversal time", "O(n)"], ["Traversal space", "O(h)"], ["h, balanced", "O(log n)"], ["h, worst", "O(n)"]],
    why: [
      ["Why does in-order print a binary search tree in sorted order?", "Everything smaller is in the left subtree and everything larger is in the right, and that holds at every node."],
      ["Why is the space O(h) and not O(1)?", "The call stack holds one frame for each level between the root and the current node."],
      ["Change it to pre-order. Which line moves, and why?", "The visit line moves above the left call, so a node is handled before its children."],
    ],
    ref: "ADM p. 81 to 84",
  },
  {
    id: "code-graph", pool: "code", topic: "Adjacency list", short: "Graph", difficulty: "easy",
    ask: "Open your graph. How do you store it, and what happens when you add an edge?",
    listen: [
      "Each vertex maps to a collection of its neighbours.",
      "An undirected edge is stored twice, once from each end.",
      "Can say where weights would go: beside each neighbour.",
    ],
    cost: [["Space, list", "O(V + E)"], ["Space, matrix", "O(V²)"], ["Edge lookup, list", "O(degree)"], ["Edge lookup, matrix", "O(1)"]],
    why: [
      ["Why an adjacency list and not a matrix?", "Most graphs are sparse. A list only stores edges that exist, and walking neighbours skips the empty slots."],
      ["When would you switch to a matrix, and why?", "Small or dense graphs, or when the main question is whether edge (u, v) exists."],
      ["Why did you pick that container for the neighbours?", "Any reasoned answer. Array: compact and fast to scan. Hash set: O(1) expected edge lookup and no duplicates."],
    ],
    ref: "ADM p. 203 to 207",
  },
  {
    id: "code-dfs", pool: "code", topic: "Depth-first search", short: "DFS", difficulty: "easy",
    ask: "Open your recursive depth-first search. Walk me through it on a graph that has a cycle.",
    listen: [
      "Marks the vertex visited, then recurses into each unvisited neighbour.",
      "The visited check is what stops the cycle looping forever.",
      "Loops over all vertices if the graph may be disconnected.",
    ],
    cost: [["Time", "O(V + E)"], ["Space", "O(V)"]],
    why: [
      ["Why is it V plus E, and not V times E?", "Each vertex is entered once and each adjacency list is scanned once. The list lengths add up to E, or 2E if undirected."],
      ["Why mark a vertex before recursing, not after?", "Otherwise a cycle leads back to it while it is still unmarked, and the recursion never ends."],
      ["Why might recursion be a problem on a huge graph?", "A long path means V stack frames and a stack overflow. An explicit stack avoids it."],
    ],
    ref: "ADM p. 221 to 224",
  },
  {
    id: "code-bfs", pool: "code", topic: "Breadth-first search", short: "BFS", difficulty: "easy",
    ask: "Open your breadth-first search. Walk me through the while loop and what is in the queue at each step.",
    listen: [
      "Queue starts with the source, already marked visited.",
      "Each loop removes the front, then marks and adds its unvisited neighbours.",
      "Vertices come out in order of distance from the source.",
    ],
    cost: [["Time", "O(V + E)"], ["Space", "O(V)"]],
    why: [
      ["Why mark a vertex when it joins the queue, not when it leaves?", "Otherwise several neighbours can add the same vertex before it is processed, so it is queued more than once."],
      ["Why does this find shortest paths, and when does it stop working?", "It explores in layers, so the first visit uses the fewest edges. With unequal weights, fewest edges is not cheapest."],
      ["Swap the queue for a stack. What changes, and why?", "The newest vertex is explored first, so it goes deep like DFS and loses the shortest path property."],
    ],
    ref: "ADM p. 212 to 217",
  },
];
