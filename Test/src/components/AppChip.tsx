import { View, Text, StyleSheet } from 'react-native';
import React from 'react';

type Props = {
  title: string | number;
  subtitle: string;
};
const AppChip = ({ title, subtitle }: Props) => {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>{title}</Text>
      <Text style={styles.subtitle}>{subtitle}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#efe6e6',
    padding: 10,
    borderRadius: 20,
  },
  text: {
    fontSize: 20,
    fontWeight: '700',
  },
  subtitle: {
    color: '#6f625b',
    fontWeight: '500',
  },
});
export default AppChip;
