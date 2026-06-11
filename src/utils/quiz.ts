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
    question: "Who is the name of the 2Gather mascot s?",
    options: ["TwoGe", "Teddy", "Wok"],
    answer: "TwoGe",
  },
  {
    id: "q3",
    question: "What is 2Gather ?",
    options: [
      "A dating app for athletes",
      "An app to find sports events, make friends, and complete missions",
      "A food delivery app for gym bros",
    ],
    answer: "An app to find sports events, make friends, and complete missions",
  },
  {
    id: "q4",
    question: "What happens after you join an event?",
    options: [
      "You get a trophy delivered to your house",
      "Nothing, just show up and vibe",
      "Your missions get unlocked and you can start completing them",
    ],
    answer: "Your missions get unlocked and you can start completing them",
  },
  {
    id: "q5",
    question: "Who is the project manager of 2 gather?",
    options: ["Rans", "Hans", "Yans"],
    answer: "Hans",
  },
];

export function getRandomQuizQuestion(): QuizQuestion {
  const index = Math.floor(Math.random() * QUIZ_QUESTIONS.length);
  return QUIZ_QUESTIONS[index];
}
