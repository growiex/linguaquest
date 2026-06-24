export const MOCK_USER = {
  id: "user_123",
  name: "Alex Explorer",
  email: "alex@example.com",
  streak: 12,
  xp: 3450,
  level: "Beginner",
  learning_language: "Hindi",
  native_language: "English",
  avatar: "https://i.pravatar.cc/150?u=a042581f4e29026704d"
};

export const MOCK_VOCABULARY = [
  { id: 1, word: "Namaste", translation: "Hello / Greetings", mastery: 100, last_reviewed: "2023-10-25" },
  { id: 2, word: "Dhanyavad", translation: "Thank you", mastery: 80, last_reviewed: "2023-10-26" },
  { id: 3, word: "Kaise ho?", translation: "How are you?", mastery: 60, last_reviewed: "2023-10-27" },
  { id: 4, word: "Haan", translation: "Yes", mastery: 95, last_reviewed: "2023-10-25" },
  { id: 5, word: "Nahi", translation: "No", mastery: 90, last_reviewed: "2023-10-25" },
];

export const MOCK_MISSIONS = [
  { id: 1, task: "Learn 5 new words", xp: 50, is_completed: true },
  { id: 2, task: "Complete one conversation", xp: 100, is_completed: false },
  { id: 3, task: "Finish one story", xp: 150, is_completed: false },
  { id: 4, task: "Practice speaking for 5 minutes", xp: 75, is_completed: false },
];

export const MOCK_ACHIEVEMENTS = [
  { id: 1, badge: "First Conversation", icon: "💬", unlocked: true, date: "2023-10-01" },
  { id: 2, badge: "7-Day Streak", icon: "🔥", unlocked: true, date: "2023-10-07" },
  { id: 3, badge: "100 Words Learned", icon: "📚", unlocked: false, date: null },
  { id: 4, badge: "Story Explorer", icon: "🗺️", unlocked: false, date: null },
];

export const MOCK_STORIES = [
  { id: 1, title: "Lost in Delhi", category: "Adventure", difficulty: "Beginner", progress: 100, thumbnail: "🕌" },
  { id: 2, title: "The Chai Wala", category: "Daily Life", difficulty: "Beginner", progress: 50, thumbnail: "☕" },
  { id: 3, title: "Train to Mumbai", category: "Travel", difficulty: "Intermediate", progress: 0, thumbnail: "🚆" },
];

export const MOCK_CHAT_HISTORY = [
  { role: "assistant", content: "Namaste! Kaise ho? (Hello! How are you?)" },
  { role: "user", content: "Main theek hoon. (I am fine.)" },
  { role: "assistant", content: "Bahut badhiya! Aaj kya kar rahe ho? (Very good! What are you doing today?)" }
];
