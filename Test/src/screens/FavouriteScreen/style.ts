import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 10,
  },
  heading: { fontSize: 30, fontWeight: 'bold' },
  empty: { textAlign: 'center', marginTop: 40, fontSize: 16 },
  outer: {
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  inner: { marginLeft: 10, flex: 1 },
  innerText: { paddingBottom: 25 },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'white',
    padding: 10,
    marginBottom: 15,
    borderRadius: 8,
  },
  image: { width: 85, height: 85, borderRadius: 8 },
  name: { fontWeight: '700', flex: 1, fontSize: 18 },
});

export default styles;