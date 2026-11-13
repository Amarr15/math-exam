// بنك أسئلة امتحان الرياضيات (15 سؤالاً مصوراً)

import question2_6 from "../../2-6.png";
import question2_11 from "../../2-11.png";
import question2_14 from "../../2-14.png";
import question2_17 from "../../2-17.png";
import question2_18 from "../../2-18.png";
import question2_19 from "../../2-19.png";
import question2_20 from "../../2-20.png";
import question3_4 from "../../3-4.png";
import question3_5 from "../../3-5.png";
import question3_6 from "../../3-6.png";
import question3_19 from "../../3-19.png";
import question3_20 from "../../3-20.png";
import question3_21 from "../../3-21.png";
import question25 from "../../25.png";
import question29 from "../../29.png";

export const EXAM_CONFIG = {
  title: "امتحان الرياضيات (أستاتيكا)",
  subject: "الصف الثالث الثانوي - النماذج الاسترشادية",
  totalQuestions: 15,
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
    topic: "استاتيكا",
    image: question2_6,
    options: DEFAULT_OPTIONS,
    correctAnswer: "ب"
  },
  {
    id: 2,
    topic: "استاتيكا",
    image: question2_11,
    options: DEFAULT_OPTIONS,
    correctAnswer: "ج"
  },
  {
    id: 3,
    topic: "استاتيكا",
    image: question2_14,
    options: DEFAULT_OPTIONS,
    correctAnswer: "ب"
  },
  {
    id: 4,
    topic: "استاتيكا",
    image: question2_17,
    options: DEFAULT_OPTIONS,
    correctAnswer: "ج"
  },
  {
    id: 5,
    topic: "استاتيكا",
    image: question2_18,
    options: DEFAULT_OPTIONS,
    correctAnswer: "أ"
  },
  {
    id: 6,
    topic: "استاتيكا",
    image: question2_19,
    options: DEFAULT_OPTIONS,
    correctAnswer: "ب"
  },
  {
    id: 7,
    topic: "استاتيكا",
    image: question2_20,
    options: DEFAULT_OPTIONS,
    correctAnswer: "أ"
  },
  {
    id: 8,
    topic: "استاتيكا",
    image: question3_4,
    options: DEFAULT_OPTIONS,
    correctAnswer: "أ"
  },
  {
    id: 9,
    topic: "استاتيكا",
    image: question3_5,
    options: DEFAULT_OPTIONS,
    correctAnswer: "ب"
  },
  {
    id: 10,
    topic: "استاتيكا",
    image: question3_6,
    options: DEFAULT_OPTIONS,
    correctAnswer: "أ"
  },
  {
    id: 11,
    topic: "استاتيكا",
    image: question3_19,
    options: DEFAULT_OPTIONS,
    correctAnswer: "ب"
  },
  {
    id: 12,
    topic: "استاتيكا",
    image: question3_20,
    options: DEFAULT_OPTIONS,
    correctAnswer: "أ"
  },
  {
    id: 13,
    topic: "استاتيكا",
    image: question3_21,
    options: DEFAULT_OPTIONS,
    correctAnswer: "ج"
  },
  {
    id: 14,
    topic: "استاتيكا",
    image: question25,
    options: DEFAULT_OPTIONS,
    correctAnswer: "ب"
  },
  {
    id: 15,
    topic: "استاتيكا",
    image: question29,
    options: DEFAULT_OPTIONS,
    correctAnswer: "ج"
  }
];
