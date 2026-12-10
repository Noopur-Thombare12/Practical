import React from 'react';
import {
  ActivityIndicator,
  StyleSheet,
  Text,
  TouchableOpacity,
} from 'react-native';
import styles from './style';

type ButtonProps = {
  title: string;
  onPress: () => void;
  loading?: boolean;
  outline?: boolean;
};

const AppButton = ({
  title,
  onPress,
  loading = false,
  outline = false,
}: ButtonProps) => {
  return (
    <TouchableOpacity
      style={[styles.button, outline && styles.outlineButton]}
      onPress={onPress}
    >
      {loading ? (
        <ActivityIndicator color="white" />
      ) : (
        <Text style={[styles.text, outline && styles.outlineText]}>
          {title}
        </Text>
      )}
    </TouchableOpacity>
  );
};

export default AppButton;
