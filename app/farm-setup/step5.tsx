import AsyncStorage from '@react-native-async-storage/async-storage';
import { useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function Step5() {
  const router = useRouter();
  const today = new Date();

  const [stage, setStage] = useState<'year' | 'month' | 'day'>('year');
  const [year, setYear] = useState<number | null>(null);
  const [month, setMonth] = useState<number | null>(null);
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);

  const years = Array.from({ length: 15 }, (_, i) => today.getFullYear() - i);

  const months = Array.from({ length: 12 }, (_, i) =>
    new Date(0, i).toLocaleString('default', { month: 'short' })
  );

  const daysInMonth =
    year !== null && month !== null
      ? new Date(year, month + 1, 0).getDate()
      : 0;

  const formatDate = (d: Date) =>
    d.toLocaleDateString('en-US', {
      weekday: 'long',
      month: 'long',
      day: 'numeric',
      year: 'numeric',
    });

  // 🔄 Restore saved date if user comes back
  useEffect(() => {
    const loadSaved = async () => {
      const saved = await AsyncStorage.getItem('plantingDate');
      if (saved) setSelectedDate(new Date(saved));
    };
    loadSaved();
  }, []);

  /* ▶ SAVE + NEXT */
  const goNext = async () => {
    if (!selectedDate) return;

    await AsyncStorage.setItem('plantingDate', selectedDate.toISOString());
    router.push('/farm-setup/step6');
  };

  return (
    <View style={styles.container}>

      <TouchableOpacity onPress={() => router.back()}>
        <Text style={styles.back}>← Back</Text>
      </TouchableOpacity>

      <Text style={styles.header}>Farm Setup</Text>
      <Text style={styles.step}>Step 5 of 7 • 71% Complete</Text>

      <View style={styles.progressBar}>
        <View style={[styles.progressFill, { width: '71%' }]} />
      </View>

      <Text style={styles.title}>When was this crop planted?</Text>

      {/* YEAR */}
      {stage === 'year' && (
        <>
          <Text style={styles.sectionTitle}>Select Year</Text>
          <View style={styles.grid}>
            {years.map(y => (
              <TouchableOpacity
                key={y}
                style={styles.cell}
                onPress={() => { setYear(y); setStage('month'); }}
              >
                <Text>{y}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </>
      )}

      {/* MONTH */}
      {stage === 'month' && (
        <>
          <Text style={styles.sectionTitle}>Select Month ({year})</Text>
          <View style={styles.grid}>
            {months.map((m, i) => (
              <TouchableOpacity
                key={i}
                style={styles.cell}
                onPress={() => { setMonth(i); setStage('day'); }}
              >
                <Text>{m}</Text>
              </TouchableOpacity>
            ))}
          </View>
          <TouchableOpacity onPress={() => setStage('year')}>
            <Text style={styles.change}>← Change Year</Text>
          </TouchableOpacity>
        </>
      )}

      {/* DAY */}
      {stage === 'day' && (
        <>
          <Text style={styles.sectionTitle}>
            {months[month!]} {year}
          </Text>
          <View style={styles.dayGrid}>
            {Array.from({ length: daysInMonth }, (_, i) => {
              const d = i + 1;
              const dateObj = new Date(year!, month!, d);
              const isSelected =
                selectedDate &&
                dateObj.toDateString() === selectedDate.toDateString();

              return (
                <TouchableOpacity
                  key={d}
                  style={[styles.dayCell, isSelected && styles.activeDay]}
                  onPress={() => setSelectedDate(dateObj)}
                >
                  <Text style={styles.dayText}>{d}</Text>
                </TouchableOpacity>
              );
            })}
          </View>
          <TouchableOpacity onPress={() => setStage('month')}>
            <Text style={styles.change}>← Change Month</Text>
          </TouchableOpacity>
        </>
      )}

      {selectedDate && (
        <View style={styles.confirmBox}>
          <Text style={styles.confirmDate}>{formatDate(selectedDate)}</Text>
        </View>
      )}

      <TouchableOpacity
        style={[styles.button, !selectedDate && styles.disabled]}
        disabled={!selectedDate}
        onPress={goNext}
      >
        <Text style={styles.buttonText}>Continue ➜</Text>
      </TouchableOpacity>

    </View>
  );
}


const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f6f8f6', padding: 18 },
  back: { fontSize: 16, fontWeight: '600' },
  header: { textAlign: 'center', fontSize: 20, fontWeight: 'bold' },
  step: { textAlign: 'center', color: '#13ec13', fontWeight: '600' },
  progressBar: { height: 6, backgroundColor: '#ddd', borderRadius: 10, marginVertical: 10 },
  progressFill: { height: 6, backgroundColor: '#13ec13', borderRadius: 10 },

  title: { fontSize: 24, fontWeight: 'bold', marginVertical: 10 },
  sectionTitle: { fontSize: 18, fontWeight: 'bold', marginVertical: 10 },

  grid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' },
  cell: {
    width: '30%',
    padding: 14,
    backgroundColor: '#fff',
    marginVertical: 6,
    alignItems: 'center',
    borderRadius: 10
  },

  dayGrid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' },
  dayCell: {
    width: '13%',
    aspectRatio: 1,
    alignItems: 'center',
    justifyContent: 'center',
    marginVertical: 6
  },
  activeDay: { backgroundColor: '#13ec13', borderRadius: 12 },
  dayText: { fontWeight: '600' },

  confirmBox: { backgroundColor: '#d9fbd9', padding: 15, borderRadius: 14, marginTop: 15 },
  confirmDate: { fontSize: 18, fontWeight: 'bold' },

  change: { color: '#13ec13', marginTop: 10, fontWeight: '600' },

  button: { backgroundColor: '#13ec13', padding: 16, borderRadius: 14, alignItems: 'center', marginTop: 20 },
  disabled: { backgroundColor: '#9fd79f' },
  buttonText: { fontWeight: 'bold', fontSize: 18 },
});
