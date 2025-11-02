import * as Splash from 'expo-splash-screen';
import { useEffect, useState } from 'react';
import { Animated, Platform, StyleSheet, View } from 'react-native';

interface Props {
  onFinish: () => void;
}
export const SplashScreenUniversal = ({ onFinish }: Props) => {
  const [fadeAnim] = useState(new Animated.Value(0));
  const [isWebSplashVisible, setIsWebSplashVisible] = useState(Platform.OS === 'web');

  useEffect(() => {
    const run = async () => {
      if (Platform.OS === 'web') {
        Animated.timing(fadeAnim, {
          toValue: 1,
          duration: 800,
          useNativeDriver: true,
        }).start();

        setTimeout(() => {
          Animated.timing(fadeAnim, {
            toValue: 0,
            duration: 500,
            useNativeDriver: true,
          }).start(() => {
            setIsWebSplashVisible(false);
            onFinish();
          });
        }, 1500);
      } else {
        // Splash native (Expo)
        setTimeout(async () => {
          await Splash.hideAsync();
          onFinish();
        }, 1200);
      }
    };

    run();
  }, []);

  if (!isWebSplashVisible && Platform.OS === 'web') return null;

  return (
    <View style={styles.container}>
      <Animated.Image
        source={require('@/assets/images/splash-icon.png')}
        style={[styles.logo, { opacity: fadeAnim }]}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#ffffff',
  },
  logo: {
    width: 180,
    height: 180,
    resizeMode: 'contain',
  },
});
