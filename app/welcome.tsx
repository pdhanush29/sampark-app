import { useRouter } from 'expo-router';
import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function WelcomeScreen() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <Text style={styles.logo}>AgriSmart</Text>

      <View style={styles.circle}>
        <Image
          source={{ uri: 'https://images.unsplash.com/photo-1586773860418-d37222d8fce3' }}
          style={styles.image}
        />
      </View>

      <Text style={styles.title}>Smarter Farming</Text>
      <Text style={styles.subtitle}>
        Real-time crop monitoring and automated irrigation control at your fingertips.
      </Text>

      <TouchableOpacity style={styles.loginBtn} onPress={() => router.push('/auth/login')}>
        <Text style={styles.loginText}>Login</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.signupBtn} onPress={() => router.push('/auth/signup')}>
        <Text style={styles.signupText}>Sign Up</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f6f8f6', alignItems: 'center', padding: 20 },
  logo: { fontSize: 22, fontWeight: 'bold', marginTop: 50, color: '#0d1b0d' },
  circle: { width: 260, height: 260, borderRadius: 130, backgroundColor: '#e9fbe9', justifyContent: 'center', alignItems: 'center', marginVertical: 40 },
  image: { width: 180, height: 180, borderRadius: 20 },
  title: { fontSize: 30, fontWeight: 'bold', color: '#0d1b0d', textAlign: 'center' },
  subtitle: { textAlign: 'center', marginVertical: 10, color: '#555' },
  loginBtn: { backgroundColor: '#13ec13', width: '100%', padding: 15, borderRadius: 12, alignItems: 'center', marginTop: 30 },
  loginText: { fontWeight: 'bold', fontSize: 18 },
  signupBtn: { backgroundColor: '#e7f3e7', width: '100%', padding: 15, borderRadius: 12, alignItems: 'center', marginTop: 15 },
  signupText: { fontWeight: 'bold', fontSize: 18 },
});
