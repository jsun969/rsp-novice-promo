import type { Question } from "../types";

export const code: Question[] = [
  {
    id: "code-list", pool: "code", topic: "Linked list", short: "List", difficulty: 1,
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
    id: "code-list-reverse", pool: "code", topic: "Linked list", short: "List", difficulty: 3,
    ask: "How would you reverse a linked list? Explain it with three nodes. No need to write any code.",
    listen: [
      "Keeps three pointers: previous, current and next.",
      "Saves next, points current back at previous, then moves both forward.",
      "Returns previous as the new head.",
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
    id: "code-tree", pool: "code", topic: "Binary tree", short: "Tree", difficulty: 2,
    ask: "Open your binary tree. Show me the node, then explain your in-order traversal using a tree with just three nodes.",
    listen: [
      "A node holds a value, a left child and a right child.",
      "In-order: go left, visit the node, go right.",
      "The order they give matches what their code does.",
    ],
    cost: [["Traversal time", "O(n)"], ["Traversal space", "O(h)"], ["h, balanced", "O(log n)"], ["h, worst", "O(n)"]],
    why: [
      ["Why does in-order print a binary search tree in sorted order?", "Everything smaller is in the left subtree and everything larger is in the right, and that holds at every node."],
      ["Why is the space O(h) and not O(1)?", "The call stack holds one frame for each level between the root and the current node."],
      ["How is pre-order different, and when would you want it?", "A node is handled before its children, not between them. Useful when parents must come first, such as copying a tree."],
    ],
    ref: "ADM p. 81 to 84",
  },
  {
    id: "code-graph", pool: "code", topic: "Adjacency list", short: "Graph", difficulty: 1,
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
    id: "code-dfs", pool: "code", topic: "Depth-first search", short: "DFS", difficulty: 2,
    ask: "Open your recursive depth-first search. Walk me through it on three nodes joined in a loop.",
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
    id: "code-bfs", pool: "code", topic: "Breadth-first search", short: "BFS", difficulty: 2,
    ask: "Open your breadth-first search. Walk me through the while loop and tell me what the queue is for.",
    listen: [
      "Queue starts with the source, already marked visited.",
      "Each loop removes the front, then marks and adds its unvisited neighbours.",
      "Vertices come out in order of distance from the source.",
    ],
    cost: [["Time", "O(V + E)"], ["Space", "O(V)"]],
    why: [
      ["Why mark a vertex when it joins the queue, not when it leaves?", "Otherwise several neighbours can add the same vertex before it is processed, so it is queued more than once."],
      ["Why does this find shortest paths, and when does it stop working?", "It explores in layers, so the first visit uses the fewest edges. With unequal weights, fewest edges is not cheapest."],
      ["What would happen with a stack instead of a queue, and why?", "The newest vertex is explored first, so it goes deep like DFS and loses the shortest path property."],
    ],
    ref: "ADM p. 212 to 217",
  },
  {
    id: "code-list-array", pool: "code", topic: "Linked list", short: "List", difficulty: 2,
    ask: "Open your linked list. How is a linked list different from an array?",
    listen: [
      "A linked list keeps separate nodes joined by pointers. An array is one continuous block.",
      "An array jumps straight to any position. A list has to walk there from the head.",
      "Adding at the head of a list moves nothing. Adding at the front of an array shifts everything.",
    ],
    cost: [["List, reach item i", "O(n)"], ["Array, reach item i", "O(1)"], ["List, insert at head", "O(1)"], ["Array, insert at front", "O(n)"]],
    why: [
      ["Why can an array jump straight to item i?", "Items are the same size and sit side by side, so the address is simple arithmetic from the start."],
      ["Why can a linked list not do that?", "Nodes can be anywhere in memory. Only the node before knows where the next one is."],
      ["Why does a linked list use more memory per item?", "Each node stores a pointer as well as its value."],
    ],
    ref: "ADM p. 71 to 75",
  },
  {
    id: "code-tree-orders", pool: "code", topic: "Binary tree", short: "Tree", difficulty: 2,
    ask: "Open your binary tree. What is the difference between pre-order, in-order and post-order?",
    listen: [
      "Pre-order: node, left, right.",
      "In-order: left, node, right.",
      "Post-order: left, right, node.",
    ],
    cost: [["Any of the three, time", "O(n)"], ["Any of the three, space", "O(h)"]],
    why: [
      ["Why do all three take O(n)?", "Each one visits every node exactly once. Only the order changes."],
      ["Why does post-order handle the root last?", "Both subtrees have to finish before the node itself is handled."],
      ["Why are all three a kind of depth-first search?", "They go all the way down one side before coming back for the other."],
    ],
    ref: "ADM p. 81 to 84",
  },
  {
    id: "code-graph-directed", pool: "code", topic: "Adjacency list", short: "Graph", difficulty: 2,
    ask: "Open your graph. How does storing a directed graph differ from storing an undirected one?",
    listen: [
      "Undirected: each edge goes in both vertices' lists.",
      "Directed: it only goes in the list of the vertex it leaves.",
      "Can say which kind their own graph is.",
    ],
    cost: [["Space", "O(V + E)"], ["List all neighbours", "O(degree)"], ["Add an edge", "O(1)"]],
    why: [
      ["Why does an undirected edge appear twice?", "You can travel it from either end, so both ends have to list it."],
      ["Why is the space V plus E, not just E?", "Every vertex needs its own list, even if it has no edges."],
      ["Why is it hard to find the edges coming into a vertex in a directed graph?", "Lists only hold outgoing edges, so you have to look through every list."],
    ],
    ref: "ADM p. 203 to 207",
  },
  {
    id: "code-dfs-bfs", pool: "code", topic: "Depth-first search", short: "DFS", difficulty: 3,
    ask: "Open your depth-first search. How is it different from breadth-first search?",
    listen: [
      "DFS follows one path as deep as it can, then backs up.",
      "BFS visits everything one step away, then two steps, and so on.",
      "DFS uses a stack, here the call stack. BFS uses a queue.",
    ],
    cost: [["Both, time", "O(V + E)"], ["Both, space at worst", "O(V)"]],
    why: [
      ["Why does recursion behave like a stack?", "The latest call finishes first, so the search always continues from the newest vertex."],
      ["Why are both O(V + E)?", "Each vertex is handled once and each list of neighbours is read once, whatever the order."],
      ["Why does DFS not find shortest paths?", "It may reach a vertex by a long route before it ever tries a shorter one."],
    ],
    ref: "ADM p. 221 to 224",
  },
  {
    id: "code-bfs-shortest", pool: "code", topic: "Breadth-first search", short: "BFS", difficulty: 3,
    ask: "Open your breadth-first search. Why does it find the path with the fewest edges?",
    listen: [
      "It visits vertices in layers: distance 1, then 2, then 3.",
      "The queue keeps that order, because earlier vertices come out first.",
      "So the first time a vertex is reached is by the fewest edges.",
    ],
    cost: [["Time", "O(V + E)"], ["Space", "O(V)"]],
    why: [
      ["Why does the queue keep the layers in order?", "First in, first out. Everything in one layer joins before anything in the next."],
      ["Why does it need to remember visited vertices?", "Without that, a cycle would keep adding the same vertices forever."],
      ["Why does it stop working when edges have different weights?", "Two cheap edges can cost less than one expensive edge, but BFS only counts edges."],
    ],
    ref: "ADM p. 212 to 217",
  },
];
