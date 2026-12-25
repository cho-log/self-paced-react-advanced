import { create } from 'zustand';
import { persist } from 'zustand/middleware';

import { createCategorySlice } from './createCategorySlice';
import { createModalSlice } from './createModalSlice';

export const useAppStore = create(
  persist(
    (set) => ({
      ...createModalSlice(set),
      ...createCategorySlice(set),
    }),
    {
      name: 'app-store',
      partialize: (state) => ({ category: state.category }),
    },
  ),
);
