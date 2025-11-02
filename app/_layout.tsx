import { SplashScreenUniversal } from '@/components/splash/splash-screen';
import { SplashScreen, Stack } from 'expo-router';
import { useState } from 'react';

SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const [isReady, setIsReady] = useState(false);

  if (!isReady) {
    return <SplashScreenUniversal onFinish={() => setIsReady(true)} />;
  }

  return <Stack screenOptions={{ headerShown: false }} />;
}
