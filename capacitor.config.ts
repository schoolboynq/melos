import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'io.melos.chanter',
  appName: 'Melos',
  webDir: 'dist',
  server: {
    androidScheme: 'https',
    iosScheme: 'capacitor'
  },
  android: {
    allowMixedContent: false,
    backgroundColor: '#f8f4eb'
  },
  ios: {
    backgroundColor: '#f8f4eb',
    contentInset: 'never'
  }
};

export default config;
