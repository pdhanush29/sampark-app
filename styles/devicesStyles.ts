import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f6f8f6', padding: 16 },

  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  title: { fontSize: 22, fontWeight: 'bold' },

  addBtn: {
    backgroundColor: '#eaffea',
    padding: 8,
    borderRadius: 20,
  },

  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    marginTop: 15,
    padding: 12,
    borderRadius: 12,
  },

  searchInput: { marginLeft: 10, flex: 1 },

  activeCard: {
    backgroundColor: '#fff',
    marginTop: 20,
    padding: 16,
    borderRadius: 16,
    borderWidth: 2,
    borderColor: '#13ec13',
  },

  activeStatus: { color: '#13ec13', fontWeight: 'bold' },
  deviceTitle: { fontSize: 20, fontWeight: 'bold', marginTop: 4 },
  deviceDesc: { color: '#666', marginVertical: 6 },

  deviceImage: { height: 120, borderRadius: 12, marginVertical: 10 },

  row: { flexDirection: 'row', alignItems: 'center', gap: 10 },

  stopBtn: {
    backgroundColor: '#13ec13',
    padding: 10,
    borderRadius: 10,
    flexDirection: 'row',
    alignItems: 'center',
  },

  stopText: { color: '#fff', marginLeft: 6, fontWeight: 'bold' },

  iconBtn: {
    backgroundColor: '#eee',
    padding: 10,
    borderRadius: 10,
  },

  metricsRow: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 12 },

  metricLabel: { color: '#888', fontSize: 12 },
  metricValue: { fontSize: 16, fontWeight: 'bold' },

  card: {
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 14,
    marginTop: 14,
  },

  onlineDot: { color: '#13ec13', fontWeight: 'bold', fontSize: 12 },
  cardTitle: { fontSize: 18, fontWeight: 'bold', marginTop: 4 },
  cardDesc: { color: '#666', marginVertical: 6 },

  link: { color: '#13ec13', fontWeight: 'bold' },
});
