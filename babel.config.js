module.exports = function (api) {
  api.cache(true);
  return {
    presets: [
      [
        'babel-preset-expo',
        {
          /**
           * Metro web serves the bundle as a classic script (not type="module").
           * Dependencies that emit `import.meta` would throw: "Cannot use import.meta outside a module".
           * @see https://github.com/expo/expo/issues/36384
           */
          unstable_transformImportMeta: true,
        },
      ],
    ],
    plugins: [
      [
        'module-resolver',
        {
          root: ['./'],
          alias: { '@': './' },
          extensions: ['.ios.js', '.android.js', '.js', '.jsx', '.json', '.tsx', '.ts'],
        },
      ],
      'react-native-reanimated/plugin',
    ],
  };
};
