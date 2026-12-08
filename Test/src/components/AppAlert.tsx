import { Modal, View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import React from 'react';

type Props = {
  visible: boolean;
  title: string;
  message: string;
  onClose: () => void;
  confirmText?: string;
  onConfirm?: () => void;
  secondText?: string;
  onSecond?: () => void;
};

const AppAlert = ({
  visible,
  title,
  message,
  onClose,
  confirmText,
  onConfirm,
  secondText,
  onSecond,
}: Props) => {
  return (
    <Modal visible={visible} transparent animationType="fade">
      <View style={styles.overlay}>
        <View style={styles.box}>
          <Text style={styles.title}>{title}</Text>
          <Text style={styles.message}>{message}</Text>

          <View style={styles.row}>
            <TouchableOpacity onPress={onClose}>
              <Text style={styles.cancel}>Close</Text>
            </TouchableOpacity>

            {onConfirm && (
              <TouchableOpacity onPress={onConfirm}>
                <Text style={styles.confirm}>{confirmText}</Text>
              </TouchableOpacity>
            )}
            {onSecond && (
              <TouchableOpacity onPress={onSecond}>
                <Text style={styles.confirm}>{secondText}</Text>
              </TouchableOpacity>
            )}
          </View>
        </View>
      </View>
    </Modal>
  );
};

export default AppAlert;

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: '#222222',
    justifyContent: 'center',
    alignItems: 'center',
  },
  box: {
    width: '80%',
    backgroundColor: '#fff',
    borderRadius: 15,
    padding: 20,
  },
  title: { fontSize: 20, fontWeight: 'bold', marginBottom: 10 },
  message: { fontSize: 16, color: '#7c7676', marginBottom: 20 },
  row: { flexDirection: 'row', justifyContent: 'flex-end', gap: 20 },
  cancel: { fontSize: 16, color: '#7c7676', fontWeight: '700' },
  confirm: { fontSize: 16, color: '#c47a4a', fontWeight: '700' },
});
