// بنك أسئلة امتحان الرياضيات المصورة

import q_2_21 from "../../2-21.png";
import q_1_14 from "../../1-14.png";
import q_4_12 from "../../4-12.png";
import q_2_8 from "../../2-8.png";
import q_1_2 from "../../1-2.png";
import q_3_13 from "../../3-13.png";
import q_4_26 from "../../4-26.png";
import q_1_18 from "../../1-18.png";
import q_2_14 from "../../2-14.png";
import q_4_2 from "../../4-2.png";
import q_3_11 from "../../3-11.png";
import q_1_13 from "../../1-13.png";
import q_4_10 from "../../4-10.png";
import q_2_28 from "../../2-28.png";
import q_1_11 from "../../1-11.png";
import q_4_24 from "../../4-24.png";
import q_4_3 from "../../4-3.png";

export const EXAM_CONFIG = {
  title: "امتحان الرياضيات (تكامل)",
  subject: "الصف الثالث الثانوي - النماذج الاسترشادية",
  totalQuestions: 17,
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
    topic: "تكامل",
    imageName: "2-21.png",
    image: q_2_21,
    options: DEFAULT_OPTIONS,
    correctAnswer: "ب"
  },
  {
    id: 2,
    topic: "تكامل",
    imageName: "1-14.png",
    image: q_1_14,
    options: DEFAULT_OPTIONS,
    correctAnswer: "ج"
  },
  {
    id: 3,
    topic: "تكامل",
    imageName: "4-12.png",
    image: q_4_12,
    options: DEFAULT_OPTIONS,
    correctAnswer: "ج"
  },
  {
    id: 4,
    topic: "تكامل",
    imageName: "2-8.png",
    image: q_2_8,
    options: DEFAULT_OPTIONS,
    correctAnswer: "د"
  },
  {
    id: 5,
    topic: "تكامل",
    imageName: "1-2.png",
    image: q_1_2,
    options: DEFAULT_OPTIONS,
    correctAnswer: "د"
  },
  {
    id: 6,
    topic: "تكامل",
    imageName: "3-13.png",
    image: q_3_13,
    options: DEFAULT_OPTIONS,
    correctAnswer: "ج"
  },
  {
    id: 7,
    topic: "تكامل",
    imageName: "4-26.png",
    image: q_4_26,
    options: DEFAULT_OPTIONS,
    correctAnswer: "د"
  },
  {
    id: 8,
    topic: "تكامل",
    imageName: "1-18.png",
    image: q_1_18,
    options: DEFAULT_OPTIONS,
    correctAnswer: "ج"
  },
  {
    id: 9,
    topic: "تكامل",
    imageName: "2-14.png",
    image: q_2_14,
    options: DEFAULT_OPTIONS,
    correctAnswer: "أ"
  },
  {
    id: 10,
    topic: "تكامل",
    imageName: "4-2.png",
    image: q_4_2,
    options: DEFAULT_OPTIONS,
    correctAnswer: "د"
  },
  {
    id: 11,
    topic: "تكامل",
    imageName: "3-11.png",
    image: q_3_11,
    options: DEFAULT_OPTIONS,
    correctAnswer: "ب"
  },
  {
    id: 12,
    topic: "تكامل",
    imageName: "1-13.png",
    image: q_1_13,
    options: DEFAULT_OPTIONS,
    correctAnswer: "ج"
  },
  {
    id: 13,
    topic: "تكامل",
    imageName: "4-10.png",
    image: q_4_10,
    options: DEFAULT_OPTIONS,
    correctAnswer: "أ"
  },
  {
    id: 14,
    topic: "تكامل",
    imageName: "2-28.png",
    image: q_2_28,
    options: DEFAULT_OPTIONS,
    correctAnswer: "أ"
  },
  {
    id: 15,
    topic: "تكامل",
    imageName: "1-11.png",
    image: q_1_11,
    options: DEFAULT_OPTIONS,
    correctAnswer: "ج"
  },
  {
    id: 16,
    topic: "تكامل",
    imageName: "4-24.png",
    image: q_4_24,
    options: DEFAULT_OPTIONS,
    correctAnswer: "د"
  },
  {
    id: 17,
    topic: "تكامل",
    imageName: "4-3.png",
    image: q_4_3,
    options: DEFAULT_OPTIONS,
    correctAnswer: "أ"
  }
];
