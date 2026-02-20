import AsyncStorage from '@react-native-async-storage/async-storage';
import { useFocusEffect, useRouter } from 'expo-router';
import { useCallback, useState } from 'react';
import {
  FlatList,
  Modal,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';

/* 🌾 CROP DATA */
const agricultureCrops = [
  { id: 'rice', name: 'Rice', type: 'Grain' },
  { id: 'wheat', name: 'Wheat', type: 'Grain' },
  { id: 'corn', name: 'Corn', type: 'Grain' },
  { id: 'soybean', name: 'Soybean', type: 'Legume' },
];

const horticultureCrops = [
  { id: 'tomato', name: 'Tomato', type: 'Vegetable' },
  { id: 'potato', name: 'Potato', type: 'Tuber' },
  { id: 'onion', name: 'Onion', type: 'Vegetable' },
  { id: 'chilli', name: 'Chilli', type: 'Spice' },
];

export default function Step2() {
  const router = useRouter();

  const [farmType, setFarmType] = useState<'agriculture' | 'horticulture'>('agriculture');
  const [crops, setCrops] = useState<any[]>([]);
  const [selected, setSelected] = useState<string | null>(null);
  const [search, setSearch] = useState('');
  const [customModal, setCustomModal] = useState(false);
  const [customCrop, setCustomCrop] = useState('');

  /* 🔄 LOAD WHEN SCREEN OPENS */
  useFocusEffect(
    useCallback(() => {
      const load = async () => {
        const savedType = await AsyncStorage.getItem('farmType');
        const savedCrop = await AsyncStorage.getItem('selectedCrop');

        const type = savedType === 'horticulture' ? 'horticulture' : 'agriculture';
        setFarmType(type);

        const cropList = type === 'horticulture' ? horticultureCrops : agricultureCrops;
        setCrops(cropList);

        // Validate saved crop
        const exists = cropList.some(c => c.id === savedCrop);
        if (exists) setSelected(savedCrop);
        else {
          setSelected(null);
          await AsyncStorage.removeItem('selectedCrop');
        }
      };
      load();
    }, [])
  );

  const filtered = crops.filter(c =>
    c.name.toLowerCase().includes(search.toLowerCase())
  );

  /* ➕ ADD CUSTOM */
  const addCustomCrop = () => {
    if (!customCrop.trim()) return;

    const newCrop = {
      id: Date.now().toString(),
      name: customCrop,
      type: 'Custom',
    };

    setCrops(prev => [...prev, newCrop]);
    setCustomCrop('');
    setCustomModal(false);
  };

  /* ▶ CONTINUE */
  const goNext = async () => {
    if (!selected) {
      alert('Select a crop 🌱');
      return;
    }
  
    await AsyncStorage.setItem('selectedCrop', selected);
    router.replace('/farm-setup/step3');
  };
  

  return (
    <View style={styles.container}>

      {/* HEADER */}
      <View style={styles.topRow}>
        <TouchableOpacity onPress={() => router.back()}>
          <Text style={styles.back}>← Back</Text>
        </TouchableOpacity>
        <Text style={styles.farmLabel}>
          {farmType === 'horticulture' ? 'Horticulture Farm' : 'Agriculture Farm'}
        </Text>
      </View>

      <Text style={styles.step}>Step 2 of 7</Text>

      <View style={styles.progressBar}>
        <View style={[styles.progressFill, { width: '28%' }]} />
      </View>

      <Text style={styles.title}>Select Your Crop</Text>

      <TextInput
        placeholder="Search crops..."
        style={styles.search}
        value={search}
        onChangeText={setSearch}
      />

      <FlatList
        data={filtered}
        numColumns={2}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={[styles.card, selected === item.id && styles.selectedCard]}
            onPress={() => setSelected(item.id)}
          >
            <Text style={styles.cropName}>{item.name}</Text>
            <Text style={styles.cropType}>{item.type}</Text>
          </TouchableOpacity>
        )}
      />

      <TouchableOpacity style={styles.addBtn} onPress={() => setCustomModal(true)}>
        <Text style={{ color: '#666' }}>+ Add Custom Crop</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[styles.button, !selected && styles.disabled]}
        disabled={!selected}
        onPress={goNext}
      >
        <Text style={styles.buttonText}>Continue ➜</Text>
      </TouchableOpacity>

      {/* MODAL */}
      <Modal visible={customModal} transparent animationType="slide">
        <View style={styles.modalBg}>
          <View style={styles.modalBox}>
            <Text style={styles.modalTitle}>Add Custom Crop</Text>

            <TextInput
              placeholder="Enter crop name"
              style={styles.search}
              value={customCrop}
              onChangeText={setCustomCrop}
            />

            <TouchableOpacity style={styles.button} onPress={addCustomCrop}>
              <Text style={styles.buttonText}>Add Crop</Text>
            </TouchableOpacity>

            <TouchableOpacity onPress={() => setCustomModal(false)}>
              <Text style={styles.cancel}>Cancel</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f6f8f6', padding: 15 },
  topRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 10 },
  back: { fontSize: 16, fontWeight: '600' },
  farmLabel: { color: '#13ec13', fontWeight: 'bold' },
  step: { textAlign: 'center', color: '#666' },
  progressBar: { height: 6, backgroundColor: '#cfe7cf', borderRadius: 10, marginVertical: 10 },
  progressFill: { height: 6, backgroundColor: '#13ec13', borderRadius: 10 },
  title: { fontSize: 24, fontWeight: 'bold', marginVertical: 10 },
  search: { backgroundColor: '#fff', padding: 12, borderRadius: 10, marginVertical: 10, borderWidth: 1, borderColor: '#ddd' },
  card: { flex: 1, backgroundColor: '#fff', padding: 15, margin: 8, borderRadius: 14, alignItems: 'center', borderWidth: 2, borderColor: 'transparent' },
  selectedCard: { borderColor: '#13ec13' },
  cropName: { fontWeight: 'bold', fontSize: 16 },
  cropType: { color: '#888' },
  addBtn: { borderWidth: 2, borderStyle: 'dashed', borderColor: '#ccc', padding: 15, borderRadius: 12, alignItems: 'center', marginTop: 10 },
  button: { backgroundColor: '#13ec13', padding: 15, borderRadius: 14, alignItems: 'center', marginTop: 20 },
  disabled: { backgroundColor: '#9fd79f' },
  buttonText: { fontWeight: 'bold', fontSize: 18 },
  modalBg: { flex: 1, backgroundColor: '#00000066', justifyContent: 'center', padding: 20 },
  modalBox: { backgroundColor: '#fff', borderRadius: 12, padding: 20 },
  modalTitle: { fontSize: 18, fontWeight: 'bold', marginBottom: 10 },
  cancel: { textAlign: 'center', marginTop: 10, color: '#666' },
});
