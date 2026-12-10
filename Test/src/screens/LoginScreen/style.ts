import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    padding: 30,
    backgroundColor: 'white',
  },
  box: {
    height: 80,
    width: 80,
    backgroundColor: '#b53d1b',
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 40,
  },
  title: {
    fontSize: 30,
    fontWeight: '900',
    marginBottom: 10,
    color: '#241c18',
  },
  subtitle: { marginBottom: 30, color: '#6f625b' },
  error: { color: '#d32f2f', fontSize: 13, marginVertical: 8 },
  demo: { textAlign: 'center', marginTop: 10, fontSize: 12, color: '#6f625b' },
});

export default styles