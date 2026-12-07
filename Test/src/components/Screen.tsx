import { View, Text, StyleSheet, useWindowDimensions } from 'react-native';
import React from 'react';

const Screen = ({ children }: { children: React.ReactNode }) => {
  const styles = useDynamicStyles();
  return <View style={styles.container}>{children}</View>;
};
const useDynamicStyles = () => {
  const { width } = useWindowDimensions();
  return StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: '#ece2e2',
      padding: 10,
    },
  });
};

export default Screen;
