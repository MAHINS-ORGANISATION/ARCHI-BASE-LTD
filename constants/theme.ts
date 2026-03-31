/**
 * Below are the colors that are used in the app. The colors are defined in the light and dark mode.
 * There are many other ways to style your app. For example, [Nativewind](https://www.nativewind.dev/), [Tamagui](https://tamagui.dev/), [unistyles](https://reactnativeunistyles.vercel.app), etc.
 */

import { Platform } from 'react-native';

const tintColorLight = '#0a7ea4';
const tintColorDark = '#fff';

export const Colors = {
  light: {
    text: '#11181C',
    background: '#fff',
    tint: tintColorLight,
    icon: '#687076',
    tabIconDefault: '#687076',
    tabIconSelected: tintColorLight,
  },
  dark: {
    text: '#ECEDEE',
    background: '#151718',
    tint: tintColorDark,
    icon: '#9BA1A6',
    tabIconDefault: '#9BA1A6',
    tabIconSelected: tintColorDark,
  },
};

/** Semantic palette for main app screens (synced with Zustand `isDarkMode`). */
export type AppTheme = {
  background: string;
  surface: string;
  text: string;
  muted: string;
  border: string;
  inputBg: string;
  emojiPickerBg: string;
  emojiSelectedBg: string;
  iconCircleBg: string;
  accentSoft: string;
  brandAccent: string;
  heroSuccessBg: string;
  placeholderSurface: string;
  tabActive: string;
  tabInactive: string;
  tabBarBorder: string;
  drawerActiveBg: string;
  drawerFooterBorder: string;
  detailDivider: string;
};

export function getAppTheme(isDark: boolean): AppTheme {
  if (isDark) {
    return {
      background: '#0a0a0a',
      surface: '#1a1a1a',
      text: '#F3F4F6',
      muted: '#94a3b8',
      border: '#1e293b',
      inputBg: '#141414',
      emojiPickerBg: '#141414',
      emojiSelectedBg: '#334155',
      iconCircleBg: '#1e293b',
      accentSoft: '#1e293b',
      brandAccent: '#4F46E5',
      heroSuccessBg: '#1e3a2f',
      placeholderSurface: '#2d2d2d',
      tabActive: '#20C997',
      tabInactive: '#94a3b8',
      tabBarBorder: '#1e293b',
      drawerActiveBg: '#1e293b',
      drawerFooterBorder: '#1e293b',
      detailDivider: '#1e293b',
    };
  }
  return {
    background: '#F4F6F8',
    surface: '#FFFFFF',
    text: '#0f172a',
    muted: '#64748b',
    border: '#e2e8f0',
    inputBg: '#F1F5F9',
    emojiPickerBg: '#F1F5F9',
    emojiSelectedBg: '#e2e8f0',
    iconCircleBg: '#F1F5F9',
    accentSoft: '#EEF2FF',
    brandAccent: '#0A2540',
    heroSuccessBg: '#ecfdf5',
    placeholderSurface: '#f1f5f9',
    tabActive: '#0A2540',
    tabInactive: '#64748b',
    tabBarBorder: '#e2e8f0',
    drawerActiveBg: '#F1F5F9',
    drawerFooterBorder: '#e2e8f0',
    detailDivider: '#e2e8f0',
  };
}

export const Fonts = Platform.select({
  ios: {
    /** iOS `UIFontDescriptorSystemDesignDefault` */
    sans: 'system-ui',
    /** iOS `UIFontDescriptorSystemDesignSerif` */
    serif: 'ui-serif',
    /** iOS `UIFontDescriptorSystemDesignRounded` */
    rounded: 'ui-rounded',
    /** iOS `UIFontDescriptorSystemDesignMonospaced` */
    mono: 'ui-monospace',
  },
  default: {
    sans: 'normal',
    serif: 'serif',
    rounded: 'normal',
    mono: 'monospace',
  },
  web: {
    sans: "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif",
    serif: "Georgia, 'Times New Roman', serif",
    rounded: "'SF Pro Rounded', 'Hiragino Maru Gothic ProN', Meiryo, 'MS PGothic', sans-serif",
    mono: "SFMono-Regular, Menlo, Monaco, Consolas, 'Liberation Mono', 'Courier New', monospace",
  },
});
