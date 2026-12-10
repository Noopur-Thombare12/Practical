import { StyleSheet, useWindowDimensions } from "react-native";

const useDynamicStyles = () => {
  const { width } = useWindowDimensions();
  return StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: '#f9f5f5',
      padding: 20,
    },
  });
};
export default useDynamicStyles;