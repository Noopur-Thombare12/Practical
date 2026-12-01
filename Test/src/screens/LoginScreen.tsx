import React, { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import AppButton from '../components/AppButton';
import AppInput from '../components/AppInput';
import { useAppDispatch, useAppSelector } from '../redux/hook';
import { login } from '../redux/AuthSlice';

const LoginScreen = () => {
  const dispatch = useAppDispatch();
  const { error } = useAppSelector(state => state.auth);

  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [usernameError, setUsernameError] = useState('');
  const [passwordError, setPasswordError] = useState('');

  const handleUsername = (text: string) => {
    setUsername(text);
    setUsernameError('');
    
  };

  const handlePassword = (text: string) => {
    setPassword(text);
    setPasswordError('');
  }

  const handleLogin = () => {
    const name = username.trim();

    setUsernameError(name ? '' : 'Username is required');
    setPasswordError(password ? '' : 'Password is required');
    if (!name || !password) {
      return;
    }

    dispatch(login({ username: name, password }));
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>RecipeBox</Text>
      <Text style={styles.subtitle}>Sign in to browse and save your favourite recipes.</Text>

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

      <AppButton title="Sign in" onPress={handleLogin} />
      <Text style={styles.demo}>Demo account: emilys / emilyspass</Text>
    </View>
  );
};

export default LoginScreen;

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', padding: 30, backgroundColor: 'white' },
  title: { fontSize: 30, fontWeight: 'bold', marginBottom: 10, color: '#241c18' },
  subtitle: { marginBottom: 30, color: '#6f625b' },
  demo: { textAlign: 'center', marginTop: 10, fontSize: 12, color: '#6f625b' },
});