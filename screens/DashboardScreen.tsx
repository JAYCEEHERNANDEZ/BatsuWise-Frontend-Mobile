import { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
} from 'react-native';

export default function DashboardScreen({ navigation }: any) {
  const [submeter, setSubmeter] = useState('Submeter 1');
  const [showDropdown, setShowDropdown] = useState(false);
  const [showMenu, setShowMenu] = useState(false);
  

  const submeters = ['Submeter 1', 'Submeter 2', 'Submeter 3'];

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.scrollContent}
      showsVerticalScrollIndicator={false}
    >

      {/* HEADER */}
      <View style={styles.headerRow}>
        <Text style={styles.logo}>Batangas State University - Balayan</Text>

        <TouchableOpacity onPress={() => setShowMenu(!showMenu)}>
          <Text style={styles.avatar}>👤</Text>
        </TouchableOpacity>
      </View>

      {/* AVATAR MENU */}
      {showMenu && (
        <View style={styles.menu}>
          <TouchableOpacity
            style={styles.menuItem}
            onPress={() => {
              setShowMenu(false);
              navigation.navigate('ForgotPassword');
            }}
          >
            <Text>Reset Password</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.menuItem}
            onPress={() => {
              setShowMenu(false);
              navigation.replace('Login');
            }}
          >
            <Text style={{ color: 'red' }}>Logout</Text>
          </TouchableOpacity>
        </View>
      )}

      {/* TITLE */}
      <Text style={styles.section}>UTILITY MANAGEMENT</Text>
      <Text style={styles.title}>Record Consumption</Text>
      

      {/* STATUS */}
      <View style={styles.card}>
        <View style={styles.statusRow}>
          <View style={styles.statusIcon}>
            <Text style={{ color: '#fff' }}>!</Text>
          </View>

          <View>
            <Text style={styles.statusTitle}>Reading Status</Text>
            <Text style={styles.statusSub}>Pending your input for March</Text>
          </View>

          <View style={styles.badge}>
            <Text style={styles.badgeText}>UNREAD</Text>
          </View>
        </View>
      </View>

      {/* MONTH */}
      <View style={styles.card}>
        <Text style={styles.label}>MONTH SELECTION</Text>

        <View style={styles.inputBox}>
          <Text style={styles.inputText}>March</Text>
          <Text>📅</Text>
        </View>
      </View>

      {/* SUBMETER */}
      <View style={styles.card}>
        <Text style={styles.label}>SELECT METER</Text>

        <TouchableOpacity
          style={styles.inputBox}
          onPress={() => setShowDropdown(!showDropdown)}
        >
          <Text style={styles.inputText}>{submeter}</Text>
          <Text style={{ color: 'red' }}>📡</Text>
        </TouchableOpacity>

        {showDropdown && (
          <View style={styles.dropdown}>
            {submeters.map((item) => (
              <TouchableOpacity
                key={item}
                style={styles.dropdownItem}
                onPress={() => {
                  setSubmeter(item);
                  setShowDropdown(false);
                }}
              >
                <Text>{item}</Text>
              </TouchableOpacity>
            ))}
          </View>
        )}
      </View>

      {/* SCAN */}
      <View style={styles.scanCard}>
        <Text style={styles.scanTitle}>Ready to update?</Text>
        <Text style={styles.scanDesc}>
          Point your camera at the digital display of your meter.
        </Text>

        <TouchableOpacity
          style={styles.scanButton}
          onPress={() => navigation.navigate('Scanner')}
        >
          <Text style={styles.scanText}>Start Scanning</Text>
        </TouchableOpacity>
      </View>

      {/* SCHEDULE */}
      <Text style={styles.scheduleTitle}>📅 Schedule</Text>

      <View style={styles.scheduleCard}>
        <View>
          <Text style={styles.small}>Next Reading</Text>
          <Text style={styles.date}>April 30, 2026</Text>
        </View>

        <View>
          <Text style={styles.small}>ASSET</Text>
          <Text style={styles.asset}>1 and 2</Text>
        </View>
      </View>

    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f4f4f4',
    padding: 20,
  },

  scrollContent: {
    paddingBottom: 120, // 🔥 FIX SCROLL
    flexGrow: 1,
  },

  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 40,
    marginBottom: 20,
  },

  avatar: {
    fontSize: 20,
  },

  logo: {
    fontWeight: 'bold',
    color: '#d32f2f',
    fontSize: 14,
  },

  /* MENU */
  menu: {
    position: 'absolute',
    top: 80,
    right: 20,
    backgroundColor: '#fff',
    borderRadius: 10,
    padding: 10,
    elevation: 5,
    zIndex: 100,
  },

  menuItem: {
    padding: 10,
  },

  section: {
    fontSize: 12,
    color: 'gray',
  },

  title: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 20,
  },

  card: {
    backgroundColor: '#fff',
    padding: 15,
    borderRadius: 20,
    marginBottom: 15,
  },

  statusRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  statusIcon: {
    backgroundColor: '#e57373',
    padding: 10,
    borderRadius: 50,
  },

  statusTitle: {
    fontWeight: 'bold',
  },

  statusSub: {
    color: 'gray',
    fontSize: 12,
  },

  badge: {
    backgroundColor: '#f8cdd0',
    padding: 8,
    borderRadius: 20,
  },

  badgeText: {
    color: '#d32f2f',
    fontSize: 10,
  },

  label: {
    fontSize: 10,
    color: 'gray',
    marginBottom: 10,
  },

  inputBox: {
    backgroundColor: '#f2f2f2',
    padding: 15,
    borderRadius: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },

  inputText: {
    fontSize: 16,
  },

  dropdown: {
    backgroundColor: '#fff',
    borderRadius: 10,
    marginTop: 5,
    elevation: 3,
  },

  dropdownItem: {
    padding: 12,
    borderBottomWidth: 1,
    borderColor: '#eee',
  },

  scanCard: {
    backgroundColor: '#fff',
    padding: 20,
    borderRadius: 25,
    marginVertical: 8,
    alignItems: 'center',
  },

  scanTitle: {
    fontSize: 20,
    fontWeight: 'bold',
  },

  scanDesc: {
    textAlign: 'center',
    color: 'gray',
    marginVertical: 10,
  },

  scanButton: {
    backgroundColor: '#d32f2f',
    padding: 15,
    borderRadius: 30,
  },

  scanText: {
    color: '#fff',
    fontWeight: 'bold',
  },

  scheduleTitle: {
    fontSize: 18,
    fontWeight: 'bold',
  },

  scheduleCard: {
    backgroundColor: '#fff',
    padding: 15,
    borderRadius: 20,
    marginTop: 10,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },

  small: {
    fontSize: 10,
    color: 'gray',
  },

  date: {
    fontSize: 18,
    fontWeight: 'bold',
  },

  asset: {
    color: '#d32f2f',
    fontWeight: 'bold',
  },
});