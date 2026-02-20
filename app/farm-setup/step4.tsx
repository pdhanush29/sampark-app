import AsyncStorage from '@react-native-async-storage/async-storage';
import { useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
import { StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

export default function Step4() {
  const router = useRouter();
  const [surveyId, setSurveyId] = useState('');

  const isValid = surveyId.trim().length > 0;

  // 🔄 Restore if user comes back
  useEffect(() => {
    const loadSaved = async () => {
      const saved = await AsyncStorage.getItem('surveyId');
      if (saved) setSurveyId(saved);
    };
    loadSaved();
  }, []);

  /* ▶ SAVE + NEXT */
  const goNext = async () => {
    if (!isValid) return;

    await AsyncStorage.setItem('surveyId', surveyId.trim()); // ⭐ SAVE HERE
    router.push('/farm-setup/step5');
  };

  return (
    <View style={styles.container}>

      <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
        <Text style={styles.backText}>← Back</Text>
      </TouchableOpacity>

      <Text style={styles.header}>Farm Setup</Text>
      <Text style={styles.step}>Step 4 of 7</Text>

      <View style={styles.progressBar}>
        <View style={[styles.progressFill, { width: '57%' }]} />
      </View>

      <View style={styles.iconBox}>
        <Text style={{ fontSize: 28 }}>🗺️</Text>
      </View>

      <Text style={styles.title}>Land Details</Text>
      <Text style={styles.subtitle}>
        Enter your Land Survey Number or Record ID to map your IoT sensors.
      </Text>

      <Text style={styles.label}>Survey Number / ID</Text>
      <TextInput
        placeholder="e.g. 123/A or 4567"
        style={styles.input}
        value={surveyId}
        onChangeText={setSurveyId}
      />

      <TouchableOpacity>
        <Text style={styles.help}>❓ Where can I find this?</Text>
      </TouchableOpacity>

      <View style={styles.infoCard}>
        <Text style={styles.infoText}>
          This ID helps fetch soil type and historical weather patterns.
        </Text>
      </View>

      <TouchableOpacity
        style={[styles.button, !isValid && styles.disabledBtn]}
        disabled={!isValid}
        onPress={goNext}
      >
        <Text style={styles.buttonText}>Next Step ➜</Text>
      </TouchableOpacity>

    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f6f8f6', padding: 18 },

  backBtn: { marginBottom: 5 },
  backText: { fontSize: 16, fontWeight: '600' },

  header: { textAlign: 'center', fontSize: 20, fontWeight: 'bold' },
  step: { textAlign: 'center', color: '#13ec13', marginTop: 4, fontWeight: '600' },

  progressBar: { height: 6, backgroundColor: '#cfe7cf', borderRadius: 10, marginVertical: 10 },
  progressFill: { height: 6, backgroundColor: '#13ec13', borderRadius: 10 },

  iconBox: {
    backgroundColor: '#d9fbd9',
    height: 70,
    width: 70,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    marginVertical: 15
  },

  title: { fontSize: 28, fontWeight: 'bold', marginTop: 5 },
  subtitle: { color: '#666', marginBottom: 20 },

  label: { fontWeight: '600', marginBottom: 5 },

  input: {
    backgroundColor: '#fff',
    padding: 15,
    borderRadius: 14,
    borderWidth: 2,
    borderColor: '#cfe7cf',
    fontSize: 18
  },

  help: { color: '#13ec13', marginTop: 12, fontWeight: '600' },

  infoCard: {
    backgroundColor: '#fff',
    padding: 15,
    borderRadius: 14,
    marginTop: 25,
    borderWidth: 1,
    borderColor: '#cfe7cf'
  },
  infoText: { color: '#666' },

  button: {
    backgroundColor: '#13ec13',
    padding: 16,
    borderRadius: 14,
    alignItems: 'center',
    marginTop: 25
  },

  disabledBtn: { backgroundColor: '#9fd79f' },

  buttonText: { fontWeight: 'bold', fontSize: 18 }
});
