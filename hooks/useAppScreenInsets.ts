import { useSafeAreaInsets } from 'react-native-safe-area-context';

/** Consistent spacing for scroll content and fixed footers. */
export function useAppScreenInsets() {
  const insets = useSafeAreaInsets();
  const bottom = Math.max(insets.bottom, 0);
  return {
    insets,
    /** Scroll content end padding on tab screens (tab bar handles most bottom space). */
    tabScrollEnd: 14,
    /** Scroll end on drawer/stack screens without bottom tab bar. */
    drawerScrollEnd: bottom + 12,
    /** Extra space for keyboard-heavy forms (profile edit). */
    keyboardScrollExtra: 64,
  };
}
