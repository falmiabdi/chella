import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import api from "../../../services/api";
import {type  RootState } from "@/store/store";




// Interfaces
export interface ReferredUser {
  referredUserId: string;
  referredUserUsername: string;
  referredUserFullName: string;
}

export interface Referrer {
  id: string;
  username: string;
  referralCode: string;
}

interface ReferralState {
  myReferrer: Referrer | null;
  referredUsers: ReferredUser[];
  loading: boolean;
  error: string | null;
}

// Initial state
const initialState: ReferralState = {
  myReferrer: null,
  referredUsers: [],
  loading: false,
  error: null,
};

// Async Thunks

// Get my referrer
export const getMyReferrer = createAsyncThunk(
  "referrals/getMyReferrer",
  async (_, { rejectWithValue }) => {
    try {
      const response = await api.get("/referrals/my-referrer");
      return response.data;
    } catch (error: any) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to get referrer"
      );
    }
  }
);

// Get my referred users
export const getMyReferredUsers = createAsyncThunk(
  "referrals/getMyReferredUsers",
  async (_, { rejectWithValue }) => {
    try {
      const response = await api.get("/referrals/my-referred-users");
      return response.data;
    } catch (error: any) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to get referred users"
      );
    }
  }
);

// Slice
const referralSlice = createSlice({
  name: "referrals",
  initialState,
  reducers: {
    clearReferralError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // Get My Referrer
      .addCase(getMyReferrer.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getMyReferrer.fulfilled, (state, action) => {
        state.loading = false;
        state.myReferrer = action.payload;
      })
      .addCase(getMyReferrer.rejected, (state, action: any) => {
        state.loading = false;
        state.error = action.payload;
      })

      // Get My Referred Users
      .addCase(getMyReferredUsers.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getMyReferredUsers.fulfilled, (state, action) => {
        state.loading = false;
        state.referredUsers = action.payload;
      })
      .addCase(getMyReferredUsers.rejected, (state, action: any) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

// Selectors
export const selectMyReferredUsers = (state: RootState) =>
  state.referrals.referredUsers;

export const selectMyReferrer = (state: RootState) =>
  state.referrals.myReferrer;

export const selectReferralLoading = (state: RootState) =>
  state.referrals.loading;

export const selectReferralError = (state: RootState) => state.referrals.error;

// Export actions & reducer
export const { clearReferralError } = referralSlice.actions;
export default referralSlice.reducer;
