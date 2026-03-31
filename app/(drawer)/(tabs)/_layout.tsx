import { Tabs } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useStore } from '../../../store/useStore';
import { useAppTheme } from '../../../hooks/useAppTheme';
import { Home, LayoutGrid, PackageSearch, ClipboardList, BookOpen } from 'lucide-react-native';
import { DrawerToggleButton } from '@react-navigation/drawer';

export default function TabsLayout() {
  const insets = useSafeAreaInsets();
  const t = useAppTheme();
  const cartCount = useStore((state) => state.cartLines.length);

  const bgColor = t.surface;
  const textColor = t.text;
  const tabActiveColor = t.tabActive;
  const tabInactiveColor = t.tabInactive;
  const tabPadBottom = Math.max(insets.bottom, 10);

  return (
    <Tabs
      screenOptions={{
        headerStatusBarHeight: insets.top,
        headerStyle: {
          backgroundColor: bgColor,
        },
        headerTitleStyle: {
          color: textColor,
          fontWeight: '700',
          fontSize: 18,
        },
        headerLeft: () => <DrawerToggleButton tintColor={textColor} />,
        tabBarStyle: {
          backgroundColor: bgColor,
          borderTopColor: t.tabBarBorder,
          paddingBottom: tabPadBottom,
          paddingTop: 8,
          minHeight: 52 + tabPadBottom,
        },
        tabBarActiveTintColor: tabActiveColor,
        tabBarInactiveTintColor: tabInactiveColor,
        tabBarLabelStyle: {
          fontSize: 11,
          fontWeight: '600',
        },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: 'ARCHI BASE LTD',
          tabBarIcon: ({ color, size }) => <Home color={color} size={size} />,
        }}
      />
      <Tabs.Screen
        name="services"
        options={{
          title: 'Services',
          tabBarIcon: ({ color, size }) => <LayoutGrid color={color} size={size} />,
        }}
      />
      <Tabs.Screen
        name="products"
        options={{
          title: 'Products',
          tabBarIcon: ({ color, size }) => <PackageSearch color={color} size={size} />,
        }}
      />
      <Tabs.Screen
        name="orders"
        options={{
          title: 'Orders',
          tabBarIcon: ({ color, size }) => <ClipboardList color={color} size={size} />,
          tabBarBadge: cartCount > 0 ? (cartCount > 99 ? '99+' : cartCount) : undefined,
          tabBarBadgeStyle: {
            backgroundColor: '#059669',
            color: '#fff',
            fontSize: 10,
            fontWeight: '700',
            minWidth: 20,
            height: 20,
            lineHeight: 20,
            borderRadius: 10,
          },
        }}
      />
      <Tabs.Screen
        name="blog"
        options={{
          title: 'Blog',
          tabBarIcon: ({ color, size }) => <BookOpen color={color} size={size} />,
        }}
      />
    </Tabs>
  );
}
