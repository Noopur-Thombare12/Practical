import React from 'react';
import {
  ActivityIndicator,
  StyleSheet,
  Text,
  TouchableOpacity,
} from 'react-native';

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

const styles = StyleSheet.create({
  button: {
    backgroundColor: '#b53d1b',
    padding: 14,
    borderRadius: 20,
    alignItems: 'center',
    marginVertical: 8,
  },
  outlineButton: {
    backgroundColor: 'white',
    borderWidth: 1,
    borderColor: '#b53d1b',
  },
  outlineText: { color: '#b53d1b' },
  text: { color: 'white', fontWeight: 'bold' },
});
