import AsyncStorage from '@react-native-async-storage/async-storage';
import { useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function Step7() {
  const router = useRouter();
  const [selected, setSelected] = useState<string | null>(null);

  useEffect(() => {
    const loadSaved = async () => {
      const saved = await AsyncStorage.getItem('practiceType');
      if (saved) setSelected(saved);
    };
    loadSaved();
  }, []);

  const finishSetup = async () => {
    if (!selected) {
      alert('Please choose a practice 🌱');
      return;
    }

    await AsyncStorage.setItem('practiceType', selected);
    router.push('/farm-setup/summary');
  };

  return (
    <View style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <Text style={styles.header}>Step 7 of 7</Text>

        <Text style={styles.title}>Package of Practices</Text>
        <Text style={styles.subtitle}>Choose a cultivation strategy.</Text>

        {['Organic', 'HighYield', 'Climate'].map(p => (
          <TouchableOpacity
            key={p}
            style={[styles.card, selected === p && styles.cardActive]}
            onPress={() => setSelected(p)}
          >
            <Text style={styles.cardText}>{p}</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      <TouchableOpacity
        style={[styles.finishBtn, !selected && styles.disabled]}
        disabled={!selected}
        onPress={finishSetup}
      >
        <Text style={styles.finishText}>Finish Setup ✔</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f6f8f6', padding: 20 },
  header: { fontSize: 20, fontWeight: 'bold', textAlign: 'center', marginBottom: 10 },
  title: { fontSize: 24, fontWeight: 'bold', marginBottom: 10 },
  subtitle: { color: '#666', marginBottom: 15 },
  card: { backgroundColor: '#fff', padding: 15, borderRadius: 10, marginBottom: 12 },
  cardActive: { borderWidth: 2, borderColor: '#13ec13' },
  cardText: { fontSize: 16, fontWeight: '600' },
  finishBtn: { backgroundColor: '#13ec13', padding: 16, borderRadius: 14, alignItems: 'center' },
  disabled: { backgroundColor: '#9fd79f' },
  finishText: { fontWeight: 'bold', fontSize: 18 }
});
