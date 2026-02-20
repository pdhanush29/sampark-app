import { Ionicons, MaterialIcons } from "@expo/vector-icons";
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useRouter } from "expo-router";
import { useEffect, useState } from "react";
import {
  Alert,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View
} from "react-native";

export default function SummaryScreen() {
  const router = useRouter();

  const [data, setData] = useState<any>({
    farm: '',
    crop: '',
    soil: '',
    survey: '',
    date: '',
    stage: '',
    practice: ''
  });

  const [editing, setEditing] = useState<string | null>(null);

  /* 🔄 LOAD ALL 7 STEPS */
  useEffect(() => {
    const load = async () => {
      setData({
        farm: await AsyncStorage.getItem('farmType') || '',
        crop: await AsyncStorage.getItem('selectedCrop') || '',
        soil: await AsyncStorage.getItem('soilType') || '',
        survey: await AsyncStorage.getItem('surveyId') || '',
        date: await AsyncStorage.getItem('plantingDate') || '',
        stage: await AsyncStorage.getItem('cropStage') || '',
        practice: await AsyncStorage.getItem('practiceType') || '',
      });
    };
    load();
  }, []);

  /* 💾 SAVE EDIT */
  const saveField = async (key: string, value: string) => {
    await AsyncStorage.setItem(key, value);
    setEditing(null);
    Alert.alert("Updated", "Saved successfully!");
  };

  const fieldKeyMap: any = {
    farm: 'farmType',
    crop: 'selectedCrop',
    soil: 'soilType',
    survey: 'surveyId',
    date: 'plantingDate',
    stage: 'cropStage',
    practice: 'practiceType'
  };

  const Item = ({ icon, title, fieldKey, value }: any) => (
    <View style={styles.card}>
      <View style={styles.cardLeft}>
        <View style={styles.iconBox}>
          <MaterialIcons name={icon} size={22} color="#13ec13" />
        </View>

        {editing === fieldKey ? (
          <TextInput
            style={styles.input}
            value={value}
            onChangeText={(text) => setData({ ...data, [fieldKey]: text })}
            onBlur={() => saveField(fieldKeyMap[fieldKey], data[fieldKey])}
            autoFocus
          />
        ) : (
          <View>
            <Text style={styles.cardTitle}>{value || "Not set"}</Text>
            <Text style={styles.cardSub}>{title}</Text>
          </View>
        )}
      </View>

      <TouchableOpacity onPress={() => setEditing(fieldKey)}>
        <Ionicons name="pencil" size={18} color="#13ec13" />
      </TouchableOpacity>
    </View>
  );

  return (
    <ScrollView style={styles.container} contentContainerStyle={{ paddingBottom: 120 }}>

      {/* 🔙 BACK BUTTON */}
      <TouchableOpacity onPress={() => router.back()} style={styles.backRow}>
        <Ionicons name="arrow-back" size={24} />
        <Text style={styles.backText}>Back</Text>
      </TouchableOpacity>

      <Text style={styles.header}>Summary</Text>
      <Text style={styles.title}>Review Farm Setup</Text>
      <Text style={styles.desc}>Tap the pencil icon to edit any detail instantly.</Text>

      <Item icon="agriculture" title="Farm Type" fieldKey="farm" value={data.farm} />
      <Item icon="local-florist" title="Crop Type" fieldKey="crop" value={data.crop} />
      <Item icon="terrain" title="Soil Type" fieldKey="soil" value={data.soil} />
      <Item icon="map" title="Survey ID" fieldKey="survey" value={data.survey} />
      <Item icon="calendar-today" title="Planting Date" fieldKey="date" value={data.date} />
      <Item icon="spa" title="Crop Stage" fieldKey="stage" value={data.stage} />
      <Item icon="eco" title="Farming Practice" fieldKey="practice" value={data.practice} />

      <View style={styles.mapBox}>
        <Text style={styles.mapLabel}>📍 Plot ID: {data.survey || "Unknown"}</Text>
      </View>

      <TouchableOpacity
        style={styles.finishBtn}
        onPress={() => router.replace("/tabs/HomeScreen")}
      >
        <Text style={styles.finishText}>Complete Setup ✓</Text>
      </TouchableOpacity>

    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f6f8f6", padding: 20 },
  backRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 10 },
  backText: { fontSize: 16, marginLeft: 6 },

  header: { fontSize: 20, fontWeight: "bold", textAlign: "center", marginVertical: 10 },
  title: { fontSize: 24, fontWeight: "bold" },
  desc: { color: "#555", marginVertical: 8 },

  card: {
    backgroundColor: "#fff",
    padding: 14,
    borderRadius: 12,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginVertical: 6,
  },
  cardLeft: { flexDirection: "row", alignItems: "center", gap: 12 },
  iconBox: { backgroundColor: "#e9ffe9", padding: 10, borderRadius: 10 },
  cardTitle: { fontWeight: "bold", fontSize: 16 },
  cardSub: { color: "#777", fontSize: 12 },

  input: { borderBottomWidth: 1, borderColor: "#13ec13", minWidth: 120 },

  mapBox: {
    height: 120,
    backgroundColor: "#dfe9df",
    borderRadius: 12,
    marginTop: 12,
    justifyContent: "center",
    alignItems: "center",
  },
  mapLabel: { fontWeight: "bold" },

  finishBtn: {
    backgroundColor: "#13ec13",
    padding: 16,
    borderRadius: 14,
    alignItems: "center",
    marginTop: 20,
  },
  finishText: { fontWeight: "bold", fontSize: 18 },
});
