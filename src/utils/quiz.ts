import type { QuizQuestion } from "../types";

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: "q1",
    question: "2Gather is coming soon to which platform?",
    options: ["Play Store", "App Store", "Windows Store"],
    answer: "App Store",
  },
  {
    id: "q2",
    question: "Which fruit is associated with Apple?",
    options: ["Banana", "Apple", "Orange"],
    answer: "Apple",
  },
  {
    id: "q3",
    question: "What do you do in a spin wheel game?",
    options: ["Spin", "Sleep", "Type"],
    answer: "Spin",
  },
  {
    id: "q4",
    question: "Which one sounds like a fun booth prize?",
    options: ["Homework", "Stickers", "Traffic"],
    answer: "Stickers",
  },
  {
    id: "q5",
    question: "What does a waitlist invite usually mean?",
    options: ["Early access", "No access", "Delete your app"],
    answer: "Early access",
  },
];

export function getRandomQuizQuestion(): QuizQuestion {
  const index = Math.floor(Math.random() * QUIZ_QUESTIONS.length);
  return QUIZ_QUESTIONS[index];
}
