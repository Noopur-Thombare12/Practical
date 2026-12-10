import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { api } from '../api/api';
import { User } from './types';
import api_url from '../constant/api_url';

type AuthState = {
  loader: boolean;
  error: string | null;
  isAuthenticated: boolean;
  user: User | null;
};
const initialState: AuthState = {
  loader: false,
  error: null,
  isAuthenticated: false,
  user: null,
};

type LoginParams = { username: string; password: string };

export const login = createAsyncThunk<
  User,
  LoginParams,
  { rejectValue: string }
>('auth/login', async (params, { rejectWithValue }) => {
  try {
    const response = await api.post(api_url.LOGIN, params);
    return response.data;
  } catch {
    return rejectWithValue('Invalid username or password');
  }
});

const AuthSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    logout: () => initialState,
  },
  extraReducers: builder => {
    builder
      .addCase(login.pending, state => {
        state.loader = true;
        state.error = null;
      })
      .addCase(login.fulfilled, (state, action) => {
        state.loader = false;
        state.isAuthenticated = true;
        state.user = action.payload;
      })
      .addCase(login.rejected, (state, action) => {
        state.loader = false;
        state.isAuthenticated = false;
        state.error = action.payload ?? 'Login failed';
      });
  },
});

export const { logout } = AuthSlice.actions;
export default AuthSlice.reducer;
