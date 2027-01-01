import type { Question } from "../types";

export const patterns: Question[] = [
  {
    id: "singleton-core", pool: "pattern", topic: "Singleton", short: "Singleton", difficulty: 1,
    ask: "What is the singleton pattern? Describe how one works.",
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
    id: "factory-core", pool: "pattern", topic: "Factory", short: "Factory", difficulty: 2,
    ask: "What is the factory pattern, and what problem does it solve?",
    listen: [
      "Moves the decision of which class to create into one place.",
      "Callers ask for what they need and get back a shared interface.",
      "Adding a new class means changing the factory, not every caller.",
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
    id: "singleton-global", pool: "pattern", topic: "Singleton", short: "Singleton", difficulty: 3,
    ask: "How is a singleton different from a global variable?",
    listen: [
      "Both can be reached from anywhere.",
      "A singleton makes sure only one is ever created. A global variable does not.",
      "A singleton controls when it is created and can hide how it works inside.",
    ],
    cost: [],
    why: [
      ["Why can a singleton be created later than a global?", "It can wait until someone first asks for it."],
      ["Why do they share the same main drawback?", "Anything can use or change them, so it is hard to see who depends on what."],
      ["Why does a private constructor matter here?", "It stops anyone else from making a second one."],
    ],
    ref: "CTCI chapter 7, not in ADM",
  },
  {
    id: "singleton-drawbacks", pool: "pattern", topic: "Singleton", short: "Singleton", difficulty: 3,
    ask: "Why do some people think singletons are a bad idea?",
    listen: [
      "Any part of the program can reach it, so dependencies are hidden.",
      "Its state lives on, so one part can affect another.",
      "It makes tests harder to keep separate.",
    ],
    cost: [],
    why: [
      ["Why are hidden dependencies a problem?", "You cannot tell what a class needs by looking at how it is created."],
      ["Why do tests affect each other?", "They share the same instance, so changes from one test are still there in the next."],
      ["What is the usual alternative?", "Create one object and pass it to whatever needs it."],
    ],
    ref: "CTCI chapter 7, not in ADM",
  },
  {
    id: "singleton-threads", pool: "pattern", topic: "Singleton", short: "Singleton", difficulty: 4,
    ask: "How can a program end up with two copies of a singleton when it has several threads?",
    listen: [
      "Two threads ask for it at the same moment, before it exists.",
      "Both see that it is missing, so both create one.",
      "Fix: let only one thread in at a time, or create it before the threads start.",
    ],
    cost: [],
    why: [
      ["Why does a lock fix it?", "The second thread waits, then sees that the instance already exists."],
      ["Why not lock every single time?", "It is only needed the first time. After that it just slows things down."],
      ["Why does creating it at the start avoid the problem?", "It already exists before any thread can ask."],
    ],
    ref: "CTCI chapter 7, not in ADM",
  },
  {
    id: "factory-direct", pool: "pattern", topic: "Factory", short: "Factory", difficulty: 2,
    ask: "What is the difference between creating an object yourself and getting it from a factory?",
    listen: [
      "Creating it yourself ties you to one exact class.",
      "With a factory you ask for what you need, and it picks the class.",
      "You only rely on what all the classes have in common.",
    ],
    cost: [],
    why: [
      ["Why is being tied to one class a problem?", "If that class changes or gets replaced, every place that creates it has to change."],
      ["Why do the classes need something in common?", "You use the result without knowing which one you got."],
      ["What does a factory cost you?", "One more layer to read through."],
    ],
    ref: "CTCI chapter 7, not in ADM",
  },
  {
    id: "factory-kinds", pool: "pattern", topic: "Factory", short: "Factory", difficulty: 4,
    ask: "What is the difference between the factory method and the abstract factory?",
    listen: [
      "Factory method: one method creates one kind of object, and subclasses decide which.",
      "Abstract factory: an object that creates a whole family of matching objects.",
      "Both hide the exact classes from whoever uses them.",
    ],
    cost: [],
    why: [
      ["Why does the factory method use subclasses?", "Each subclass can create a different type without changing the shared code."],
      ["Why group a family of objects together?", "So the parts always match, such as buttons and menus in the same style."],
      ["Why is adding a new kind of product hard with an abstract factory?", "Every factory in the family has to learn to create it."],
    ],
    ref: "CTCI chapter 7, not in ADM",
  },
];
