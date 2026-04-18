import { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ImageBackground,
  ActivityIndicator,
} from 'react-native';

import { sendOtp, verifyOtp, changePassword } from '../services/api';

export default function ForgotPasswordScreen({ navigation }: any) {
  const [email, setEmail] = useState('');
  const [otp, setOtp] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);

  // =======================
  // VALIDATE EMAIL
  // =======================
  const isValidEmail = (email: string) => {
    return /\S+@\S+\.\S+/.test(email);
  };

  // =======================
  // STEP 1: SEND OTP
  // =======================
  const handleSendOTP = async () => {
    if (!email.trim()) return alert('Please enter your email');

    if (!isValidEmail(email.trim())) {
      return alert('Invalid email format');
    }

    try {
      setLoading(true);

      await sendOtp(email.trim());

      alert('OTP sent to your email!');
      setStep(2);

    } catch (error: any) {
      console.log(error);
      alert(error?.response?.data?.error || 'Email not found');
    } finally {
      setLoading(false);
    }
  };

  // =======================
  // STEP 2: VERIFY OTP
  // =======================
  const handleVerifyOTP = async () => {
    if (!otp.trim()) return alert('Enter OTP');

    try {
      setLoading(true);

      await verifyOtp(email.trim(), otp.trim());

      alert('OTP verified!');
      setStep(3);

    } catch (error: any) {
      console.log(error);
      alert(error?.response?.data?.error || 'Invalid OTP');
    } finally {
      setLoading(false);
    }
  };

  // =======================
  // STEP 3: CHANGE PASSWORD
  // =======================
  const handleChangePassword = async () => {
    if (!newPassword || !confirmPassword) {
      return alert('Please fill all fields');
    }

    if (newPassword.length < 6) {
      return alert('Password must be at least 6 characters');
    }

    if (newPassword !== confirmPassword) {
      return alert('Passwords do not match');
    }

    try {
      setLoading(true);

      await changePassword(email.trim(), newPassword);

      alert('Password updated successfully!');
      navigation.replace('Login');

    } catch (error: any) {
      console.log(error);
      alert(error?.response?.data?.error || 'Error updating password');
    } finally {
      setLoading(false);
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

          {/* BACK */}
          <TouchableOpacity
            style={styles.backContainer}
            onPress={() => navigation.replace('Login')}
          >
            <View style={styles.backRow}>
              <Text style={styles.backIcon}>{'<'}</Text>
              <Text style={styles.backText}>Back to Login</Text>
            </View>
          </TouchableOpacity>

          <Text style={styles.title}>Reset Your Password</Text>

          {/* STEP 1 */}
          {step === 1 && (
            <>
              <TextInput
                placeholder="Enter your email"
                style={styles.input}
                value={email}
                onChangeText={setEmail}
                keyboardType="email-address"
                autoCapitalize="none"
              />

              <TouchableOpacity
                style={styles.button}
                onPress={handleSendOTP}
                disabled={loading}
              >
                {loading ? (
                  <ActivityIndicator color="#fff" />
                ) : (
                  <Text style={styles.buttonText}>Send OTP</Text>
                )}
              </TouchableOpacity>
            </>
          )}

          {/* STEP 2 */}
          {step === 2 && (
            <>
              <TextInput
                placeholder="Enter OTP"
                style={styles.input}
                value={otp}
                onChangeText={setOtp}
                keyboardType="numeric"
              />

              <TouchableOpacity
                style={styles.button}
                onPress={handleVerifyOTP}
                disabled={loading}
              >
                {loading ? (
                  <ActivityIndicator color="#fff" />
                ) : (
                  <Text style={styles.buttonText}>Verify OTP</Text>
                )}
              </TouchableOpacity>
            </>
          )}

          {/* STEP 3 */}
          {step === 3 && (
            <>
              {/* NEW PASSWORD */}
              <View style={styles.passwordContainer}>
                <TextInput
                  placeholder="New Password"
                  secureTextEntry={!showPassword}
                  style={styles.passwordInput}
                  value={newPassword}
                  onChangeText={setNewPassword}
                />

                <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
                  <Text style={styles.showText}>
                    {showPassword ? 'Hide' : 'Show'}
                  </Text>
                </TouchableOpacity>
              </View>

              {/* CONFIRM PASSWORD */}
              <View style={styles.passwordContainer}>
                <TextInput
                  placeholder="Confirm Password"
                  secureTextEntry={!showConfirmPassword}
                  style={styles.passwordInput}
                  value={confirmPassword}
                  onChangeText={setConfirmPassword}
                />

                <TouchableOpacity onPress={() => setShowConfirmPassword(!showConfirmPassword)}>
                  <Text style={styles.showText}>
                    {showConfirmPassword ? 'Hide' : 'Show'}
                  </Text>
                </TouchableOpacity>
              </View>

              <TouchableOpacity
                style={styles.button}
                onPress={handleChangePassword}
                disabled={loading}
              >
                {loading ? (
                  <ActivityIndicator color="#fff" />
                ) : (
                  <Text style={styles.buttonText}>Change Password</Text>
                )}
              </TouchableOpacity>
            </>
          )}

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
  },
  backContainer: {
    alignSelf: 'flex-start',
    marginBottom: 10,
  },
  backRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  backIcon: {
    fontSize: 16,
    color: '#d32f2f',
    marginRight: 6,
    fontWeight: 'bold',
  },
  backText: {
    color: '#d32f2f',
    fontWeight: '600',
    fontSize: 12,
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 20,
  },
  input: {
    backgroundColor: '#f2f2f2',
    borderRadius: 10,
    padding: 12,
    marginBottom: 10,
  },
  passwordContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f2f2f2',
    borderRadius: 10,
    paddingHorizontal: 10,
    marginBottom: 10,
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
  button: {
    marginTop: 10,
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