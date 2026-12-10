import { View } from 'react-native';
import React from 'react';
import useDynamicStyles from './style';

const Screen = ({ children }: { children: React.ReactNode }) => {
  const styles = useDynamicStyles();
  return <View style={styles.container}>{children}</View>;
};

export default Screen;
