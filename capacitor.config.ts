import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.limcamumbai.crm',
  appName: 'LIMCA CRM',
  webDir: 'build',
  server: {
    url: 'https://limca-crm.netlify.app',
    cleartext: false
  }
};

export default config;