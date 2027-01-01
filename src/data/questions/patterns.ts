import type { Question } from "../types";

export const patterns: Question[] = [
  {
    id: "singleton-core", pool: "pattern", topic: "Singleton", short: "Singleton", difficulty: "easy",
    ask: "What is the singleton pattern? Tell me how you would write one.",
    listen: [
      "One instance for the whole program, with one place to get it.",
      "Private constructor, a static field for the instance, a static getInstance method.",
      "A sensible use: configuration, logging, a connection pool.",
    ],
    cost: [],
    why: [
      ["Why does the constructor have to be private?", "Otherwise any code can create a second instance."],
      ["Why can creating it on first use go wrong with threads?", "Two threads can both see null and both create one. Use a lock, or let the language do it with static initialisation."],
      ["Why do some people avoid singletons?", "They are global state. Dependencies are hidden and tests can affect each other."],
      ["Why not use a class with only static methods?", "A singleton is an object. It can implement an interface, be passed around and be swapped out."],
    ],
    ref: "CTCI chapter 7, not in ADM",
  },
  {
    id: "singleton-logger", pool: "pattern", topic: "Singleton", short: "Singleton", difficulty: "medium",
    ask: "The whole app needs one shared logger. Would you make it a singleton? Explain the pattern and argue for your choice.",
    listen: [
      "Singleton: private constructor, one static instance, a global way to reach it.",
      "For: one file handle, easy to reach, consistent settings.",
      "Against: hidden dependency. Creating one and passing it in is the alternative.",
    ],
    cost: [],
    why: [
      ["Why does a singleton make testing harder?", "Code reaches for the real one itself, so you cannot easily hand it a fake, and state carries over between tests."],
      ["Why does passing it in help?", "The dependency shows in the constructor, and a test can supply its own. You still create only one."],
      ["Two threads ask for it at the same moment. What can happen, and why?", "Both see no instance and create two. Create it at startup, or guard creation with a lock."],
      ["Why is a shared logger a safer singleton than shared user data?", "Logging mostly only writes and rarely changes behaviour. Shared mutable data links distant parts of the program."],
    ],
    ref: "CTCI chapter 7, not in ADM",
  },
  {
    id: "factory-core", pool: "pattern", topic: "Factory", short: "Factory", difficulty: "easy",
    ask: "What problem does the factory pattern solve? Give me an example.",
    listen: [
      "Moves the decision of which class to create into one place.",
      "Callers ask for what they need and get back a shared interface.",
      "A concrete example: a game creating enemies by type, or a parser chosen by file extension.",
    ],
    cost: [],
    why: [
      ["Why not just call new where you need it?", "Every caller then depends on concrete classes and repeats the choice. One change means many edits."],
      ["Why return an interface and not the concrete class?", "Callers only rely on shared behaviour, so you can add or replace types without touching them."],
      ["Why does it make testing easier?", "You can supply a factory that returns fakes, and the code under test does not change."],
      ["When is a factory a bad idea, and why?", "With one class and simple construction, it only adds a layer to read through."],
    ],
    ref: "CTCI chapter 7, not in ADM",
  },
  {
    id: "factory-refactor", pool: "pattern", topic: "Factory", short: "Factory", difficulty: "medium",
    ask: "The same switch statement that creates a Circle, Square or Triangle appears in five files. How would you fix it?",
    listen: [
      "Move creation into one factory, such as createShape(type).",
      "All three implement a Shape interface, and callers use only that.",
      "Adding a shape now changes the factory, not five files.",
    ],
    cost: [],
    why: [
      ["Why is the repeated switch a problem if it works today?", "Each new shape means finding all five. Miss one and you have a bug the compiler may not catch."],
      ["There is still one switch in the factory. Why is that fine?", "The decision has to be made somewhere. One place is easy to find, test and change."],
      ["Could you remove even that switch? Why would you?", "Keep a map from type to constructor. New shapes register themselves and the factory never changes."],
      ["How is the factory method version different, and why use it?", "Subclasses override a create method, so the type depends on which subclass runs, not on a parameter."],
    ],
    ref: "CTCI chapter 7, not in ADM",
  },
];
