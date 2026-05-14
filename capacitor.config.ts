import { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.yourname.roomscanner',
  appName: '户型扫描大师',
  webDir: 'dist',
  server: {
    androidScheme: 'https'
  },
  plugins: {
    Camera: {
      allowEditing: false,
      resultType: 'uri',
      saveToGallery: false
    },
    Geolocation: {
      enableHighAccuracy: true,
      timeout: 5000,
      maximumAge: 0
    }
  }
};

export default config;
