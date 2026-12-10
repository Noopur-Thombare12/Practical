import { View, Text } from 'react-native';
import React from 'react';
import styles from './style';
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

export default AppChip;
