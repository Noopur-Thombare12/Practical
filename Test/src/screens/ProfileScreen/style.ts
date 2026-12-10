import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'space-between' },
  heading: { fontSize: 30, fontWeight: 'bold', padding: 10 },
  profile: {
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#e6ddd7',
    borderRadius: 20,
    padding: 25,
    marginVertical: 30,
  },
  image: { width: 70, height: 70, borderRadius: 35 },
  reset: { color: '#c47a4a', fontSize: 14, fontWeight: '700', marginTop: 8 },
  text: { color: '#7c7676', fontSize: 18, fontWeight: '700' },
  textInput: { fontSize: 18, fontWeight: '700' },
  row: { flexDirection: 'row', justifyContent: 'space-between', padding: 20 },
  line: {
    height: 4,
    width: '97%',
    backgroundColor: '#e5d1c2',
    borderRadius: 20,
    marginHorizontal: 10,
  },
});

export default styles