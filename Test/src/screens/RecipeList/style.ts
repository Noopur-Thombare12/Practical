import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
  text: {
    fontSize: 30,
    fontWeight: 'bold',
    padding: 10,
  },
  outer: {
    width: '88%',
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  inner: {
    marginLeft: 10,
  },
  innerText: {
    paddingBottom: 25,
  },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'white',
    padding: 10,
    marginBottom: 15,
    borderRadius: 8,
  },
  image: {
    width: 85,
    height: 85,
    borderRadius: 8,
  },
  name: {
    fontWeight: '700',
    flex: 1,
    fontSize: 18,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  loader: {
    width: 200,
    height: 200,
  },
  searchbox: {
    backgroundColor: '#fff3ee',
  },
});

export default styles