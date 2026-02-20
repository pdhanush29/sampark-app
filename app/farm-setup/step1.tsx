import { MaterialIcons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useFocusEffect, useRouter } from 'expo-router';
import React, { useCallback, useState } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function Step1() {
  const router = useRouter();
  const [selected, setSelected] = useState<'agriculture' | 'horticulture' | null>(null);

  useFocusEffect(
    useCallback(() => {
      const load = async () => {
        const saved = await AsyncStorage.getItem('farmType');
        if (saved === 'agriculture' || saved === 'horticulture') {
          setSelected(saved);
        }
      };
      load();
    }, [])
  );

  const handleSelect = async (type: 'agriculture' | 'horticulture') => {
    setSelected(type);
    await AsyncStorage.setItem('farmType', type);
  };

  const handleNext = () => {
    if (!selected) return;
    router.push('/farm-setup/step2');
  };

  return (
    <View style={styles.container}>
      <Text style={styles.step}>Step 1 of 7</Text>

      <Text style={styles.progressLabel}>SETUP PROGRESS</Text>
      <View style={styles.progressBar}>
        <View style={styles.progressFill} />
      </View>

      <Text style={styles.title}>Choose Crop Type</Text>
      <Text style={styles.subtitle}>
        Select the category that best describes your farming operation.
      </Text>

      <TouchableOpacity
        style={[styles.card, selected === 'agriculture' && styles.activeCard]}
        onPress={() => handleSelect('agriculture')}
      >
        <MaterialIcons
          name="agriculture"
          size={50}
          color={selected === 'agriculture' ? '#13ec13' : '#999'}
        />
        <Text style={styles.cardTitle}>Agriculture</Text>
        <Text style={styles.cardDesc}>Grains, corn, or livestock feed operations.</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[styles.card, selected === 'horticulture' && styles.activeCard]}
        onPress={() => handleSelect('horticulture')}
      >
        <MaterialIcons
          name="local-florist"
          size={50}
          color={selected === 'horticulture' ? '#13ec13' : '#999'}
        />
        <Text style={styles.cardTitle}>Horticulture</Text>
        <Text style={styles.cardDesc}>Fruits, vegetables, or greenhouse crops.</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[styles.button, !selected && styles.disabledBtn]}
        disabled={!selected}
        onPress={handleNext}
      >
        <Text style={styles.buttonText}>Continue ➜</Text>
      </TouchableOpacity>
    </View>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#f6f8f6'
  },

  step: {
    textAlign: 'center',
    fontWeight: 'bold',
    marginTop: 10
  },

  progressLabel: {
    marginTop: 20,
    fontSize: 12,
    fontWeight: '600'
  },

  progressBar: {
    height: 6,
    backgroundColor: '#cfe7cf',
    borderRadius: 10,
    marginVertical: 5
  },

  progressFill: {
    width: '14%',
    height: 6,
    backgroundColor: '#13ec13',
    borderRadius: 10
  },

  title: {
    fontSize: 28,
    fontWeight: 'bold',
    textAlign: 'center',
    marginVertical: 10
  },

  subtitle: {
    textAlign: 'center',
    color: '#666',
    marginBottom: 20
  },

  card: {
    backgroundColor: '#fff',
    padding: 20,
    borderRadius: 16,
    alignItems: 'center',
    marginVertical: 10,
    borderWidth: 2,
    borderColor: 'transparent'
  },

  activeCard: {
    borderColor: '#13ec13'
  },

  cardTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginTop: 10
  },

  cardDesc: {
    textAlign: 'center',
    color: '#666',
    marginTop: 5
  },

  button: {
    backgroundColor: '#13ec13',
    padding: 15,
    borderRadius: 14,
    alignItems: 'center',
    marginTop: 20
  },

  disabledBtn: {
    backgroundColor: '#9fd79f'
  },

  buttonText: {
    fontWeight: 'bold',
    fontSize: 18
  }
});
