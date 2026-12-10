import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
  screen: { flex: 1 },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 14,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  content: { paddingBottom: 40 },
  image: { height: 250, width: '100%', borderRadius: 15 },
  headerTitle: { flex: 1, marginLeft: 12, fontSize: 16, fontWeight: '600' },
  container: { flex: 1, padding: 10 },
  heading: { margin: 10, fontSize: 26, fontWeight: 'bold' },
  text: { marginLeft: 10, padding: 5 },
  rating: { marginBottom: 10, marginLeft: 10 },
  row: { flexDirection: 'row', justifyContent: 'space-around' },
  rowLine: {
    flexDirection: 'row',
    alignItems: 'center',
  },
});

export default styles