import { useEffect, useRef } from 'react';
import {
  View,
  StyleSheet,
  Animated,
  Image,
  Text,
} from 'react-native';

export default function LandingScreen({ navigation }: any) {
  const opacity = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    // fade in
    Animated.timing(opacity, {
      toValue: 1,
      duration: 800,
      useNativeDriver: true,
    }).start();

    // auto navigate after 2 seconds
    const timer = setTimeout(() => {
      navigation.replace('Login'); // replace para walang back
    }, 1000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <Animated.View style={[styles.container, { opacity }]}>
      <Image
        source={require('../assets/bsu logo.png')}
        style={styles.logo}
      />

      <View style={styles.bottomTextContainer}>
        <Text style={styles.bottomTitle}>Water Monitoring</Text>
        <Text style={styles.bottomSubtitle}>Balayan Campus</Text>
      </View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffff', // white splash
    justifyContent: 'center',
    alignItems: 'center',
  },

  logo: {
    width: 120,
    height: 120,
    resizeMode: 'contain',
  },

  bottomTextContainer: {
    position: 'absolute',
    bottom: 40,
    alignItems: 'center',
  },

  bottomTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#d32f2f', // red theme
  },

  bottomSubtitle: {
    fontSize: 14,
    color: 'gray',
  },
});