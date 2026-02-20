import { Ionicons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
import {
  Alert,
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View
} from 'react-native';

export default function Step3() {
  const router = useRouter();

  // ❌ DO NOT PRESET soil
  const [selected, setSelected] = useState<string | null>(null);

  /* 🔐 Prevent skipping Step 2 */
  useEffect(() => {
    const checkCrop = async () => {
      const crop = await AsyncStorage.getItem('selectedCrop');

      // 🔥 WRONG BEFORE: you were sending to step4
      if (!crop) {
        Alert.alert("Missing Step 2", "Please select crop first");
        router.replace('/farm-setup/step2');
      }
    };

    checkCrop();
  }, []);

  const soils = [
    {
      id: 'clay',
      title: 'Clay',
      tag: 'HIGH RETENTION',
      desc: 'Slow drainage, high nutrient retention.',
      img: 'https://images.unsplash.com/photo-1600607687644-c7171b42498a',
    },
    {
      id: 'sandy',
      title: 'Sandy',
      tag: 'FAST DRAINAGE',
      desc: 'Fast drainage, low water retention.',
      img: 'https://images.unsplash.com/photo-1581091870622-6c0a8b9e3f10',
    },
    {
      id: 'loamy',
      title: 'Loamy',
      tag: 'OPTIMAL',
      desc: 'Balanced drainage, rich in nutrients.',
      img: 'https://images.unsplash.com/photo-1611095973517-90c2f4c0b6df',
    },
    {
      id: 'silt',
      title: 'Silt',
      tag: 'MED RETENTION',
      desc: 'Medium drainage, smooth texture.',
      img: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef',
    },
  ];

  /* ▶ SAVE + NEXT */
  const goNext = async () => {
    if (!selected) {
      Alert.alert("Select Soil", "Please select soil type 🌱");
      return;
    }

    // 🔥 SAVE soil TITLE not id
    await AsyncStorage.setItem('soilType', selected);
    router.push('/farm-setup/step4');
  };

  return (
    <View style={styles.container}>

      {/* HEADER */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={26} color="#000" />
        </TouchableOpacity>
        <Text style={styles.step}>STEP 3 OF 7</Text>
        <View style={{ width: 26 }} />
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.progressBar}>
          <View style={[styles.progressFill, { width: '43%' }]} />
        </View>

        <Text style={styles.title}>Select Soil Type</Text>
        <Text style={styles.subtitle}>
          This helps IoT sensors calibrate irrigation based on drainage.
        </Text>

        {soils.map((soil) => (
          <TouchableOpacity
            key={soil.id}
            style={[styles.card, selected === soil.title && styles.activeCard]}
            onPress={() => setSelected(soil.title)} // 🔥 FIXED
          >
            <Image source={{ uri: soil.img }} style={styles.image} />
            <Text style={styles.cardTitle}>{soil.title}</Text>
            <Text style={styles.cardDesc}>{soil.desc}</Text>
            <Text style={styles.tag}>{soil.tag}</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* CONTINUE BUTTON */}
      <TouchableOpacity
        style={[styles.button, !selected && styles.disabled]}
        disabled={!selected}
        onPress={goNext}
      >
        <Text style={styles.buttonText}>Continue to Step 4 ➜</Text>
      </TouchableOpacity>
    </View>
  );
}

/* 🎨 STYLES */
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f6f8f6', padding: 15 },

  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 10,
  },

  step: { fontWeight: 'bold', fontSize: 14 },

  progressBar: {
    height: 6,
    backgroundColor: '#cfe7cf',
    borderRadius: 10,
    marginVertical: 10,
  },
  progressFill: { height: 6, backgroundColor: '#13ec13', borderRadius: 10 },

  title: { fontSize: 28, fontWeight: 'bold', marginTop: 10 },
  subtitle: { color: '#666', marginBottom: 20 },

  card: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 12,
    marginBottom: 15,
    borderWidth: 2,
    borderColor: 'transparent',
  },
  activeCard: { borderColor: '#13ec13' },

  image: { height: 120, borderRadius: 10, marginBottom: 10 },
  cardTitle: { fontWeight: 'bold', fontSize: 18 },
  cardDesc: { color: '#666', marginBottom: 5 },

  tag: {
    alignSelf: 'flex-start',
    backgroundColor: '#e0f7e0',
    color: '#13ec13',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 10,
    fontSize: 12,
  },

  button: {
    backgroundColor: '#13ec13',
    padding: 15,
    borderRadius: 14,
    alignItems: 'center',
  },
  disabled: { backgroundColor: '#9fd79f' },

  buttonText: { fontWeight: 'bold', fontSize: 18 },
});
