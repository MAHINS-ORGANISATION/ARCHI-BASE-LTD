const fs = require('fs');
const path = require('path');

const extraProguardRules = fs.readFileSync(path.join(__dirname, 'proguard-rules.pro'), 'utf8');

/** @type {import('@expo/config').ExpoConfig} */
module.exports = {
  name: 'Baseonix',
  slug: 'baseonix',
  version: '1.0.0',
  orientation: 'portrait',
  icon: './assets/images/logo.png',
  scheme: 'baseonix',
  userInterfaceStyle: 'automatic',
  newArchEnabled: true,
  extra: {
    eas: {
      projectId: 'a760bfeb-6ae1-4742-9d35-186341629451',
    },
  },
  ios: {
    supportsTablet: true,
    bundleIdentifier: 'com.archibaseltd.baseonix',
  },
  android: {
    package: 'com.archibaseltd.baseonix',
    versionCode: 1,
    softwareKeyboardLayoutMode: 'resize',
    blockedPermissions: [
      'android.permission.ACCESS_COARSE_LOCATION',
      'android.permission.ACCESS_FINE_LOCATION',
      'android.permission.CAMERA',
      'android.permission.RECORD_AUDIO',
      'android.permission.READ_CONTACTS',
      'android.permission.WRITE_CONTACTS',
      'android.permission.READ_CALENDAR',
      'android.permission.WRITE_CALENDAR',
      'android.permission.READ_PHONE_STATE',
      'android.permission.READ_CALL_LOG',
      'android.permission.READ_SMS',
      'android.permission.SEND_SMS',
      'android.permission.BODY_SENSORS',
      'android.permission.ACTIVITY_RECOGNITION',
    ],
    adaptiveIcon: {
      backgroundColor: '#E6F4FE',
      foregroundImage: './assets/images/logo.png',
      backgroundImage: './assets/images/android-icon-background.png',
      monochromeImage: './assets/images/android-icon-monochrome.png',
    },
    edgeToEdgeEnabled: true,
    predictiveBackGestureEnabled: false,
  },
  web: {
    output: 'static',
    favicon: './assets/images/favicon.png',
  },
  plugins: [
    'expo-router',
    [
      'expo-splash-screen',
      {
        image: './assets/images/logo.png',
        imageWidth: 200,
        resizeMode: 'contain',
        backgroundColor: '#ffffff',
        dark: {
          backgroundColor: '#000000',
        },
      },
    ],
    [
      'expo-build-properties',
      {
        android: {
          compileSdkVersion: 35,
          targetSdkVersion: 35,
          minSdkVersion: 24,
          enableMinifyInReleaseBuilds: true,
          enableShrinkResourcesInReleaseBuilds: true,
          networkInspector: false,
          extraProguardRules,
        },
      },
    ],
  ],
  experiments: {
    typedRoutes: true,
    reactCompiler: false,
    tsconfigPaths: true,
  },
};
