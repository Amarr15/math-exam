// بنك أسئلة امتحان الرياضيات المصورة

import question1_24 from "../../1-24.png";
import question1_30 from "../../1-30.png";
import question1_31 from "../../1-31.png";
import question1_38 from "../../1-38.png";
import question1_41 from "../../1-41.png";
import question2_2 from "../../2-2.png";
import question2_7 from "../../2-7.png";
import question2_14 from "../../2-14.png";
import question2_49 from "../../2-49.png";
import question2_50 from "../../2-50.png";
import question2_52 from "../../2-52.png";
import question2_53 from "../../2-53.png";
import question3_28 from "../../3-28.png";
import question3_32 from "../../3-32.png";
import question4_12 from "../../4-12.png";
import question4_21 from "../../4-21.png";

export const EXAM_CONFIG = {
  title: "امتحان الرياضيات (هندسه)",
  subject: "الصف الثالث الثانوي - النماذج الاسترشادية",
  totalQuestions: 16,
  durationMinutes: 60,
  passingScorePercent: 50,
  maxAttempts: 1,
  adminBypassKey: "reset2026"
};

const DEFAULT_OPTIONS = [
  { id: "أ", label: "( أ )" },
  { id: "ب", label: "( ب )" },
  { id: "ج", label: "( ج )" },
  { id: "د", label: "( د )" }
];

export const INITIAL_QUESTIONS = [
  {
    id: 1,
    topic: "هندسه",
    image: question1_24,
    options: DEFAULT_OPTIONS,
    correctAnswer: "ب"
  },
  {
    id: 2,
    topic: "هندسه",
    image: question1_30,
    options: DEFAULT_OPTIONS,
    correctAnswer: "ج"
  },
  {
    id: 3,
    topic: "هندسه",
    image: question1_31,
    options: DEFAULT_OPTIONS,
    correctAnswer: "ج"
  },
  {
    id: 4,
    topic: "هندسه",
    image: question1_38,
    options: DEFAULT_OPTIONS,
    correctAnswer: "ب"
  },
  {
    id: 5,
    topic: "هندسه",
    image: question1_41,
    options: DEFAULT_OPTIONS,
    hasSubQuestions: true,
    subQuestions: [
      { subId: "أولا", title: "أولاً", options: DEFAULT_OPTIONS, correctAnswer: "ب" },
      { subId: "ثانيا", title: "ثانياً", options: DEFAULT_OPTIONS, correctAnswer: "د" },
      { subId: "ثالثا", title: "ثالثاً", options: DEFAULT_OPTIONS, correctAnswer: "ب" }
    ]
  },
  {
    id: 6,
    topic: "هندسه",
    image: question2_2,
    options: DEFAULT_OPTIONS,
    correctAnswer: "ج"
  },
  {
    id: 7,
    topic: "هندسه",
    image: question2_7,
    options: DEFAULT_OPTIONS,
    correctAnswer: "أ"
  },
  {
    id: 8,
    topic: "هندسه",
    image: question2_14,
    options: DEFAULT_OPTIONS,
    correctAnswer: "د"
  },
  {
    id: 9,
    topic: "هندسه",
    image: question2_49,
    options: DEFAULT_OPTIONS,
    correctAnswer: "ج"
  },
  {
    id: 10,
    topic: "هندسه",
    image: question2_50,
    options: DEFAULT_OPTIONS,
    correctAnswer: "ب"
  },
  {
    id: 11,
    topic: "هندسه",
    image: question2_52,
    options: DEFAULT_OPTIONS,
    correctAnswer: "أ"
  },
  {
    id: 12,
    topic: "هندسه",
    image: question2_53,
    options: DEFAULT_OPTIONS,
    correctAnswer: "د"
  },
  {
    id: 13,
    topic: "هندسه",
    image: question3_28,
    options: DEFAULT_OPTIONS,
    correctAnswer: "ب"
  },
  {
    id: 14,
    topic: "هندسه",
    image: question3_32,
    options: DEFAULT_OPTIONS,
    correctAnswer: "ب"
  },
  {
    id: 15,
    topic: "هندسه",
    image: question4_12,
    options: DEFAULT_OPTIONS,
    correctAnswer: "د"
  },
  {
    id: 16,
    topic: "هندسه",
    image: question4_21,
    options: DEFAULT_OPTIONS,
    correctAnswer: "ب"
  }
];
