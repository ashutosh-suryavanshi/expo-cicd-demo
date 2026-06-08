// Dynamic Expo config — runs at build time.
// Reads APP_ENV (set by eas.json profile) to switch app name + bundle ID
// between staging and production. This lets both versions live side-by-side
// on the same device.

const IS_STAGING = process.env.APP_ENV === 'staging';

export default {
  expo: {
    name: IS_STAGING ? 'Todo (Staging)' : 'Todo',
    slug: 'todo-demo',
    version: '1.0.0',
    orientation: 'portrait',
    userInterfaceStyle: 'light',
    newArchEnabled: true,

    ios: {
      bundleIdentifier: IS_STAGING
        ? 'com.demo.todo.staging'
        : 'com.demo.todo',
      supportsTablet: true,
      buildNumber: '1',
    },

    android: {
      package: IS_STAGING
        ? 'com.demo.todo.staging'
        : 'com.demo.todo',
      versionCode: 1,
    },

    extra: {
      appEnv: process.env.APP_ENV ?? 'development',
      eas: { projectId: '12c73354-3f79-4d92-b1b0-d77ad31f1b65' },
    },
  },
};
