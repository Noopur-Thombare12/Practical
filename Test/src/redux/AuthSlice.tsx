import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { api } from "../api/api";

type AuthState = {
    loader: boolean;
    error: string | null;
    isAuthenticated: boolean,
    token: {},
}
const initialState: AuthState = {
    loader: false,
    error: null,
    isAuthenticated: false,
    token: {},
}

type LoginParams = { username: string; password: string };

export const login = createAsyncThunk<{}, LoginParams, { rejectValue: string }>(
  'auth/login',
  async (params, { rejectWithValue }) => {
    try {
      const response = await api.post('/auth/login', params);
      return response.data;
    } catch {
      return rejectWithValue('Invalid username or password');
    }
  },
);

const AuthSlice = createSlice({
    name: 'auth',
    initialState,
    reducers: {},
    extraReducers: builder=>{
        builder
        .addCase(login.pending, state => {
            state.loader = true;
            state.error = null;
        })
        .addCase(login.fulfilled, (state, action) => {
            state.loader = false;
            state.isAuthenticated = true;
            state.token = action.payload;
        })
        .addCase(login.rejected, (state, action) => {
            state.loader = false;
            state.isAuthenticated = false;
            state.error = action.payload ?? 'Login failed';
        });
    }
})

export default AuthSlice.reducer;