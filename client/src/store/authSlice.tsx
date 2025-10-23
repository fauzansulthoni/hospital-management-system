import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";
import type { UserProps } from "../types/user";
import { AuthStorage } from "../config/AuthStorage";

interface AuthState {
  isAuthenticated: boolean;
  isLoading: boolean;
  user: UserProps | null;
  accessToken: string | null;
}
const initialState: AuthState = {
  isAuthenticated: false,
  isLoading: true,
  user: null,
  accessToken: null,
};

export interface RegisterPayload {
  name: string;
  email: string;
  password: string;
  confirmPassword: string;
}
export const registerUser = createAsyncThunk(
  "/auth/register",

  async (formData: RegisterPayload) => {
    const response = await axios.post(
      "http://localhost:5000/api/auth/register",
      formData,
      {
        withCredentials: true,
      }
    );
    return response.data;
  }
);

interface LoginPayload {
  email: string;
  password: string;
}
export const loginUser = createAsyncThunk(
  "/auth/login",

  async (formData: LoginPayload) => {
    const response = await axios.post(
      "http://localhost:5000/api/auth/login",
      formData,
      {
        withCredentials: true,
      }
    );

    return response.data;
  }
);

export const logoutUser = createAsyncThunk(
  "/auth/logout",

  async () => {
    const response = await axios.post(
      "http://localhost:5000/api/auth/logout",
      {},
      {
        withCredentials: true,
      }
    );

    return response.data;
  }
);

export const checkAuth = createAsyncThunk(
  "/auth/check-auth",

  async () => {
    const response = await axios.get(
      "http://localhost:5000/api/auth/check-auth",
      {
        withCredentials: true,
        headers: {
          "Cache-Control":
            "no-store, no-cache, must-revalidate, proxy-revalidate",
        },
      }
    );
    console.log("checkAuth response:", response.data);
    return response.data;
  }
);

export const refreshToken = createAsyncThunk(
  "/auth/refresh-token",
  async (_, { rejectWithValue }) => {
    const token = AuthStorage.checkAuthToken();
    if (!token) return rejectWithValue("No valid token");
    const response = await axios.post(
      "http://localhost:5000/api/auth/refresh-token",
      {},
      {
        withCredentials: true,
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );
    return response.data;
  }
);

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    setUser: (state, action) => {
      state.user = action.payload;
    },
    setIsAuthenticated: (state, action) => {
      state.isAuthenticated = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(registerUser.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(registerUser.fulfilled, (state, _action) => {
        state.isLoading = false;
        state.user = null;
        state.isAuthenticated = false;
      })
      .addCase(registerUser.rejected, (state, _action) => {
        state.isLoading = false;
        state.user = null;
        state.isAuthenticated = false;
      })
      .addCase(loginUser.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(loginUser.fulfilled, (state, action) => {
        state.isLoading = false;
        state.user = action.payload.success ? action.payload.user : null;
        state.isAuthenticated = action.payload.success;
      })
      .addCase(loginUser.rejected, (state, _action) => {
        state.isLoading = false;
        state.user = null;
        state.isAuthenticated = false;
      })
      .addCase(checkAuth.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(checkAuth.fulfilled, (state, action) => {
        state.isLoading = false;
        state.user = action.payload.success ? action.payload.user : null;
        state.isAuthenticated = action.payload.success;
      })
      .addCase(checkAuth.rejected, (state, _action) => {
        state.isLoading = false;
        state.user = null;
        state.isAuthenticated = false;
      })
      .addCase(logoutUser.fulfilled, (state, _action) => {
        state.isLoading = false;
        state.user = null;
        state.isAuthenticated = false;
      })
      .addCase(refreshToken.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(refreshToken.fulfilled, (state, action) => {
        state.isLoading = false;
        state.accessToken = action.payload.clientToken; // or action.payload.accessToken
        state.isAuthenticated = true;
      })
      .addCase(refreshToken.rejected, (state, _action) => {
        state.isLoading = false;
        state.isAuthenticated = false;
        state.accessToken = null;
      });
  },
});

export const { setUser, setIsAuthenticated } = authSlice.actions;
export default authSlice.reducer;
