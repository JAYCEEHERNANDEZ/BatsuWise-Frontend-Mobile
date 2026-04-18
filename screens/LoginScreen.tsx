import { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ImageBackground,
} from 'react-native';

import { loginUser } from '../services/api';

export default function LoginScreen({ navigation }: any) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const handleLogin = async () => {
  try {
    const data = await loginUser(username, password);

    console.log('ROLE:', data.user.role);

    const role = data?.user?.role?.toLowerCase()?.trim();

    if (!role) {
      alert('User role not found. Please contact admin.');
      return;
    }

    // 🔥 GSO ONLY ACCESS
    if (role !== 'gso') {
      alert('Access denied. This app is for GSO users only.');
      return;
    }

    // ✅ ALLOWED
    navigation.replace('Dashboard', { role });

  } catch (error: any) {
    console.log('LOGIN ERROR:', error?.response?.data || error.message);
    alert(error?.response?.data?.error || 'Login failed');
  }
};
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

          {/* EMAIL */}
          <Text style={styles.label}>Email</Text>
          <TextInput
            placeholder="Enter Email"
            style={styles.input}
            value={username}
            onChangeText={setUsername}
          />

          {/* PASSWORD */}
          <Text style={styles.label}>Password</Text>

          <View style={styles.passwordContainer}>
            <TextInput
              placeholder="Enter Password"
              secureTextEntry={!showPassword}
              style={styles.passwordInput}
              value={password}
              onChangeText={setPassword}
            />

            <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
              <Text style={styles.showText}>
                {showPassword ? 'Hide' : 'Show'}
              </Text>
            </TouchableOpacity>
          </View>

          {/* FORGOT PASSWORD */}
          <TouchableOpacity
            style={styles.forgotContainer}
            onPress={() => navigation.navigate('ForgotPassword')}
          >
            <Text style={styles.forgotText}>Forgot Password?</Text>
          </TouchableOpacity>

          {/* LOGIN BUTTON */}
          <TouchableOpacity
            style={styles.button}
            onPress={handleLogin}
          >
            <Text style={styles.buttonText}>Login</Text>
          </TouchableOpacity>
        </View>
      </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },

  card: {
    width: '85%',
    backgroundColor: 'rgb(221, 221, 221)',
    borderRadius: 20,
    padding: 25,

    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 10,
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

  passwordContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f2f2f2',
    borderRadius: 10,
    paddingHorizontal: 10,
  },

  passwordInput: {
    flex: 1,
    paddingVertical: 12,
  },

  showText: {
    color: '#d32f2f',
    fontWeight: '600',
    fontSize: 13,
  },

  forgotContainer: {
    alignItems: 'flex-end',
    marginTop: 8,
  },

  forgotText: {
    color: '#d32f2f',
    fontSize: 12,
  },

  button: {
    marginTop: 20,
    backgroundColor: '#d32f2f',
    padding: 15,
    borderRadius: 10,
  },

  buttonText: {
    color: '#fff',
    textAlign: 'center',
    fontWeight: 'bold',
  },
});