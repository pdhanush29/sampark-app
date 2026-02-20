import { MaterialIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function AccountSuccess() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      
      <View style={styles.circle}>
        <MaterialIcons name="check" size={60} color="#2D6A4F" />
      </View>

      <Text style={styles.title}>Account created successfully</Text>

      <Text style={styles.subtitle}>
        Your account is ready! Now, let's personalize your experience by adding details about your field, crop type, and soil.
      </Text>

      <TouchableOpacity style={styles.button} onPress={() => router.push('/farm-setup/step1')}>
        <Text style={styles.buttonText}>Next ➜</Text>
      </TouchableOpacity>

      <Text style={styles.step}>STEP 1 OF 7</Text>

    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 20, backgroundColor: '#fff' },
  circle: { width: 120, height: 120, borderRadius: 60, backgroundColor: '#C7E9C0', justifyContent: 'center', alignItems: 'center', marginBottom: 30 },
  title: { fontSize: 22, fontWeight: 'bold', textAlign: 'center' },
  subtitle: { textAlign: 'center', marginVertical: 15, color: '#555' },
  button: { backgroundColor: '#2D6A4F', padding: 15, borderRadius: 12, marginTop: 20, width: '100%', alignItems: 'center' },
  buttonText: { color: '#fff', fontWeight: 'bold', fontSize: 18 },
  step: { marginTop: 20, color: '#aaa', letterSpacing: 2 }
});
 