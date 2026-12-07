import { View, Text, StyleSheet, Image, TouchableOpacity } from 'react-native';
import React, { useState } from 'react';
import { useAppDispatch, useAppSelector } from '../redux/hook';
import { logout } from '../redux/AuthSlice';
import AppButton from '../components/AppButton';
import AppAlert from '../components/AppAlert';
import Screen from '../components/Screen';
import { launchCamera } from 'react-native-image-picker';
import {
  check,
  request,
  openSettings,
  PERMISSIONS,
  RESULTS,
} from 'react-native-permissions';

type AlertState = {
  visible: boolean;
  title: string;
  message: string;
  confirmText?: string;
  onConfirm?: () => void;
};

const ProfileScreen = () => {
  const { user } = useAppSelector(state => state.auth);
  const dispatch = useAppDispatch();

  const [photo, setPhoto] = useState('');
  const [alert, setAlert] = useState<AlertState>({
    visible: false,
    title: '',
    message: '',
  });

  const showAlert = (
    title: string,
    message: string,
    confirmText?: string,
    onConfirm?: () => void,
  ) => {
    setAlert({ visible: true, title, message, confirmText, onConfirm });
  };

  const closeAlert = () => setAlert({ visible: false, title: '', message: '' });

  const openCamera = async () => {
    const response = await launchCamera({ mediaType: 'photo' });
    if (response.didCancel || !response.assets) return;
    setPhoto(response.assets[0].uri || '');
  };

  const askCameraPermission = async () => {
    const status = await check(PERMISSIONS.ANDROID.CAMERA);

    if (status === RESULTS.GRANTED) {
      openCamera();
      return;
    }

    if (status === RESULTS.UNAVAILABLE) {
      showAlert('Not Available', 'Camera is not available on this device');
      return;
    }

    const result = await request(PERMISSIONS.ANDROID.CAMERA);

    if (result === RESULTS.GRANTED) {
      openCamera();
    } else if (result === RESULTS.BLOCKED) {
      showAlert(
        'Permission Blocked',
        'Please enable camera from Settings',
        'Open Settings',
        () => {
          closeAlert();
          openSettings();
        },
      );
    } else {
      showAlert(
        'Permission Denied',
        'Camera permission is needed to change your photo',
      );
    }
  };

  const confirmLogout = () => {
    showAlert(
      'Logout',
      'Are you sure you want to logout?',
      'Yes, Logout',
      () => {
        closeAlert();
        dispatch(logout());
      },
    );
  };

  return (
    <Screen>
      <AppAlert
        visible={alert.visible}
        title={alert.title}
        message={alert.message}
        confirmText={alert.confirmText}
        onConfirm={alert.onConfirm}
        onClose={closeAlert}
      />

      <View>
        <Text style={styles.heading}>Profile</Text>

        <View style={styles.profile}>
          <TouchableOpacity onPress={askCameraPermission}>
            <Image
              source={{ uri: photo || user?.image }}
              style={styles.image}
            />
          </TouchableOpacity>

          {photo !== '' && (
            <TouchableOpacity onPress={() => setPhoto('')}>
              <Text style={styles.reset}>Reset to original photo</Text>
            </TouchableOpacity>
          )}

          <Text style={styles.heading}>
            {user?.firstName} {user?.lastName}
          </Text>
          <Text style={styles.text}>@{user?.username}</Text>
        </View>

        <View style={styles.row}>
          <Text style={styles.text}>Full Name</Text>
          <Text style={styles.textInput}>
            {user?.firstName} {user?.lastName}
          </Text>
        </View>
        <View style={styles.row}>
          <Text style={styles.text}>Email</Text>
          <Text style={styles.textInput}>{user?.email}</Text>
        </View>
        <View style={styles.row}>
          <Text style={styles.text}>Gender</Text>
          <Text style={styles.textInput}>{user?.gender}</Text>
        </View>

        <AppButton title="Logout" onPress={confirmLogout} />
      </View>
    </Screen>
  );
};

export default ProfileScreen;

const styles = StyleSheet.create({
  heading: { fontSize: 30, fontWeight: 'bold', padding: 10 },
  profile: {
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#e5d1c2',
    borderRadius: 20,
    padding: 25,
    marginVertical: 30,
  },
  image: { width: 70, height: 70, borderRadius: 35 },
  reset: { color: '#c47a4a', fontSize: 14, fontWeight: '700', marginTop: 8 },
  text: { color: '#7c7676', fontSize: 18, fontWeight: '700' },
  textInput: { fontSize: 18, fontWeight: '700' },
  row: { flexDirection: 'row', justifyContent: 'space-between', padding: 20 },
});
