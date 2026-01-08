export interface QuizItem {
  id: string;
  name: string;
  emoji: string;
  category: "animals" | "currency" | "objects" | "habits";
}

export const quizItems: QuizItem[] = [
  // Animals
  { id: "a1", name: "Dog", emoji: "🐶", category: "animals" },
  { id: "a2", name: "Cat", emoji: "🐱", category: "animals" },
  { id: "a3", name: "Bird", emoji: "🐦", category: "animals" },
  { id: "a4", name: "Fish", emoji: "🐟", category: "animals" },
  { id: "a5", name: "Elephant", emoji: "🐘", category: "animals" },
  { id: "a6", name: "Lion", emoji: "🦁", category: "animals" },
  { id: "a7", name: "Rabbit", emoji: "🐰", category: "animals" },
  { id: "a8", name: "Butterfly", emoji: "🦋", category: "animals" },
  { id: "a9", name: "Horse", emoji: "🐴", category: "animals" },
  { id: "a10", name: "Cow", emoji: "🐄", category: "animals" },
  { id: "a11", name: "Pig", emoji: "🐷", category: "animals" },
  { id: "a12", name: "Frog", emoji: "🐸", category: "animals" },
  
  // Currency
  { id: "c1", name: "Coin", emoji: "🪙", category: "currency" },
  { id: "c2", name: "Money", emoji: "💵", category: "currency" },
  { id: "c3", name: "Wallet", emoji: "👛", category: "currency" },
  { id: "c4", name: "Bank", emoji: "🏦", category: "currency" },
  { id: "c5", name: "Card", emoji: "💳", category: "currency" },
  
  // Objects
  { id: "o1", name: "Chair", emoji: "🪑", category: "objects" },
  { id: "o2", name: "Book", emoji: "📚", category: "objects" },
  { id: "o3", name: "Pencil", emoji: "✏️", category: "objects" },
  { id: "o4", name: "Ball", emoji: "⚽", category: "objects" },
  { id: "o5", name: "Clock", emoji: "🕐", category: "objects" },
  { id: "o6", name: "Lamp", emoji: "💡", category: "objects" },
  { id: "o7", name: "Phone", emoji: "📱", category: "objects" },
  { id: "o8", name: "Key", emoji: "🔑", category: "objects" },
  
  // Good Habits
  { id: "h1", name: "Brush Teeth", emoji: "🪥", category: "habits" },
  { id: "h2", name: "Wash Hands", emoji: "🧼", category: "habits" },
  { id: "h3", name: "Share", emoji: "🤝", category: "habits" },
  { id: "h4", name: "Sleep", emoji: "😴", category: "habits" },
  { id: "h5", name: "Exercise", emoji: "🏃", category: "habits" },
  { id: "h6", name: "Eat Healthy", emoji: "🥗", category: "habits" },
  { id: "h7", name: "Say Please", emoji: "🙏", category: "habits" },
  { id: "h8", name: "Be Kind", emoji: "💝", category: "habits" },
];

export const MAX_QUIZ_QUESTIONS = 15;

export const getRandomQuizQuestion = (excludeIds: string[] = []) => {
  const availableItems = quizItems.filter(item => !excludeIds.includes(item.id));
  if (availableItems.length < 4) return null;
  
  // Select random correct answer
  const correctAnswer = availableItems[Math.floor(Math.random() * availableItems.length)];
  
  // Get 3 random wrong answers
  const wrongAnswers: QuizItem[] = [];
  const remainingItems = availableItems.filter(item => item.id !== correctAnswer.id);
  
  while (wrongAnswers.length < 3 && remainingItems.length > 0) {
    const randomIndex = Math.floor(Math.random() * remainingItems.length);
    wrongAnswers.push(remainingItems.splice(randomIndex, 1)[0]);
  }
  
  // Shuffle options
  const options = [...wrongAnswers, correctAnswer].sort(() => Math.random() - 0.5);
  
  // Generate question based on category
  const questionTypes = [
    `Where is the ${correctAnswer.name}?`,
    `Find the ${correctAnswer.name}!`,
    `Which one is ${correctAnswer.name}?`,
    `Can you find ${correctAnswer.name}?`,
  ];
  
  return {
    question: questionTypes[Math.floor(Math.random() * questionTypes.length)],
    correctAnswer,
    options,
  };
};
