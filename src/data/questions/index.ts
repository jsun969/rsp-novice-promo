import type { Question } from "../types";
import { adm } from "./adm";
import { bits } from "./bits";
import { code } from "./code";
import { dataStructures } from "./dataStructures";
import { patterns } from "./patterns";
import { sorting } from "./sorting";
import { tough } from "./tough";
import { vector } from "./vector";

export const QUESTIONS: Question[] = [...code, ...vector, ...sorting, ...dataStructures, ...tough, ...adm, ...bits, ...patterns];

const byId = new Map(QUESTIONS.map((q) => [q.id, q]));

export const hasQuestion = (id: string) => byId.has(id);

export function getQuestion(id: string): Question {
  const question = byId.get(id);
  if (!question) throw new Error(`Unknown question: ${id}`);
  return question;
}
