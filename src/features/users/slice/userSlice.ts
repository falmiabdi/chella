import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import api from "../../../services/api";

// 1. User Interface

interface User {
  id: string;
  userId: string;
  fullName: string;
  username: string;
  email?: string;
  referralCode?: string;
  amount?: number;
  totalEarned?: number;
  totalReferred?: number;
  isPremium?: boolean;
  memberSince?: string;
  lastLogin?: string;
}

interface UserState {
  currentUser: User | null;
  selectedUser: User | null; // Single user we're viewing
  allUsers: User[];
  loading: boolean;
  error: string | null;
}

const initialState: UserState = {
  currentUser: null,
  selectedUser: null,
  allUsers: [],
  loading: false,
  error: null,
};

// 4. Get User Profile (Single user by ID)
export const getUserProfile = createAsyncThunk(
  "users/getProfile",
  async (userId: string, { rejectWithValue }) => {
    try {
      // Your API endpoint: GET /users/get-profile/:userId
      const response = await api.get(`/users/get-profile/${userId}`);
      return response.data;
    } catch (error: any) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to get profile"
      );
    }
  }
);

// Get logged-in user's own profile
export const getMyProfile = createAsyncThunk(
  "users/getMyProfile",
  async (_, { rejectWithValue }) => {
    try {
      // First, get the current user ID from auth state or localStorage
      const userData = localStorage.getItem("user");
      if (!userData) {
        throw new Error("User not authenticated");
      }

      const user = JSON.parse(userData);
      const response = await api.get(
        `/users/get-profile/${user.userId || user.id}`
      );
      return response.data;
    } catch (error: any) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to get profile"
      );
    }
  }
);

// Rest of your existing code...
// 5. Get All Users
export const getAllUsers = createAsyncThunk(
  "users/getAll",
  async (_, { rejectWithValue }) => {
    try {
      const response = await api.get("/users/all");
      return response.data;
    } catch (error: any) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to get users"
      );
    }
  }
);

// 3. Update User
export const updateUser = createAsyncThunk(
  "users/update",
  async (
    { userId, userData }: { userId: string; userData: Partial<User> },
    { rejectWithValue }
  ) => {
    try {
      const response = await api.patch(
        `/users/update-user/${userId}`,
        userData
      );
      return response.data;
    } catch (error: any) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to update user"
      );
    }
  }
);

// 6. Get My Referral Code
export const getMyReferralCode = createAsyncThunk(
  "users/getReferralCode",
  async (_, { rejectWithValue }) => {
    try {
      const response = await api.get("/users/get-myreferral-code");
      return response.data;
    } catch (error: any) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to get referral code"
      );
    }
  }
);

const userSlice = createSlice({
  name: "users",
  initialState,
  reducers: {
    clearUserError: (state) => {
      state.error = null;
    },
    clearSelectedUser: (state) => {
      state.selectedUser = null;
    },
    setSelectedUser: (state, action) => {
      state.selectedUser = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      // Get Single User Profile
      .addCase(getUserProfile.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getUserProfile.fulfilled, (state, action) => {
        state.loading = false;
        state.selectedUser = action.payload;
      })
      .addCase(getUserProfile.rejected, (state, action: any) => {
        state.loading = false;
        state.error = action.payload;
      })

      // Get My Profile
      .addCase(getMyProfile.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getMyProfile.fulfilled, (state, action) => {
        state.loading = false;
        state.currentUser = action.payload;
      })
      .addCase(getMyProfile.rejected, (state, action: any) => {
        state.loading = false;
        state.error = action.payload;
      })

      // Rest of your existing extraReducers...
      .addCase(getAllUsers.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getAllUsers.fulfilled, (state, action) => {
        state.loading = false;
        state.allUsers = action.payload;
      })
      .addCase(getAllUsers.rejected, (state, action: any) => {
        state.loading = false;
        state.error = action.payload;
      })

      .addCase(updateUser.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(updateUser.fulfilled, (state, action) => {
        state.loading = false;
        if (state.currentUser?.userId === action.payload.userId) {
          state.currentUser = { ...state.currentUser, ...action.payload };
        }
        if (state.selectedUser?.userId === action.payload.userId) {
          state.selectedUser = { ...state.selectedUser, ...action.payload };
        }
      })
      .addCase(updateUser.rejected, (state, action: any) => {
        state.loading = false;
        state.error = action.payload;
      })

      .addCase(getMyReferralCode.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getMyReferralCode.fulfilled, (state, action) => {
        state.loading = false;
        if (state.currentUser) {
          state.currentUser.referralCode = action.payload.referralCode;
        }
      })
      .addCase(getMyReferralCode.rejected, (state, action: any) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const { clearUserError, clearSelectedUser, setSelectedUser } =
  userSlice.actions;
export default userSlice.reducer;
