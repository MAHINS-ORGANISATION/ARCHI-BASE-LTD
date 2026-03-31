import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import type { CatalogKind } from '../constants/catalog';

export type UserProfile = {
  name: string;
  email: string;
  phone: string;
  company: string;
  emoji: string;
};

export type CartLine = {
  key: string;
  kind: CatalogKind;
  id: string;
  title: string;
  subtitle: string;
};

interface AppState {
  hasCompletedOnboarding: boolean;
  isDarkMode: boolean;
  hapticsEnabled: boolean;
  profile: UserProfile | null;
  cartLines: CartLine[];
  setHasCompletedOnboarding: (value: boolean) => void;
  toggleDarkMode: () => void;
  toggleHaptics: () => void;
  setProfile: (profile: UserProfile | null) => void;
  updateProfile: (profile: Partial<UserProfile>) => void;
  addToCart: (line: Omit<CartLine, 'key'>) => void;
  removeFromCart: (key: string) => void;
  toggleCartItem: (kind: CatalogKind, id: string, title: string, subtitle: string) => void;
  isInCart: (kind: CatalogKind, id: string) => boolean;
  clearCart: () => void;
}

export const useStore = create<AppState>()(
  persist(
    (set, get) => ({
      hasCompletedOnboarding: false,
      isDarkMode: false,
      hapticsEnabled: true,
      profile: null,
      cartLines: [],
      setHasCompletedOnboarding: (value) => set({ hasCompletedOnboarding: value }),
      toggleDarkMode: () => set((state) => ({ isDarkMode: !state.isDarkMode })),
      toggleHaptics: () => set((state) => ({ hapticsEnabled: !state.hapticsEnabled })),
      setProfile: (profile) => set({ profile }),
      updateProfile: (updates) =>
        set((state) => ({
          profile: state.profile ? { ...state.profile, ...updates } : null,
        })),
      addToCart: (line) =>
        set((state) => {
          const key = `${line.kind}:${line.id}`;
          if (state.cartLines.some((c) => c.key === key)) return state;
          return { cartLines: [...state.cartLines, { ...line, key }] };
        }),
      removeFromCart: (key) =>
        set((state) => ({
          cartLines: state.cartLines.filter((c) => c.key !== key),
        })),
      toggleCartItem: (kind, id, title, subtitle) =>
        set((state) => {
          const key = `${kind}:${id}`;
          const exists = state.cartLines.some((c) => c.key === key);
          if (exists) {
            return { cartLines: state.cartLines.filter((c) => c.key !== key) };
          }
          return {
            cartLines: [...state.cartLines, { key, kind, id, title, subtitle }],
          };
        }),
      isInCart: (kind, id) => get().cartLines.some((c) => c.key === `${kind}:${id}`),
      clearCart: () => set({ cartLines: [] }),
    }),
    {
      name: 'baseonix-storage',
      storage: createJSONStorage(() => AsyncStorage),
      /** Prevents AsyncStorage/localStorage access during static SSR; we call `rehydrate()` on the client. */
      skipHydration: true,
    }
  )
);
