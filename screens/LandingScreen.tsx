import { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Animated,
  Image,
} from 'react-native';

export default function LandingScreen({ navigation }: any) {
  const [overlayOpacity] = useState(new Animated.Value(0));

  const handlePress = () => {
    Animated.timing(overlayOpacity, {
      toValue: 1,
      duration: 500,
      useNativeDriver: true,
    }).start(() => {
      navigation.navigate('Login');
    });
  };

  return (
    <TouchableOpacity style={styles.container} onPress={handlePress}>
      <Text style={styles.text}>Tap anywhere to continue</Text>

      {/* Overlay */}
      <Animated.View style={[styles.overlay, { opacity: overlayOpacity }]}>

        {/* LOGO */}
        <Animated.View style={[styles.overlay, { opacity: overlayOpacity }]}>
  <Image
    source={require('../assets/bsu logo.png')}
    style={styles.logo}
  />
  {/* Bottom Text */}
  <View style={styles.bottomTextContainer}>
    <Text style={styles.bottomTitle}>Water Monitoring</Text>
    <Text style={styles.bottomSubtitle}>Balayan Campus</Text>
  </View>
</Animated.View>

      </Animated.View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffff',
    justifyContent: 'center',
    alignItems: 'center',
  },

  text: {
    fontSize: 18,
    color: 'gray',
  },

  overlay: {
  ...StyleSheet.absoluteFillObject,
  backgroundColor: '#ffffff', // ✅ MAKE SURE THIS IS WHITE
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
  color: '#333',
},

bottomSubtitle: {
  fontSize: 14,
  color: 'gray',
},
});
