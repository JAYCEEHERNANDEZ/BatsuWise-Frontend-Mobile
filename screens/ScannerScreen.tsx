import { useRef, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Modal,
  TextInput,
} from 'react-native';
import { CameraView, useCameraPermissions } from 'expo-camera';

export default function ScannerScreen({ navigation }: any) {
  const cameraRef = useRef<any>(null);
  const [permission, requestPermission] = useCameraPermissions();

  const [showModal, setShowModal] = useState(false);
  const [reading, setReading] = useState('');

  // ⛔ loading
  if (!permission) return <View />;

  // ❌ no permission
  if (!permission.granted) {
    return (
      <View style={styles.center}>
        <Text>No access to camera</Text>
        <TouchableOpacity onPress={requestPermission}>
          <Text style={{ color: 'blue', marginTop: 10 }}>
            Grant Permission
          </Text>
        </TouchableOpacity>
      </View>
    );
  }

  // 📸 TAKE PHOTO
  const takePicture = async () => {
    if (cameraRef.current) {
      await cameraRef.current.takePictureAsync();

      // 🔥 FAKE OCR VALUE (for demo)
      const detectedReading = '12345';

      setReading(detectedReading);
      setShowModal(true);
    }
  };

  // ✅ CONFIRM
  const handleConfirm = () => {
    setShowModal(false);

    navigation.replace('Dashboard', {
      reading: reading,
    });
  };

  return (
    <View style={{ flex: 1 }}>

      {/* CAMERA */}
      <CameraView style={styles.camera} ref={cameraRef}>

        <View style={styles.overlay}>

          {/* TOP DARK */}
          <View style={styles.topOverlay} />

          {/* CENTER GRID */}
          <View style={styles.middleRow}>
            <View style={styles.sideOverlay} />
            <View style={styles.frame} />
            <View style={styles.sideOverlay} />
          </View>

          {/* BOTTOM BUTTON */}
          <View style={styles.bottomOverlay}>
            <TouchableOpacity style={styles.captureBtn} onPress={takePicture}>
              <Text style={styles.captureText}>SCAN</Text>
            </TouchableOpacity>
          </View>

        </View>

      </CameraView>

      {/* 🔥 CONFIRM MODAL */}
      <Modal visible={showModal} transparent animationType="fade">
        <View style={styles.modalBg}>
          <View style={styles.modalCard}>

            <Text style={styles.modalTitle}>Confirm the Reading</Text>

            <TextInput
              value={reading}
              onChangeText={setReading}
              style={styles.input}
              keyboardType="numeric"
            />

            <TouchableOpacity style={styles.confirmBtn} onPress={handleConfirm}>
              <Text style={styles.confirmText}>Confirm</Text>
            </TouchableOpacity>

          </View>
        </View>
      </Modal>

    </View>
  );
}

const styles = StyleSheet.create({
  camera: {
    flex: 1,
  },

  /* GRID OVERLAY */
  overlay: {
    flex: 1,
    justifyContent: 'space-between',
  },

  topOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.6)',
  },

  middleRow: {
    flexDirection: 'row',
    height: 250,
  },

  sideOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.6)',
  },

  frame: {
    width: 250,
    borderWidth: 2,
    borderColor: '#fff',
  },

  bottomOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.6)',
    justifyContent: 'center',
    alignItems: 'center',
  },

  captureBtn: {
    backgroundColor: '#d32f2f',
    padding: 20,
    borderRadius: 50,
  },

  captureText: {
    color: '#fff',
    fontWeight: 'bold',
  },

  /* MODAL */
  modalBg: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.6)',
    justifyContent: 'center',
    alignItems: 'center',
  },

  modalCard: {
    width: '80%',
    backgroundColor: '#fff',
    padding: 20,
    borderRadius: 15,
  },

  modalTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 15,
  },

  input: {
    borderWidth: 1,
    padding: 12,
    borderRadius: 10,
    marginBottom: 15,
  },

  confirmBtn: {
    backgroundColor: '#d32f2f',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
  },

  confirmText: {
    color: '#fff',
    fontWeight: 'bold',
  },

  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});