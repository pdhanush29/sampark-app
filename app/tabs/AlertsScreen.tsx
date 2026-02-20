import { Ionicons, MaterialIcons } from '@expo/vector-icons';
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  Modal,
  Alert,
} from 'react-native';
import { useState } from 'react';
import { useRouter } from 'expo-router';
import { COLORS } from '../../styles/colors';

type AlertItemProps = {
  id: number;
  icon: any;
  color: string;
  title: string;
  time: string;
  desc: string;
  read: boolean;
  onPress?: () => void;
  onMorePress?: () => void;
};

export default function AlertsScreen() {
  const router = useRouter();

  const [alerts, setAlerts] = useState<AlertItemProps[]>([
    {
      id: 1,
      icon: 'warning',
      color: '#ff4d4d',
      title: 'Low soil moisture - Zone 4',
      time: '2 mins ago',
      desc: 'Moisture level dropped below 15%. Pump start recommended.',
      read: false,
    },
    {
      id: 2,
      icon: 'opacity',
      color: COLORS.primary,
      title: 'Pump ran for 25 mins',
      time: '1 hour ago',
      desc: 'Irrigation cycle completed successfully.',
      read: true,
    },
    {
      id: 3,
      icon: 'battery-alert',
      color: '#ffcc00',
      title: 'Low battery: Sensor A12',
      time: 'Yesterday, 4:30 PM',
      desc: 'Battery at 12%. Replacement advised.',
      read: false,
    },
  ]);

  const [activeTab, setActiveTab] = useState<'unread' | 'read'>('unread');
  const [selectedAlert, setSelectedAlert] = useState<AlertItemProps | null>(null);

  const markAsRead = (id: number) => {
    setAlerts(prev => prev.map(a => (a.id === id ? { ...a, read: true } : a)));
  };

  const filteredAlerts = alerts.filter(a =>
    activeTab === 'unread' ? !a.read : a.read
  );

  return (
    <View style={styles.container}>
      {/* HEADER */}
      <View style={styles.header}>
        <Ionicons name="arrow-back" size={24} onPress={() => router.back()} />
        <Text style={styles.title}>Alerts</Text>
        <TouchableOpacity onPress={() => setAlerts([])}>
          <Text style={styles.clearBtn}>Clear All</Text>
        </TouchableOpacity>
      </View>

      {/* TABS */}
      <View style={styles.tabs}>
        <Text
          style={activeTab === 'unread' ? styles.tabActive : styles.tab}
          onPress={() => setActiveTab('unread')}
        >
          Unread ●
        </Text>
        <Text
          style={activeTab === 'read' ? styles.tabActive : styles.tab}
          onPress={() => setActiveTab('read')}
        >
          Read
        </Text>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        {filteredAlerts.map(item => (
          <AlertItem
            key={item.id}
            {...item}
            onPress={() => setSelectedAlert(item)}
            onMorePress={() =>
              !item.read &&
              Alert.alert('Options', '', [
                { text: 'Mark as Read', onPress: () => markAsRead(item.id) },
                { text: 'Cancel', style: 'cancel' },
              ])
            }
          />
        ))}
      </ScrollView>

      {/* MODAL */}
      <Modal visible={!!selectedAlert} animationType="slide" transparent>
        <View style={styles.modalBg}>
          <View style={styles.modalBox}>
            <Text style={styles.modalTitle}>{selectedAlert?.title}</Text>
            <Text style={styles.modalTime}>{selectedAlert?.time}</Text>
            <Text style={styles.modalDesc}>{selectedAlert?.desc}</Text>
            <TouchableOpacity
              style={styles.actionBtn}
              onPress={() => setSelectedAlert(null)}
            >
              <Text style={styles.actionText}>Close</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const AlertItem = ({
  icon,
  color,
  title,
  time,
  desc,
  read,
  onPress,
  onMorePress,
}: AlertItemProps) => (
  <TouchableOpacity style={styles.alertItem} onPress={onPress}>
    <View style={[styles.iconBox, { backgroundColor: `${color}20` }]}>
      <MaterialIcons name={icon} size={22} color={color} />
    </View>

    <View style={{ flex: 1 }}>
      <Text style={[styles.alertTitle, read && { color: '#999' }]}>{title}</Text>
      <Text style={styles.alertTime}>{time}</Text>
      <Text style={styles.alertDesc}>{desc}</Text>
    </View>

    {!read && (
      <TouchableOpacity onPress={onMorePress}>
        <Ionicons name="ellipsis-vertical" size={18} />
      </TouchableOpacity>
    )}
  </TouchableOpacity>
);

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background, paddingTop: 50 },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 16 },
  title: { fontSize: 18, fontWeight: 'bold' },
  clearBtn: { color: COLORS.primary, fontWeight: 'bold' },
  tabs: { flexDirection: 'row', padding: 16 },
  tab: { color: COLORS.textSecondary, fontWeight: 'bold', marginRight: 20 },
  tabActive: { color: COLORS.textPrimary, fontWeight: 'bold', borderBottomWidth: 2, borderColor: COLORS.primary, marginRight: 20 },
  alertItem: { flexDirection: 'row', padding: 16, borderBottomWidth: 1, borderColor: COLORS.border },
  iconBox: { width: 46, height: 46, borderRadius: 12, justifyContent: 'center', alignItems: 'center', marginRight: 12 },
  alertTitle: { fontWeight: 'bold', fontSize: 15 },
  alertTime: { color: COLORS.textSecondary, fontSize: 12, marginVertical: 2 },
  alertDesc: { color: COLORS.primary, fontSize: 13 },

  modalBg: { flex: 1, backgroundColor: 'rgba(0,0,0,0.4)', justifyContent: 'center', alignItems: 'center' },
  modalBox: { backgroundColor: '#fff', width: '85%', borderRadius: 20, padding: 20 },
  modalTitle: { fontWeight: 'bold', fontSize: 18 },
  modalTime: { color: COLORS.textSecondary, marginVertical: 8 },
  modalDesc: { fontSize: 14, marginBottom: 20 },
  actionBtn: { backgroundColor: COLORS.primary, padding: 10, borderRadius: 20, alignItems: 'center' },
  actionText: { fontWeight: 'bold' },
});
