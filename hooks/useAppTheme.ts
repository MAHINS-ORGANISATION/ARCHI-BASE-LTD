import { useMemo } from 'react';
import { getAppTheme } from '@/constants/theme';
import { useStore } from '@/store/useStore';

export function useAppTheme() {
  const isDarkMode = useStore((s) => s.isDarkMode);
  return useMemo(() => getAppTheme(isDarkMode), [isDarkMode]);
}
