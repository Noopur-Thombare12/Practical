import React, { useState } from 'react';
import {
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { Ionicons } from '@react-native-vector-icons/ionicons';

type InputProps = {
  label?: string;
  value: string;
  placeholder: string;
  onChangeText: (text: string) => void;
  isPassword?: boolean;
};

const AppInput = ({
  label,
  value,
  placeholder,
  onChangeText,
  isPassword = false,
}: InputProps) => {
  const [hidden, setHidden] = useState(true);

  return (
    <View style={styles.container}>
      <Text style={styles.label}>{label}</Text>

      <View style={styles.inputBox}>
        <TextInput
          style={styles.input}
          value={value}
          placeholder={placeholder}
          placeholderTextColor="#6f625b"
          onChangeText={onChangeText}
          secureTextEntry={isPassword && hidden}
        />
        {isPassword && (
          <TouchableOpacity onPress={() => setHidden(!hidden)}>
            <Ionicons
              name={hidden ? 'eye-outline' : 'eye-off-outline'}
              size={20}
              color="#6f625b"
            />
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
};

export default AppInput;

const styles = StyleSheet.create({
  container: { marginVertical: 8 },
  label: { fontWeight: '600', marginBottom: 5, color: '#241c18' },
  inputBox: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    paddingHorizontal: 12,
  },
  input: { flex: 1, paddingVertical: 12, color: '#241c18' },
});
