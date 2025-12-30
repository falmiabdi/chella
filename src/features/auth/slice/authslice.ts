import {
  createSlice,
  createAsyncThunk,
  type PayloadAction,
} from "@reduxjs/toolkit";
import api from "../../../services/api";


interface User {
  id: string;
  fullName: string;
  username: string;
  email?: string; // optional because backend may not always send it
  referralCode?: string; // optional referral system
  amount?: number; // current balance
  totalEarned?: number; // lifetime earnings
  totalReferred?: number; // number of referrals
  isPremium?: boolean; // premium flag
  memberSince?: string; // account creation date
}

interface AuthResponse {
  success: boolean; // backend success flag
  message: string; // backend message (e.g. "Login successful")
  accessToken: string; // JWT token used for authentication
  user: User; // user object returned from backend
}


interface AuthState {
  isAuthenticated: boolean; // whether user is logged in
  user: User | null; // user object (null if not logged in)
  loading: boolean; // shows spinner during API calls
  error: string | null; // error messages from backend
  token: string | null; // JWT token stored in memory
}


const initialState: AuthState = {
  isAuthenticated: localStorage.getItem("isAuthenticated") === "true",
  user: localStorage.getItem("user")
    ? JSON.parse(localStorage.getItem("user")!)
    : null,
  token: localStorage.getItem("token") || null,
  loading: false,
  error: null,
};



const storeAuthData = (data: AuthResponse) => {
  // Save token + user in localStorage for persistence
  localStorage.setItem("token", data.accessToken);
  localStorage.setItem("user", JSON.stringify(data.user));
  localStorage.setItem("isAuthenticated", "true");

  // Set default Authorization header for all future API calls
  api.defaults.headers.common["Authorization"] = `Bearer ${data.accessToken}`;
};




// REGISTER NEW USER
export const registerUser = createAsyncThunk(
  "auth/registerUser",
  async (
    userData: {
      fullName: string;
      username: string;
      password: string;
      referredBy?: string;
    },
    { rejectWithValue }
  ) => {
    try {
      const response = await api.post<AuthResponse>(
        "/users/register/",
        userData
      );

      // If backend returns success + token, store it
      if (response.data.success && response.data.accessToken) {
        storeAuthData(response.data);
      }

      return response.data;
    } catch (error: any) {
      return rejectWithValue({
        message:
          error.response?.data?.message ||
          error.message ||
          "Registration failed",
        status: error.response?.status,
      });
    }
  }
);

// LOGIN EXISTING USER
export const loginUser = createAsyncThunk(
  "auth/loginUser",
  async (
    userData: { username: string; password: string },
    { rejectWithValue }
  ) => {
    try {
      const response = await api.post<AuthResponse>("/users/login/", userData);

      // If backend returns success + token, store it
      if (response.data.success && response.data.accessToken) {
        storeAuthData(response.data);

        localStorage.setItem("isAuthenticated", "true");
        localStorage.setItem("user", JSON.stringify(response.data.user));
        localStorage.setItem("token", response.data.accessToken);
        storeAuthData(response.data);
      }

      return response.data;
    } catch (error: any) {
      return rejectWithValue({
        message:
          error.response?.data?.message || error.message || "Login failed",
        status: error.response?.status,
      });
    }
  }
);



// ===============================
// 📌 SLICE DEFINITION
// ===============================
// This slice ties everything together: state, reducers, and async thunks.
const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    // Clear error messages manually
    clearError: (state) => {
      state.error = null;
    },
    // Update user profile in Redux + localStorage
    updateUserProfile: (state, action: PayloadAction<Partial<User>>) => {
      if (state.user) {
        state.user = { ...state.user, ...action.payload };
        localStorage.setItem("user", JSON.stringify(state.user));
      }
    },
  },
  extraReducers: (builder) => {
    builder
      // REGISTER
      .addCase(registerUser.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(
        registerUser.fulfilled,
        (state, action: PayloadAction<AuthResponse>) => {
          state.loading = false;
          state.isAuthenticated = true;
          state.user = action.payload.user;
          state.token = action.payload.accessToken;
        }
      )
      .addCase(registerUser.rejected, (state, action: any) => {
        state.loading = false;
        state.error = action.payload?.message || "Registration failed";
      })

      // LOGIN
      .addCase(loginUser.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(
        loginUser.fulfilled,
        (state, action: PayloadAction<AuthResponse>) => {
          state.loading = false;
          state.isAuthenticated = true;
          state.user = action.payload.user;
          state.token = action.payload.accessToken;
        }
      )
      .addCase(loginUser.rejected, (state, action: any) => {
        state.loading = false;
        state.error = action.payload?.message || "Login failed";
      })

   
  },
});

// ===============================
// 📌 EXPORTS
// ===============================
export const { clearError, updateUserProfile } = authSlice.actions;
export default authSlice.reducer;
