// بنك أسئلة امتحان الرياضيات (15 سؤالاً مصوراً)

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

const getImagePath = (filename) =>
  `${import.meta.env.BASE_URL}questions/${filename}`;

export const INITIAL_QUESTIONS = [
  {
    id: 1,
    topic: "استاتيكا",
    image: getImagePath("1.png"),
    options: DEFAULT_OPTIONS,
    correctAnswer: "ب"
  },
  {
    id: 2,
    topic: "استاتيكا",
    image: getImagePath("2.png"),
    options: DEFAULT_OPTIONS,
    correctAnswer: "ج"
  },
  {
    id: 3,
    topic: "استاتيكا",
    image: getImagePath("3.png"),
    options: DEFAULT_OPTIONS,
    correctAnswer: "ب"
  },
  {
    id: 4,
    topic: "استاتيكا",
    image: getImagePath("4.png"),
    options: DEFAULT_OPTIONS,
    correctAnswer: "ج"
  },
  {
    id: 5,
    topic: "استاتيكا",
    image: getImagePath("5.png"),
    options: DEFAULT_OPTIONS,
    correctAnswer: "ب"
  },
  {
    id: 6,
    topic: "استاتيكا",
    image: getImagePath("6.png"),
    options: DEFAULT_OPTIONS,
    correctAnswer: "ج"
  },
  {
    id: 7,
    topic: "استاتيكا",
    image: getImagePath("7.png"),
    options: DEFAULT_OPTIONS,
    correctAnswer: "أ"
  },
  {
    id: 8,
    topic: "استاتيكا",
    image: getImagePath("8.png"),
    options: DEFAULT_OPTIONS,
    correctAnswer: "ب"
  },
  {
    id: 9,
    topic: "استاتيكا",
    image: getImagePath("9.png"),
    options: DEFAULT_OPTIONS,
    correctAnswer: "أ"
  },
  {
    id: 10,
    topic: "استاتيكا",
    image: getImagePath("10.png"),
    options: DEFAULT_OPTIONS,
    correctAnswer: "أ"
  },
  {
    id: 11,
    topic: "استاتيكا",
    image: getImagePath("11.png"),
    options: DEFAULT_OPTIONS,
    correctAnswer: "ب"
  },
  {
    id: 12,
    topic: "استاتيكا",
    image: getImagePath("12.png"),
    options: DEFAULT_OPTIONS,
    correctAnswer: "أ"
  },
  {
    id: 13,
    topic: "استاتيكا",
    image: getImagePath("13.png"),
    options: DEFAULT_OPTIONS,
    correctAnswer: "ب"
  },
  {
    id: 14,
    topic: "استاتيكا",
    image: getImagePath("14.png"),
    options: DEFAULT_OPTIONS,
    correctAnswer: "أ"
  },
  {
    id: 15,
    topic: "استاتيكا",
    image: getImagePath("15.png"),
    options: DEFAULT_OPTIONS,
    correctAnswer: "ج"
  }
];
