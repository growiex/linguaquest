import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { MOCK_VOCABULARY, MOCK_STORIES, MOCK_ACHIEVEMENTS, MOCK_MISSIONS } from './mock-data'

export interface UserProfile {
  name: string
  learning_language: string
  native_language: string
  level: string
  time_commitment: string
  goal: string
  xp: number
  streak: number
}

interface VocabularyItem {
  id: number
  word: string
  translation: string
  mastery: number
  last_reviewed: string
}

interface StoryItem {
  id: number
  title: string
  category: string
  difficulty: string
  progress: number
  thumbnail: string
}

interface ChatMessage {
  role: 'user' | 'assistant' | 'system'
  content: string
}

interface Mission {
  id: number
  task: string
  xp: number
  is_completed: boolean
}

interface Achievement {
  id: number
  badge: string
  icon: string
  unlocked: boolean
  date: string | null
}

interface AppState {
  profile: UserProfile | null
  vocabulary: VocabularyItem[]
  stories: StoryItem[]
  chatHistory: Record<string, ChatMessage[]> // Keyed by mode e.g. 'friend', 'roleplay'
  missions: Mission[]
  achievements: Achievement[]
  
  // Actions
  setProfile: (profile: UserProfile) => void
  addXP: (amount: number) => void
  incrementStreak: () => void
  addVocabulary: (item: Omit<VocabularyItem, 'id' | 'last_reviewed'>) => void
  updateStoryProgress: (id: number, progress: number) => void
  addChatMessage: (mode: string, msg: ChatMessage) => void
  completeMission: (id: number) => void
  resetData: () => void
}

const initialData = {
  profile: null,
  vocabulary: MOCK_VOCABULARY,
  stories: MOCK_STORIES,
  chatHistory: {},
  missions: MOCK_MISSIONS,
  achievements: MOCK_ACHIEVEMENTS,
}

export const useUserStore = create<AppState>()(
  persist(
    (set) => ({
      ...initialData,
      
      setProfile: (profile) => set({ profile }),
      
      addXP: (amount) => set((state) => ({ 
        profile: state.profile ? { ...state.profile, xp: state.profile.xp + amount } : null 
      })),
      
      incrementStreak: () => set((state) => ({ 
        profile: state.profile ? { ...state.profile, streak: state.profile.streak + 1 } : null 
      })),
      
      addVocabulary: (item) => set((state) => {
        const newItem = {
          ...item,
          id: Date.now(),
          last_reviewed: new Date().toISOString()
        }
        return { vocabulary: [...state.vocabulary, newItem] }
      }),
      
      updateStoryProgress: (id, progress) => set((state) => ({
        stories: state.stories.map(s => s.id === id ? { ...s, progress } : s)
      })),
      
      addChatMessage: (mode, msg) => set((state) => ({
        chatHistory: {
          ...state.chatHistory,
          [mode]: [...(state.chatHistory[mode] || []), msg]
        }
      })),
      
      completeMission: (id) => set((state) => {
        const mission = state.missions.find(m => m.id === id)
        if (!mission || mission.is_completed) return state
        
        return {
          missions: state.missions.map(m => m.id === id ? { ...m, is_completed: true } : m),
          profile: state.profile ? { ...state.profile, xp: state.profile.xp + mission.xp } : null
        }
      }),
      
      resetData: () => set(initialData)
    }),
    {
      name: 'linguaquest-storage',
    }
  )
)
