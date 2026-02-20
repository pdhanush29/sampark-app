import { Ionicons } from '@expo/vector-icons';
import { useState } from 'react';
import {
  Alert,
  Linking,
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { useRouter } from 'expo-router';
import { COLORS } from '../../styles/colors';

export default function SettingsScreen() {
  const router = useRouter();

  const [emailNotif, setEmailNotif] = useState(true);
  const [smsNotif, setSmsNotif] = useState(true);
  const [pushNotif, setPushNotif] = useState(true);
  const [showNotifSettings, setShowNotifSettings] = useState(true);

  const handleToggle = (type: string, value: boolean) => {
    Alert.alert(`${type} Notifications`, value ? 'Enabled' : 'Disabled');
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <Text style={styles.heading}>Settings</Text>

      {/* Notification Card */}
      <View style={styles.card}>
        <TouchableOpacity
          style={styles.cardHeader}
          onPress={() => setShowNotifSettings(prev => !prev)}
        >
          <Text style={styles.cardTitle}>Notification Settings</Text>
          <Ionicons
            name={showNotifSettings ? 'chevron-up' : 'chevron-down'}
            size={22}
          />
        </TouchableOpacity>

        {showNotifSettings && (
          <>
            <View style={styles.row}>
              <Text style={styles.label}>Email</Text>
              <Switch
                value={emailNotif}
                onValueChange={v => {
                  setEmailNotif(v);
                  handleToggle('Email', v);
                }}
                trackColor={{ true: COLORS.primary }}
              />
            </View>

            <View style={styles.row}>
              <Text style={styles.label}>SMS</Text>
              <Switch
                value={smsNotif}
                onValueChange={v => {
                  setSmsNotif(v);
                  handleToggle('SMS', v);
                }}
                trackColor={{ true: COLORS.primary }}
              />
            </View>

            <View style={styles.row}>
              <Text style={styles.label}>Push Notifications</Text>
              <Switch
                value={pushNotif}
                onValueChange={v => {
                  setPushNotif(v);
                  handleToggle('Push', v);
                }}
                trackColor={{ true: COLORS.primary }}
              />
            </View>
          </>
        )}
      </View>

      {/* Navigation Items */}
      <SettingsItem
        title="Reports"
        onPress={() => router.push('/reports')}
      />

      <SettingsItem
        title="Privacy policy"
        onPress={() =>
          Linking.openURL('https://yourwebsite.com/privacy-policy')
        }
      />

      <SettingsItem
        title="Terms of use"
        onPress={() =>
          Linking.openURL('https://yourwebsite.com/terms')
        }
      />
    </ScrollView>
  );
}

/* Reusable */
const SettingsItem = ({ title, onPress }: { title: string; onPress: () => void }) => (
  <TouchableOpacity style={styles.item} onPress={onPress}>
    <Text style={styles.itemText}>{title}</Text>
    <Ionicons name="chevron-forward" size={18} />
  </TouchableOpacity>
);

/* Styles */
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f5f6f7', paddingTop: 50, paddingHorizontal: 16 },
  heading: { fontSize: 22, fontWeight: 'bold', marginBottom: 15 },

  card: {
    backgroundColor: '#fff',
    borderRadius: 14,
    padding: 16,
    marginBottom: 15,
    elevation: 2,
  },
  cardHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  cardTitle: { fontSize: 17, fontWeight: 'bold' },

  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 18,
  },
  label: { fontSize: 16 },

  item: {
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 14,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  itemText: { fontSize: 16, fontWeight: '500' },
});
