import { create } from 'zustand'
import type { Plan, UserProfile } from '../types/plan'

type State = {
  profile?: UserProfile;
  plan?: Plan;
  lastSavedAt?: string;
};

type Actions = {
  setProfile: (p: UserProfile) => void;
  setPlan: (pl: Plan) => void;
  reset: () => void;
};

export const usePlanStore = create<State & Actions>((set) => ({
  setProfile: (profile) => set({ profile }),
  setPlan: (plan) => set({ plan }),
  reset: () => set({ profile: undefined, plan: undefined }),
}))
