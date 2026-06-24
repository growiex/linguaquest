import { create } from 'zustand';

export type AvatarState = 'idle' | 'listening' | 'thinking' | 'speaking';
export type AvatarId = 'asha' | 'arun';
export type LearningMode = 'friend' | 'adventure' | 'roleplay' | 'story';

interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
}

interface TutorState {
  avatarState: AvatarState;
  currentAvatar: AvatarId;
  currentMode: LearningMode;
  messages: Message[];
  isMicActive: boolean;
  
  setAvatarState: (state: AvatarState) => void;
  setCurrentAvatar: (avatar: AvatarId) => void;
  setCurrentMode: (mode: LearningMode) => void;
  addMessage: (message: Message) => void;
  setMicActive: (active: boolean) => void;
  clearMessages: () => void;
}

export const useTutorStore = create<TutorState>((set) => ({
  avatarState: 'idle',
  currentAvatar: 'asha',
  currentMode: 'friend',
  messages: [],
  isMicActive: false,

  setAvatarState: (state) => set({ avatarState: state }),
  setCurrentAvatar: (avatar) => set({ currentAvatar: avatar }),
  setCurrentMode: (mode) => set({ currentMode: mode }),
  addMessage: (message) => set((state) => ({ messages: [...state.messages, message] })),
  setMicActive: (active) => set({ isMicActive: active }),
  clearMessages: () => set({ messages: [] }),
}));
