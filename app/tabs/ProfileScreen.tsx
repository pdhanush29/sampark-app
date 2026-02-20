import { Ionicons } from '@expo/vector-icons';
import { useEffect, useState } from 'react';
import { KeyboardTypeOptions } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { COLORS } from '../../styles/colors';

import {
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';

type User = {
  name: string;
  age: string;
  mobile: string;
  email: string;
  address: string;
  deviceId: string;
};

export default function ProfileScreen() {
  const [user, setUser] = useState<User>({
    name: '',
    age: '',
    mobile: '',
    email: '',
    address: '',
    deviceId: '',
  });

  /* 🔥 FETCH DATA FROM SIGNUP STORAGE */
  useEffect(() => {
    const loadUser = async () => {
      const data = await AsyncStorage.getItem('userProfile');
      if (data) setUser(JSON.parse(data));
    };
    loadUser();
  }, []);

  const updateField = (field: keyof User, value: string) => {
    setUser(prev => ({ ...prev, [field]: value }));
  };

  const saveProfile = async () => {
    await AsyncStorage.setItem('userProfile', JSON.stringify(user));
    alert('Profile Updated');
  };

  const logout = async () => {
    await AsyncStorage.clear();
    alert('Logged out');
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* HEADER */}
      <View style={styles.header}>
        <Ionicons name="arrow-back" size={24} />
        <Text style={styles.headerTitle}>User Profile</Text>
        <View style={{ width: 24 }} />
      </View>

      {/* PROFILE IMAGE */}
      <View style={styles.profileSection}>
        <Image
          source={{ uri: 'https://i.imgur.com/6VBx3io.png' }}
          style={styles.avatar}
        />
        <Text style={styles.name}>{user.name || 'User Name'}</Text>
        <Text style={styles.role}>Farm Manager</Text>
      </View>

      {/* PERSONAL INFO */}
      <View style={styles.card}>
        <SectionTitle title="Personal Information" icon="person" />

        <Input label="Age" value={user.age} onChangeText={t => updateField('age', t)} keyboard="numeric" />
        <Input label="Mobile Number" value={user.mobile} onChangeText={t => updateField('mobile', t)} />
        <Input label="Email Address" value={user.email} onChangeText={t => updateField('email', t)} />
        <Input label="Farm Address" value={user.address} onChangeText={t => updateField('address', t)} multiline height={90} />
      </View>

      {/* DEVICE */}
      <View style={styles.card}>
        <SectionTitle title="Hardware Configuration" icon="hardware-chip" />
        <Input label="Assigned Device ID" value={user.deviceId} onChangeText={t => updateField('deviceId', t)} />
      </View>

      <TouchableOpacity style={styles.primaryBtn} onPress={saveProfile}>
        <Ionicons name="save" size={20} />
        <Text style={styles.primaryText}>Update Profile</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.logoutBtn} onPress={logout}>
        <Ionicons name="log-out-outline" size={20} color={COLORS.textSecondary} />
        <Text style={styles.logoutText}>Logout</Text>
      </TouchableOpacity>

      <View style={{ height: 40 }} />
    </ScrollView>
  );
}

/* Reusable */
const SectionTitle = ({ title, icon }) => (
  <View style={styles.sectionTitleRow}>
    <Ionicons name={icon} size={18} color={COLORS.primary} />
    <Text style={styles.sectionTitle}>{title}</Text>
  </View>
);

const Input = ({ label, value, onChangeText, keyboard, multiline, height }) => (
  <View style={{ marginBottom: 14 }}>
    <Text style={styles.label}>{label}</Text>
    <TextInput
      value={value}
      onChangeText={onChangeText}
      keyboardType={keyboard}
      multiline={multiline}
      style={[styles.input, height ? { height } : null]}
    />
  </View>
);

/* Styles */
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background, paddingTop: 50 },
  header: { flexDirection: 'row', justifyContent: 'space-between', paddingHorizontal: 16, alignItems: 'center' },
  headerTitle: { fontSize: 18, fontWeight: 'bold' },
  profileSection: { alignItems: 'center', marginTop: 20 },
  avatar: { width: 120, height: 120, borderRadius: 60 },
  name: { fontSize: 20, fontWeight: 'bold', marginTop: 10 },
  role: { color: COLORS.primary },

  card: { backgroundColor: '#fff', margin: 16, borderRadius: 16, padding: 16, borderWidth: 1, borderColor: '#e5e7eb' },
  sectionTitleRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 10 },
  sectionTitle: { fontWeight: 'bold', fontSize: 16, marginLeft: 6 },
  label: { fontSize: 13, marginBottom: 4 },
  input: { backgroundColor: '#f6f8f6', borderRadius: 10, padding: 12, borderWidth: 1, borderColor: '#d1fae5' },

  primaryBtn: { flexDirection: 'row', backgroundColor: COLORS.primary, marginHorizontal: 16, padding: 16, borderRadius: 14, justifyContent: 'center', alignItems: 'center', marginTop: 10 },
  primaryText: { fontWeight: 'bold', marginLeft: 6 },

  logoutBtn: { flexDirection: 'row', borderWidth: 1, borderColor: '#d1d5db', marginHorizontal: 16, padding: 16, borderRadius: 14, justifyContent: 'center', alignItems: 'center', marginTop: 10 },
  logoutText: { color: COLORS.textSecondary, marginLeft: 6 },
});
