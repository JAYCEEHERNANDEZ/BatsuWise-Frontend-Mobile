import { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { ImageBackground } from 'react-native';

export default function LoginScreen({ navigation }: any) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

  return (
  <ImageBackground
  source={require('../assets/BatStateU_Pablo_Borbon_Main_I.jpg')}
  style={{ flex: 1 }}
  resizeMode="cover"
>
    <View style={styles.overlay}>
      <View style={styles.card}>
        <Text style={styles.logo}>💧</Text>
        <Text style={styles.title}>Welcome!</Text>
        <Text style={styles.subtitle}>BATSU-Wise Login</Text>

        <Text style={styles.label}>Username</Text>
        <TextInput
          placeholder="Enter Username"
          style={styles.input}
          value={username}
          onChangeText={setUsername}
        />

        <Text style={styles.label}>Password</Text>
        <TextInput
          placeholder="Enter Password"
          secureTextEntry
          style={styles.input}
          value={password}
          onChangeText={setPassword}
        />

        <TouchableOpacity
          style={styles.button}
          onPress={() => navigation.navigate('Dashboard')}
        >
          <Text style={styles.buttonText}>Login</Text>
        </TouchableOpacity>
      </View>
    </View>
  </ImageBackground>
);
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffff', // WHITE BG
    justifyContent: 'center',
    alignItems: 'center',
  },

  card: {
    width: '85%',
    backgroundColor: '#fff',
    borderRadius: 20,
    padding: 25,

    // Shadow (iOS)
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 10,

    // Shadow (Android)
    elevation: 5,
  },

  logo: {
    fontSize: 40,
    textAlign: 'center',
    marginBottom: 10,
  },

  title: {
    fontSize: 26,
    fontWeight: 'bold',
    textAlign: 'center',
  },

  subtitle: {
    textAlign: 'center',
    marginBottom: 20,
    color: 'gray',
  },

  label: {
    marginTop: 10,
    marginBottom: 5,
    fontWeight: '600',
  },

  input: {
    backgroundColor: '#f2f2f2',
    borderRadius: 10,
    padding: 12,
  },

  button: {
    marginTop: 20,
    backgroundColor: '#d32f2f', // RED THEME 🔴
    padding: 15,
    borderRadius: 10,
  },

  buttonText: {
    color: '#fff',
    textAlign: 'center',
    fontWeight: 'bold',
  },
  overlay: {
  flex: 1,
  backgroundColor: 'rgba(0,0,0,0.4)', // dark overlay
  justifyContent: 'center',
  alignItems: 'center',
},
});
