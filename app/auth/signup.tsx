import AsyncStorage from '@react-native-async-storage/async-storage';
import * as ImagePicker from 'expo-image-picker';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import {
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TextInputProps,
  TouchableOpacity,
  View,
} from 'react-native';

export default function SignupScreen() {
  const router = useRouter();

  const [photo, setPhoto] = useState<string | null>(null);
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [age, setAge] = useState('');
  const [mobile, setMobile] = useState('');
  const [email, setEmail] = useState('');
  const [address, setAddress] = useState('');
  const [deviceId, setDeviceId] = useState('');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

  /* ================= PHOTO PICK ================= */
  const pickImage = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({ quality: 0.7 });
    if (!result.canceled && result.assets.length > 0) {
      setPhoto(result.assets[0].uri);
    }
  };

  const takePhoto = async () => {
    const result = await ImagePicker.launchCameraAsync({ quality: 0.7 });
    if (!result.canceled && result.assets.length > 0) {
      setPhoto(result.assets[0].uri);
    }
  };

  /* ================= SAVE USER ================= */
  const handleSignup = async () => {
    const user = {
      firstName,
      lastName,
      age,
      mobile,
      email,
      address,
      deviceId,
      username,
      password,
      photo,
    };

    await AsyncStorage.setItem('user', JSON.stringify(user));
    router.replace('/account-success');
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={{ paddingBottom: 40 }}>
      <Text style={styles.header}>Create Account</Text>

      <TouchableOpacity style={styles.photoBox} onPress={pickImage}>
        {photo ? <Image source={{ uri: photo }} style={styles.photo} /> : <Text>Upload Photo</Text>}
      </TouchableOpacity>

      <TouchableOpacity onPress={takePhoto}>
        <Text style={styles.cameraText}>Use Camera</Text>
      </TouchableOpacity>

      <Input
        label="First Name"
        value={firstName}
        onChangeText={(t: string) => setFirstName(t.replace(/[^A-Za-z]/g, ''))}
      />

      <Input
        label="Last Name"
        value={lastName}
        onChangeText={(t: string) => setLastName(t.replace(/[^A-Za-z]/g, ''))}
      />

      <Input
        label="Age"
        value={age}
        keyboardType="numeric"
        onChangeText={(t: string) => setAge(t.replace(/[^0-9]/g, ''))}
      />

      <Input
        label="Mobile Number"
        value={mobile}
        keyboardType="phone-pad"
        onChangeText={(t: string) => setMobile(t.replace(/[^0-9]/g, '').slice(0, 10))}
      />

      <Input
        label="Email Address"
        value={email}
        keyboardType="email-address"
        autoCapitalize="none"
        onChangeText={(t: string) => setEmail(t)}
      />

      <Input label="Farm/Home Address" value={address} onChangeText={setAddress} multiline height={80} />
      <Input label="IoT Device ID" value={deviceId} onChangeText={setDeviceId} />
      <Input label="Username" value={username} onChangeText={setUsername} />
      <Input label="Create Password" value={password} onChangeText={setPassword} secureTextEntry />

      <TouchableOpacity style={styles.signupBtn} onPress={handleSignup}>
        <Text style={styles.signupText}>Create Account</Text>
      </TouchableOpacity>

      <Text style={styles.loginLink}>
        Already have an account?{' '}
        <Text style={{ color: '#13ec13' }} onPress={() => router.push('/auth/login')}>
          Login
        </Text>
      </Text>
    </ScrollView>
  );
}

/* ================= REUSABLE INPUT ================= */
interface InputProps extends TextInputProps {
  label: string;
  height?: number;
}

const Input: React.FC<InputProps> = ({ label, height, ...props }) => (
  <View style={{ marginTop: 10 }}>
    <Text style={styles.label}>{label}</Text>
    <TextInput style={[styles.input, height ? { height } : undefined]} {...props} />
  </View>
);

/* ================= STYLES ================= */
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f6f8f6', padding: 20 },
  header: { fontSize: 22, fontWeight: 'bold', textAlign: 'center', marginVertical: 20 },

  photoBox: {
    height: 120,
    width: 120,
    borderRadius: 60,
    borderWidth: 2,
    borderColor: '#ccc',
    alignSelf: 'center',
    justifyContent: 'center',
    alignItems: 'center',
    overflow: 'hidden',
  },
  photo: { width: '100%', height: '100%' },
  cameraText: { textAlign: 'center', color: '#13ec13', marginTop: 8 },

  label: { fontWeight: '600', marginBottom: 5 },
  input: {
    backgroundColor: '#fff',
    padding: 12,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#ddd',
  },

  signupBtn: {
    backgroundColor: '#13ec13',
    padding: 15,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 25,
  },
  signupText: { fontWeight: 'bold', fontSize: 18 },
  loginLink: { textAlign: 'center', marginTop: 20 },
});
