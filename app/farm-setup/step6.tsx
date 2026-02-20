import AsyncStorage from '@react-native-async-storage/async-storage';
import { useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
import { Image, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function Step6() {
  const router = useRouter();
  const [selected, setSelected] = useState<string | null>(null);

  // ✅ Only LOAD previous data, DO NOT redirect
  useEffect(() => {
    const load = async () => {
      const saved = await AsyncStorage.getItem('cropStage');
      if (saved) setSelected(saved);
    };
    load();
  }, []);

  const stages = [
    { name: 'Seedling', desc: 'Initial growth', img: 'https://images.unsplash.com/photo-1524593119773-8e28f2d8c06f' },
    { name: 'Vegetative', desc: 'Leaf growth', img: 'https://images.unsplash.com/photo-1501004318641-b39e6451bec6' },
    { name: 'Flowering', desc: 'Bloom stage', img: 'https://images.unsplash.com/photo-1501004318641-b39e6451bec6' },
    { name: 'Maturity', desc: 'Ready to harvest', img: 'https://images.unsplash.com/photo-1461354464878-ad92f492a5a0' }
  ];

  const goNext = async () => {
    if (!selected) return;
    await AsyncStorage.setItem('cropStage', selected);
    router.push('/farm-setup/step7'); // NEVER replace here
  };

  return (
    <View style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <Text style={styles.title}>What stage is your crop in?</Text>

        <View style={styles.grid}>
          {stages.map(stage => {
            const active = selected === stage.name;
            return (
              <TouchableOpacity
                key={stage.name}
                style={[styles.card, active && styles.cardActive]}
                onPress={() => setSelected(stage.name)}
              >
                <Image source={{ uri: stage.img }} style={styles.image} />
                <Text style={styles.cardTitle}>{stage.name}</Text>
                <Text style={styles.cardDesc}>{stage.desc}</Text>
              </TouchableOpacity>
            );
          })}
        </View>
      </ScrollView>

      <TouchableOpacity
        style={[styles.button, !selected && styles.disabled]}
        disabled={!selected}
        onPress={goNext}
      >
        <Text style={styles.buttonText}>Continue ➜</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f6f8f6', padding: 18 },
  title: { fontSize: 26, fontWeight: 'bold', marginBottom: 20 },
  grid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' },
  card: { width: '48%', backgroundColor: '#fff', borderRadius: 14, padding: 10, marginBottom: 12 },
  cardActive: { borderColor: '#13ec13', borderWidth: 2 },
  image: { width: '100%', height: 120, borderRadius: 10, marginBottom: 8 },
  cardTitle: { fontWeight: 'bold', fontSize: 16 },
  cardDesc: { color: '#777', fontSize: 13 },
  button: { backgroundColor: '#13ec13', padding: 16, borderRadius: 14, alignItems: 'center' },
  disabled: { backgroundColor: '#9fd79f' },
  buttonText: { fontWeight: 'bold', fontSize: 18 }
});
