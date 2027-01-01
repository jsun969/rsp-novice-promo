import type { ChecklistSection } from "./types";

// Required tasks for Novice, from "references/Role Promotion Instructions.md".
// The topics to understand are left out because the interview covers them.
export const CHECKLIST: ChecklistSection[] = [
  {
    title: "Reading",
    icon: "book",
    items: [
      { id: "ctci-intro", text: "Read the CTCI introductory chapters (first 86 pages)" },
      { id: "adm", text: "Read ADM chapters 1 to 13 (1 to 10 if not using the 3rd edition)" },
      { id: "ctci-topics", text: "Read every CTCI interview question introduction after page 86" },
    ],
  },
  {
    title: "Code, in C++, Java or Python",
    icon: "code",
    items: [
      { id: "linked-list", text: "Linked list", topics: ["Linked list"] },
      { id: "binary-tree", text: "Binary tree", topics: ["Binary tree"] },
      { id: "graph", text: "Graph using an adjacency list", topics: ["Adjacency list"] },
      { id: "dfs", text: "Depth-first search using recursion", topics: ["Depth-first search"] },
      { id: "bfs", text: "Breadth-first search using a while loop", topics: ["Breadth-first search"] },
    ],
  },
  {
    title: "Paperwork",
    icon: "file",
    items: [
      { id: "behavioural", text: "Filled out the behavioural question table on page 32 of CTCI" },
      { id: "resume", text: "Finished a resume draft" },
    ],
  },
];
