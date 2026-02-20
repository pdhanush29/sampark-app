import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Modal,
  FlatList,
} from 'react-native';
import { Ionicons, MaterialIcons } from '@expo/vector-icons';

const COLORS = {
  primary: '#2e7d32',
  background: '#f4f6f8',
  card: '#ffffff',
  textPrimary: '#1e1e1e',
  textSecondary: '#6b6b6b',
};

export default function HomeScreen() {
  const [selectedDevice, setSelectedDevice] = useState('SM001');
  const [deviceModalVisible, setDeviceModalVisible] = useState(false);

  const devices = ['SM001', 'SM002', 'SM003'];

  return (
    <View style={{ flex: 1 }}>
      <ScrollView
        style={styles.container}
        showsVerticalScrollIndicator={false}
      >
        {/* HEADER */}
        <View style={styles.header}>
          <TouchableOpacity
            onPress={() => setDeviceModalVisible(true)}
          >
            <Text style={styles.deviceTitle}>
              Device 001 / {selectedDevice}
            </Text>
            <Text style={styles.deviceSubtitle}>Description</Text>
          </TouchableOpacity>

          <View style={styles.tempBox}>
            <Ionicons name="sunny" size={18} color="#ffa000" />
            <Text style={styles.tempText}>31°C</Text>
          </View>
        </View>

        {/* SENSOR LIST */}
        <SensorRow
          title="Soil Moisture"
          value="50%"
          icon="water"
        />
        <SensorRow
          title="Humidity"
          value="50%"
          icon="water-outline"
        />
        <SensorRow
          title="CO2 Level"
          value="50%"
          icon="cloud-outline"
        />
        <SensorRow
          title="NPK Level"
          value="50%"
          icon="leaf-outline"
        />
        <SensorRow
          title="Temperature"
          value="31°C"
          icon="thermometer-outline"
        />
        <SensorRow
          title="Light"
          value="50%"
          icon="sunny-outline"
        />
      </ScrollView>

      {/* DEVICE MODAL */}
      <Modal
        visible={deviceModalVisible}
        transparent
        animationType="slide"
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContainer}>
            <Text style={styles.modalTitle}>Select Device</Text>

            <FlatList
              data={devices}
              keyExtractor={(item) => item}
              renderItem={({ item }) => (
                <TouchableOpacity
                  style={styles.deviceItem}
                  onPress={() => {
                    setSelectedDevice(item);
                    setDeviceModalVisible(false);
                  }}
                >
                  <Text style={styles.deviceItemText}>
                    {item}
                  </Text>
                </TouchableOpacity>
              )}
            />

            <TouchableOpacity style={styles.addDeviceBtn}>
              <Ionicons name="add-circle" size={20} color="#fff" />
              <Text style={styles.addDeviceText}>
                Add Device
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.closeBtn}
              onPress={() => setDeviceModalVisible(false)}
            >
              <Text style={{ color: COLORS.primary }}>
                Close
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </View>
  );
}

/* SENSOR ROW COMPONENT */

const SensorRow = ({
  title,
  value,
  icon,
}: {
  title: string;
  value: string;
  icon: any;
}) => {
  return (
    <View style={styles.sensorCard}>
      <View style={styles.leftSection}>
        <View style={styles.iconCircle}>
          <Ionicons name={icon} size={20} color="#fff" />
        </View>

        <View>
          <Text style={styles.sensorTitle}>{title}</Text>
          <Text style={styles.sensorSub}>
            Min: 10% | Pref: 60% | Max: 90%
          </Text>
        </View>
      </View>

      <Text style={styles.sensorValue}>{value}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
    padding: 16,
    paddingTop: 50,
  },

  /* HEADER */
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },

  deviceTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: COLORS.textPrimary,
  },

  deviceSubtitle: {
    color: COLORS.textSecondary,
    fontSize: 12,
    marginTop: 4,
  },

  tempBox: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },

  tempText: {
    fontSize: 16,
    fontWeight: 'bold',
  },

  /* SENSOR CARD */
  sensorCard: {
    backgroundColor: COLORS.card,
    padding: 14,
    borderRadius: 14,
    marginBottom: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  leftSection: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },

  iconCircle: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: COLORS.primary,
    justifyContent: 'center',
    alignItems: 'center',
  },

  sensorTitle: {
    fontWeight: 'bold',
    fontSize: 14,
  },

  sensorSub: {
    fontSize: 11,
    color: COLORS.textSecondary,
    marginTop: 2,
  },

  sensorValue: {
    fontWeight: 'bold',
    fontSize: 16,
  },

  /* MODAL */
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.4)',
    justifyContent: 'flex-end',
  },

  modalContainer: {
    backgroundColor: '#fff',
    padding: 20,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    maxHeight: '60%',
  },

  modalTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 15,
  },

  deviceItem: {
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },

  deviceItemText: {
    fontSize: 16,
  },

  addDeviceBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: COLORS.primary,
    padding: 12,
    borderRadius: 12,
    marginTop: 15,
    gap: 8,
  },

  addDeviceText: {
    color: '#fff',
    fontWeight: 'bold',
  },

  closeBtn: {
    alignItems: 'center',
    marginTop: 10,
  },
});
