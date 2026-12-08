import { View, Text, StyleSheet, Image, TouchableOpacity } from 'react-native';
import React, { useState } from 'react';
import { useAppDispatch, useAppSelector } from '../redux/hook';
import { logout } from '../redux/AuthSlice';
import AppButton from '../components/AppButton';
import AppAlert from '../components/AppAlert';
import Screen from '../components/Screen';
import {
  launchCamera,
  launchImageLibrary,
  ImagePickerResponse,
} from 'react-native-image-picker';
import {
  check,
  request,
  openSettings,
  PERMISSIONS,
  RESULTS,
  Permission,
} from 'react-native-permissions';
import DeviceInfo from 'react-native-device-info';

type AlertState = {
  visible: boolean;
  title: string;
  message: string;
  confirmText?: string;
  onConfirm?: () => void;
  secondText?: string;
  onSecond?: () => void;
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

  const handlePickerResponse = (response: ImagePickerResponse) => {
    if (response.didCancel) return;
    if (response.errorCode) {
      showAlert('Error', response.errorMessage || 'Something went wrong');
      return;
    }
    if (!response.assets) return;
    setPhoto(response.assets[0].uri || '');
  };

  const openCamera = async () => {
    const response = await launchCamera({ mediaType: 'photo' });
    handlePickerResponse(response);
  };

  const openGallery = async () => {
    const response = await launchImageLibrary({
      mediaType: 'photo',
      selectionLimit: 1,
    });
    handlePickerResponse(response);
  };

  const askPermission = async (
    permission: Permission,
    onGranted: () => void,
  ) => {
    const status = await check(permission);

    if (status === RESULTS.GRANTED || status === RESULTS.LIMITED) {
      onGranted();
      return;
    }

    if (status === RESULTS.UNAVAILABLE) {
      showAlert(
        'Not Available',
        'This feature is not available on this device',
      );
      return;
    }

    const result = await request(permission);

    if (result === RESULTS.GRANTED || result === RESULTS.LIMITED) {
      onGranted();
    } else if (result === RESULTS.BLOCKED) {
      showAlert(
        'Permission Blocked',
        'Please enable this permission from Settings',
        'Open Settings',
        () => {
          closeAlert();
          openSettings();
        },
      );
    } else {
      showAlert(
        'Permission Denied',
        'Permission is needed to change your photo',
      );
    }
  };
  const choosePhotoSource = () => {
    setAlert({
      visible: true,
      title: 'Change Photo',
      message: 'Choose a source',
      confirmText: 'Camera',
      onConfirm: () => {
        closeAlert();
        askPermission(PERMISSIONS.ANDROID.CAMERA, openCamera);
      },
      secondText: 'Gallery',
      onSecond: () => {
        closeAlert();
        askPermission(PERMISSIONS.ANDROID.READ_MEDIA_IMAGES, openGallery);
      },
    });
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
        secondText={alert.secondText}
        onSecond={alert.onSecond}
        onClose={closeAlert}
      />

      <View style={styles.container}>
        <View>
          <Text style={styles.heading}>Profile</Text>

          <View style={styles.profile}>
            <TouchableOpacity onPress={choosePhotoSource}>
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
          <View style={styles.line}></View>
          <View style={styles.row}>
            <Text style={styles.text}>Email</Text>
            <Text style={styles.textInput}>{user?.email}</Text>
          </View>
          <View style={styles.line}></View>
          <View style={styles.row}>
            <Text style={styles.text}>Gender</Text>
            <Text style={styles.textInput}>{user?.gender}</Text>
          </View>
          <View style={styles.line}></View>
          <View style={styles.row}>
            <Text style={styles.text}>App Version</Text>
            <Text style={styles.textInput}>{DeviceInfo.getVersion()}</Text>
          </View>
          <View style={styles.line}></View>
          <View style={styles.row}>
            <Text style={styles.text}>Device</Text>
            <Text style={styles.textInput}>
              {DeviceInfo.getBrand() + DeviceInfo.getModel()}
            </Text>
          </View>
          <View style={styles.line}></View>
          <View style={styles.row}>
            <Text style={styles.text}>OS</Text>
            <Text style={styles.textInput}>{DeviceInfo.getSystemName()}</Text>
          </View>
          <View style={styles.line}></View>
        </View>
        <AppButton title="Logout" onPress={confirmLogout} />
      </View>
    </Screen>
  );
};

export default ProfileScreen;

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'space-between' },
  heading: { fontSize: 30, fontWeight: 'bold', padding: 10 },
  profile: {
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#e6ddd7',
    borderRadius: 20,
    padding: 25,
    marginVertical: 30,
  },
  image: { width: 70, height: 70, borderRadius: 35 },
  reset: { color: '#c47a4a', fontSize: 14, fontWeight: '700', marginTop: 8 },
  text: { color: '#7c7676', fontSize: 18, fontWeight: '700' },
  textInput: { fontSize: 18, fontWeight: '700' },
  row: { flexDirection: 'row', justifyContent: 'space-between', padding: 20 },
  line: {
    height: 4,
    width: '97%',
    backgroundColor: '#e5d1c2',
    borderRadius: 20,
    marginHorizontal: 10,
  },
});
