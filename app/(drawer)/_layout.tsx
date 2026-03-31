import { Drawer } from 'expo-router/drawer';
import { DrawerContentScrollView, DrawerItem } from '@react-navigation/drawer';
import type { DrawerContentComponentProps } from '@react-navigation/drawer';
import { CommonActions, DrawerActions, useLinkBuilder } from '@react-navigation/native';
import { View, Text, StyleSheet, TouchableOpacity, Platform } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import { useStore } from '../../store/useStore';
import { useAppTheme } from '../../hooks/useAppTheme';
import { Home, User, Settings, Shield, Info, Send, ChevronRight } from 'lucide-react-native';
import { useRouter } from 'expo-router';
import { DrawerReturnButton } from '../../components/DrawerReturnButton';
import { dropShadow } from '../../utils/boxShadow';

const DRAWER_HEADER_TITLES: Record<string, string> = {
  profile: 'My Profile',
  contact: 'Contact',
  settings: 'Settings',
  privacy: 'Privacy Policy',
  'app-info': 'App Info',
};

/**
 * Default DrawerItemList only closes the drawer when the tabs route is already focused,
 * so users stay on e.g. Orders. Home must always jump to the Home tab (index).
 */
function DrawerRoutesList(props: DrawerContentComponentProps) {
  const { state, navigation, descriptors } = props;
  const { buildHref } = useLinkBuilder();

  const focusedRoute = state.routes[state.index];
  const focusedDescriptor = descriptors[focusedRoute.key];
  const {
    drawerActiveTintColor,
    drawerInactiveTintColor,
    drawerActiveBackgroundColor,
    drawerInactiveBackgroundColor,
  } = focusedDescriptor.options;

  return (
    <>
      {state.routes.map((route, i) => {
        const focused = i === state.index;

        const onPress = () => {
          const event = navigation.emit({
            type: 'drawerItemPress',
            target: route.key,
            canPreventDefault: true,
          });

          if (event.defaultPrevented) {
            return;
          }

          if (route.name === '(tabs)') {
            navigation.dispatch({
              ...CommonActions.navigate({
                name: '(tabs)',
                params: {
                  screen: 'index',
                },
              }),
              target: state.key,
            });
            navigation.dispatch(DrawerActions.closeDrawer());
            return;
          }

          if (focused) {
            navigation.dispatch({
              ...DrawerActions.closeDrawer(),
              target: state.key,
            });
          } else {
            navigation.dispatch({
              ...CommonActions.navigate(route),
              target: state.key,
            });
          }
        };

        const {
          title,
          drawerLabel,
          drawerIcon,
          drawerLabelStyle,
          drawerItemStyle,
          drawerAllowFontScaling,
        } = descriptors[route.key].options;

        return (
          <DrawerItem
            key={route.key}
            route={route}
            href={buildHref(route.name, route.params)}
            label={
              drawerLabel !== undefined
                ? drawerLabel
                : title !== undefined
                  ? title
                  : route.name
            }
            icon={drawerIcon}
            focused={focused}
            activeTintColor={drawerActiveTintColor}
            inactiveTintColor={drawerInactiveTintColor}
            activeBackgroundColor={drawerActiveBackgroundColor}
            inactiveBackgroundColor={drawerInactiveBackgroundColor}
            allowFontScaling={drawerAllowFontScaling}
            labelStyle={drawerLabelStyle}
            style={drawerItemStyle}
            onPress={onPress}
          />
        );
      })}
    </>
  );
}

function CustomDrawerContent(props: DrawerContentComponentProps) {
  const insets = useSafeAreaInsets();
  const profile = useStore((s) => s.profile);
  const router = useRouter();
  const t = useAppTheme();
  const bgColor = t.background;
  const mutedColor = t.muted;

  return (
    <View style={{ flex: 1, backgroundColor: bgColor }}>
      <DrawerContentScrollView {...props} contentContainerStyle={{ paddingTop: 0, paddingBottom: 8 }}>
        <View style={[styles.header, { paddingTop: insets.top, backgroundColor: '#040d18' }]}>
          <LinearGradient
            colors={['#040d18', '#071a2e', '#0A2540', '#0c3350']}
            locations={[0, 0.28, 0.62, 1]}
            start={{ x: 0, y: 0 }}
            end={{ x: 0.85, y: 1 }}
            style={StyleSheet.absoluteFillObject}
          />
          <LinearGradient
            colors={['rgba(32,201,151,0.14)', 'transparent', 'rgba(10,37,64,0.2)']}
            locations={[0, 0.45, 1]}
            start={{ x: 0.5, y: 0 }}
            end={{ x: 0.5, y: 1 }}
            style={StyleSheet.absoluteFillObject}
            pointerEvents="none"
          />
          <View style={styles.logoRim} pointerEvents="none" />

          <View style={styles.logoColumn}>
            <View style={styles.logoFrame}>
              <Image
                source={require('../../assets/images/logo.png')}
                style={styles.logoImage}
                contentFit="contain"
              />
            </View>
          </View>

          <LinearGradient
            colors={['transparent', 'rgba(4,13,24,0.45)', 'rgba(4,13,24,0.9)']}
            locations={[0, 0.4, 1]}
            style={styles.headerFade}
            pointerEvents="none"
          />

          <View style={styles.headerDivider} />

          <View style={styles.headerContent}>
            <TouchableOpacity
              onPress={() => router.push('/(drawer)/profile')}
              style={styles.profileContainer}
              activeOpacity={0.88}
            >
              <View style={styles.emojiCircle}>
                <Text style={styles.emoji}>{profile?.emoji || '\u{1F464}'}</Text>
              </View>
              <View style={{ flex: 1 }}>
                <Text style={styles.profileName}>{profile?.name || 'Create Profile'}</Text>
                <Text style={styles.profileCompany}>{profile?.company || 'Tap to set up'}</Text>
              </View>
              <ChevronRight color="rgba(255,255,255,0.7)" size={18} />
            </TouchableOpacity>
          </View>
        </View>

        <View style={{ paddingTop: 10 }}>
          <DrawerRoutesList {...props} />
        </View>
      </DrawerContentScrollView>
      <View
        style={[
          styles.footer,
          {
            borderTopColor: t.drawerFooterBorder,
            paddingBottom: Math.max(16, insets.bottom + 10),
          },
        ]}
      >
        <Text style={[styles.footerText, { color: mutedColor }]}>
          ARCHI BASE LTD {'\u00A9'} 2026
        </Text>
        <Text style={[styles.footerSubText, { color: mutedColor }]}>Data Processing & Hosting</Text>
      </View>
    </View>
  );
}

export default function DrawerLayout() {
  const t = useAppTheme();
  const bgColor = t.background;
  const textColor = t.text;

  return (
    <Drawer
      drawerContent={(props) => <CustomDrawerContent {...props} />}
      screenOptions={({ route }) => {
        const isTabs = route.name === '(tabs)';
        const drawerChrome = {
          drawerActiveBackgroundColor: t.drawerActiveBg,
          drawerActiveTintColor: '#0f5132',
          drawerInactiveTintColor: textColor,
          drawerLabelStyle: {
            marginLeft: 6,
            fontWeight: '600' as const,
            fontSize: 14,
          },
          drawerItemStyle: {
            borderRadius: 14,
            marginHorizontal: 8,
            marginVertical: 2,
            paddingLeft: 12,
            paddingRight: 12,
          },
          drawerStyle: {
            backgroundColor: bgColor,
            width: 300,
          },
        };

        if (isTabs) {
          return {
            ...drawerChrome,
            headerShown: false,
          };
        }

        return {
          ...drawerChrome,
          headerShown: true,
          headerTitle: DRAWER_HEADER_TITLES[route.name] ?? '',
          headerShadowVisible: false,
          headerStyle: {
            backgroundColor: t.surface,
            borderBottomWidth: 1,
            borderBottomColor: t.border,
          },
          headerTitleStyle: {
            color: t.text,
            fontWeight: '700',
            fontSize: 18,
          },
          headerTintColor: t.text,
          headerLeft: () => <DrawerReturnButton />,
        };
      }}
    >
      <Drawer.Screen
        name="(tabs)"
        options={{
          drawerLabel: 'Home',
          title: 'Home',
          drawerIcon: ({ color }) => <Home color={color} size={20} />,
        }}
      />
      <Drawer.Screen
        name="contact"
        options={{
          drawerLabel: 'Contact',
          title: 'Contact',
          drawerIcon: ({ color }) => <Send color={color} size={20} />,
        }}
      />
      <Drawer.Screen
        name="profile"
        options={{
          drawerLabel: 'My Profile',
          title: 'Profile',
          drawerIcon: ({ color }) => <User color={color} size={20} />,
        }}
      />
      <Drawer.Screen
        name="settings"
        options={{
          drawerLabel: 'Settings',
          title: 'Settings',
          drawerIcon: ({ color }) => <Settings color={color} size={20} />,
        }}
      />
      <Drawer.Screen
        name="privacy"
        options={{
          drawerLabel: 'Privacy Policy',
          title: 'Privacy Policy',
          drawerIcon: ({ color }) => <Shield color={color} size={20} />,
        }}
      />
      <Drawer.Screen
        name="app-info"
        options={{
          drawerLabel: 'App Info',
          title: 'App Info',
          drawerIcon: ({ color }) => <Info color={color} size={20} />,
        }}
      />
    </Drawer>
  );
}

const styles = StyleSheet.create({
  header: {
    minHeight: 264,
    overflow: 'hidden',
    borderBottomLeftRadius: 22,
    borderBottomRightRadius: 22,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderColor: 'rgba(255,255,255,0.14)',
    boxShadow: dropShadow('#000', 0.28, 0, 12, 16),
    ...Platform.select({
      android: { elevation: 10 },
      default: {},
    }),
  },
  /** Soft vignette so the header feels “full” to the rounded edge. */
  /** Inset frame so the header reads as one filled panel to the rounded border. */
  logoRim: {
    ...StyleSheet.absoluteFillObject,
    borderBottomLeftRadius: 22,
    borderBottomRightRadius: 22,
    borderLeftWidth: 1,
    borderRightWidth: 1,
    borderBottomWidth: 1,
    borderTopWidth: 0,
    borderColor: 'rgba(255,255,255,0.14)',
  },
  logoColumn: {
    width: '100%',
    paddingHorizontal: 10,
    paddingTop: 14,
    paddingBottom: 6,
    minHeight: 168,
    justifyContent: 'center',
    alignItems: 'stretch',
    zIndex: 1,
  },
  logoFrame: {
    flex: 1,
    width: '100%',
    minHeight: 140,
    maxHeight: 168,
    justifyContent: 'center',
    alignItems: 'center',
    boxShadow: dropShadow('#000', 0.45, 0, 12, 22),
    ...Platform.select({
      android: { elevation: 10 },
      default: {},
    }),
  },
  logoImage: {
    width: '100%',
    height: '100%',
    maxWidth: 280,
  },
  headerFade: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    height: 200,
    zIndex: 0,
  },
  headerDivider: {
    height: StyleSheet.hairlineWidth,
    marginHorizontal: 18,
    marginTop: 4,
    marginBottom: 10,
    backgroundColor: 'rgba(255,255,255,0.2)',
    zIndex: 2,
  },
  headerContent: {
    paddingHorizontal: 16,
    paddingBottom: 18,
    paddingTop: 0,
    zIndex: 2,
  },
  profileContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.14)',
    paddingVertical: 14,
    paddingHorizontal: 14,
    borderRadius: 18,
    borderWidth: 1.5,
    borderColor: 'rgba(255,255,255,0.32)',
    boxShadow: dropShadow('#000', 0.2, 0, 4, 10),
    ...Platform.select({
      android: { elevation: 3 },
      default: {},
    }),
  },
  emojiCircle: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: 'rgba(255,255,255,0.95)',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 14,
  },
  emoji: {
    fontSize: 24,
  },
  profileName: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '700',
    marginBottom: 3,
  },
  profileCompany: {
    color: 'rgba(255,255,255,0.7)',
    fontSize: 12,
    fontWeight: '500',
  },
  footer: {
    paddingHorizontal: 20,
    paddingTop: 16,
    borderTopWidth: 1,
    alignItems: 'center',
  },
  footerText: {
    fontSize: 12,
    fontWeight: '700',
    marginBottom: 4,
  },
  footerSubText: {
    fontSize: 10,
    fontWeight: '500',
  },
});
