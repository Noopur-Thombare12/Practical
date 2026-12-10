import { Modal, View, Text, TouchableOpacity } from 'react-native';
import React from 'react';
import styles from './style';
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
