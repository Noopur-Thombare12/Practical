import React, { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import AppButton from '../components/AppButton';
import AppInput from '../components/AppInput';
import { useAppDispatch, useAppSelector } from '../redux/hook';
import { login } from '../redux/AuthSlice';
import Ionicons from '@react-native-vector-icons/ionicons';

const LoginScreen = () => {
  const dispatch = useAppDispatch();
  const { error, loader } = useAppSelector(state => state.auth);

  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [emptyError, setEmptyError] = useState('');
  const [showSliceError, setShowSliceError] = useState(false);

  const message = emptyError || (showSliceError ? error : null);

  const handleUsername = (text: string) => {
    setUsername(text);
    setEmptyError('');
    setShowSliceError(false);
  };

  const handlePassword = (text: string) => {
    setPassword(text);
    setEmptyError('');
    setShowSliceError(false);
  };

  const handleLogin = () => {
    const name = username.trim();

    if (!name || !password) {
      setEmptyError('Please enter username and password');
      return;
    }

    setShowSliceError(true);
    dispatch(login({ username: name, password }));
  };

  return (
    <View style={styles.container}>
      <View style={styles.box}>
        <Ionicons name="restaurant" size={40} color={'#efe6e6'} />
      </View>
      <Text style={styles.title}>RecipeBox</Text>
      <Text style={styles.subtitle}>
        Sign in to browse and save your favourite recipes.
      </Text>

      <AppInput
        label="Username"
        value={username}
        onChangeText={handleUsername}
        placeholder="Enter username"
      />
      <AppInput
        label="Password"
        value={password}
        onChangeText={handlePassword}
        placeholder="Enter password"
        isPassword
      />

      {message && <Text style={styles.error}>{message}</Text>}

      <AppButton
        title={loader ? 'Signing in...' : 'Sign in'}
        onPress={handleLogin}
      />
      <Text style={styles.demo}>Demo account: emilys / emilyspass</Text>
    </View>
  );
};

export default LoginScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    padding: 30,
    backgroundColor: 'white',
  },
  box: {
    height: 80,
    width: 80,
    backgroundColor: '#b53d1b',
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 40,
  },
  title: {
    fontSize: 30,
    fontWeight: '900',
    marginBottom: 10,
    color: '#241c18',
  },
  subtitle: { marginBottom: 30, color: '#6f625b' },
  error: { color: '#d32f2f', fontSize: 13, marginVertical: 8 },
  demo: { textAlign: 'center', marginTop: 10, fontSize: 12, color: '#6f625b' },
});
