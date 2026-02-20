import { Ionicons } from '@expo/vector-icons';
import { useEffect, useState } from 'react';
import {
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withRepeat,
  withTiming,
} from 'react-native-reanimated';
import DateTimePickerModal from 'react-native-modal-datetime-picker';
import { COLORS } from '../../styles/colors';

type Day =
  | 'Monday'
  | 'Tuesday'
  | 'Wednesday'
  | 'Thursday'
  | 'Friday'
  | 'Saturday'
  | 'Sunday';

export default function PumpControlScreen() {
  const [isRunning, setIsRunning] = useState(false);
  const [autorun, setAutorun] = useState(true);
  const [activeTab, setActiveTab] = useState<'Logs' | 'Settings'>('Logs');

  /* TIMER */
  const [seconds, setSeconds] = useState(0);
  useEffect(() => {
    if (!isRunning) return;
    const timer = setInterval(() => setSeconds(s => s + 1), 1000);
    return () => clearInterval(timer);
  }, [isRunning]);
  const time = new Date(seconds * 1000).toISOString().substr(11, 8);

  /* ANIMATION */
  const pulse = useSharedValue(1);
  useEffect(() => {
    pulse.value = withRepeat(withTiming(1.06, { duration: 900 }), -1, true);
  }, []);
  const pulseStyle = useAnimatedStyle(() => ({
    transform: [{ scale: pulse.value }],
  }));

  /* SCHEDULE */
  const [schedule, setSchedule] = useState<Record<Day, string[]>>({
    Monday: [],
    Tuesday: [],
    Wednesday: [],
    Thursday: [],
    Friday: [],
    Saturday: [],
    Sunday: [],
  });

  /* TIME PICKER STATES */
  const [pickerVisible, setPickerVisible] = useState(false);
  const [currentDay, setCurrentDay] = useState<Day | null>(null);
  const [startTime, setStartTime] = useState<Date | null>(null);
  const [mode, setMode] = useState<'start' | 'end'>('start');

  const formatTime = (date: Date) =>
    date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

  const handleTimeConfirm = (date: Date) => {
    if (mode === 'start') {
      setStartTime(date);
      setMode('end');
      setPickerVisible(true);
    } else {
      if (currentDay && startTime) {
        const slot = `${formatTime(startTime)} - ${formatTime(date)}`;
        setSchedule(prev => ({
          ...prev,
          [currentDay]: [...prev[currentDay], slot],
        }));
      }
      setPickerVisible(false);
      setMode('start');
    }
  };

  const removeSlot = (day: Day, index: number) => {
    setSchedule(prev => {
      const updated = [...prev[day]];
      updated.splice(index, 1);
      return { ...prev, [day]: updated };
    });
  };

  /* LOGS from schedule */
  const logs = Object.entries(schedule).flatMap(([day, slots]) =>
    slots.map(slot => ({ day, slot }))
  );

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.heading}>Pump</Text>

      {/* Pump Circle */}
      <TouchableOpacity onPress={() => setIsRunning(p => !p)}>
        <Animated.View style={[styles.circle, pulseStyle]}>
          <Ionicons name="water-outline" size={70} color="#fff" />
        </Animated.View>
      </TouchableOpacity>

      <Text style={styles.tapText}>
        Tap to turn{' '}
        <Text style={{ color: isRunning ? 'red' : COLORS.primary }}>
          {isRunning ? 'OFF' : 'ON'}
        </Text>{' '}
        the pump
      </Text>

      {isRunning && (
        <>
          <Text style={styles.running}>Pump is running</Text>
          <Text style={styles.timer}>{time}</Text>
        </>
      )}

      {/* Tabs */}
      <View style={styles.tabs}>
        {['Logs', 'Settings'].map(tab => (
          <Text
            key={tab}
            style={activeTab === tab ? styles.tabActive : styles.tab}
            onPress={() => setActiveTab(tab as any)}
          >
            {tab}
          </Text>
        ))}
      </View>

      {/* LOGS */}
      {activeTab === 'Logs' &&
        logs.map((l, i) => (
          <View key={i} style={styles.logItem}>
            <Text>{l.day}</Text>
            <Text style={{ fontWeight: 'bold' }}>{l.slot}</Text>
          </View>
        ))}

      {/* SETTINGS */}
      {activeTab === 'Settings' && (
        <>
          <View style={styles.settingRow}>
            <Text style={{ fontWeight: 'bold' }}>Autorun pump</Text>
            <Switch value={autorun} onValueChange={setAutorun} />
          </View>

          {Object.keys(schedule).map(day => (
            <View key={day} style={styles.dayBlock}>
              <View style={styles.dayHeader}>
                <Text style={{ fontWeight: 'bold' }}>{day}</Text>
                <TouchableOpacity
                  onPress={() => {
                    setCurrentDay(day as Day);
                    setPickerVisible(true);
                  }}
                >
                  <Ionicons name="add-circle-outline" size={24} color={COLORS.primary} />
                </TouchableOpacity>
              </View>

              {schedule[day as Day].map((slot, i) => (
                <View key={i} style={styles.slot}>
                  <Text>{slot}</Text>
                  <TouchableOpacity onPress={() => removeSlot(day as Day, i)}>
                    <Ionicons name="close" size={18} color="#999" />
                  </TouchableOpacity>
                </View>
              ))}
            </View>
          ))}
        </>
      )}

      <DateTimePickerModal
        isVisible={pickerVisible}
        mode="time"
        onConfirm={handleTimeConfirm}
        onCancel={() => setPickerVisible(false)}
      />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, paddingTop: 50 },
  heading: { fontSize: 20, fontWeight: 'bold' },

  circle: {
    alignSelf: 'center',
    marginTop: 20,
    width: 160,
    height: 160,
    borderRadius: 80,
    backgroundColor: '#0d3b2e',
    justifyContent: 'center',
    alignItems: 'center',
  },
  tapText: { textAlign: 'center', marginTop: 10 },
  running: { textAlign: 'center', marginTop: 10, fontWeight: 'bold' },
  timer: { textAlign: 'center', fontSize: 20 },

  tabs: { flexDirection: 'row', marginTop: 20 },
  tab: { marginRight: 20, color: '#888' },
  tabActive: { marginRight: 20, fontWeight: 'bold', borderBottomWidth: 2 },

  logItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: 12,
    backgroundColor: '#f5f5f5',
    borderRadius: 10,
    marginTop: 8,
  },

  settingRow: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 10 },
  dayBlock: { marginTop: 15 },
  dayHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },

  slot: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    backgroundColor: '#e7f3e7',
    padding: 8,
    borderRadius: 8,
    marginTop: 6,
  },
});
