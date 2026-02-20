import { MaterialIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

export default function LoginScreen() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      
      <Text style={styles.logo}>AgroControl</Text>

      <Text style={styles.title}>Welcome Back</Text>
      <Text style={styles.subtitle}>
        Monitor your crops and control pumps with ease.
      </Text>

      {/* USER ID FIELD */}
      <Text style={styles.label}>User ID or Mobile Number</Text>
      <View style={styles.inputBox}>
        <TextInput
          placeholder="Enter your ID or Phone"
          style={styles.input}
        />
        <MaterialIcons name="person" size={22} color="#4c9a4c" />
      </View>

      {/* PASSWORD FIELD */}
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginTop: 15 }}>
        <Text style={styles.label}>Password</Text>
        <Text style={styles.forgot}>Forgot?</Text>
      </View>

      <View style={styles.inputBox}>
        <TextInput
          placeholder="Enter your password"
          secureTextEntry
          style={styles.input}
        />
        <MaterialIcons name="visibility-off" size={22} color="#4c9a4c" />
      </View>

      <TouchableOpacity style={styles.otpLink}>
        <MaterialIcons name="sms" size={18} color="#13ec13" />
        <Text style={{ color: '#13ec13', marginLeft: 6 }}>Login via OTP instead</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.loginBtn} onPress={() => router.replace('/')}>
        <Text style={styles.loginText}>Login</Text>
      </TouchableOpacity>

      <Text style={styles.signupText}>
        New to AgroControl? 
        <Text style={{color:'#13ec13'}} onPress={() => router.push('/auth/signup')}> Create Account</Text>
      </Text>

    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f6f8f6', padding: 20, paddingTop: 60 },
  logo: { textAlign: 'center', fontSize: 20, fontWeight: 'bold', color: '#0d1b0d' },
  title: { fontSize: 30, fontWeight: 'bold', textAlign: 'center', marginTop: 30 },
  subtitle: { textAlign: 'center', marginVertical: 10, color: '#555' },
  label: { fontWeight: '600', marginTop: 10 },
  inputBox: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#cfe7cf',
    borderRadius: 12,
    paddingHorizontal: 15,
    backgroundColor: '#fff',
    marginTop: 5
  },
  input: { flex: 1, height: 50 },
  forgot: { color: '#13ec13', fontWeight: '600' },
  otpLink: { flexDirection: 'row', justifyContent: 'center', marginTop: 15 },
  loginBtn: {
    backgroundColor: '#13ec13',
    padding: 15,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 20,
  },
  loginText: { fontWeight: 'bold', fontSize: 18 },
  signupText: { textAlign: 'center', marginTop: 30 }
});
