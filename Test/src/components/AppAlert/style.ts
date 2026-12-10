import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: '#222222',
    justifyContent: 'center',
    alignItems: 'center',
  },
  box: {
    width: '80%',
    backgroundColor: '#fff',
    borderRadius: 15,
    padding: 20,
  },
  title: { fontSize: 20, fontWeight: 'bold', marginBottom: 10 },
  message: { fontSize: 16, color: '#7c7676', marginBottom: 20 },
  row: { flexDirection: 'row', justifyContent: 'flex-end', gap: 20 },
  cancel: { fontSize: 16, color: '#7c7676', fontWeight: '700' },
  confirm: { fontSize: 16, color: '#c47a4a', fontWeight: '700' },
});
export default styles