import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";
import type { DepartmentProps } from "../types/department";
interface UserProps {
  _id?: string;
  name: string;
  email: string;
  role: string;
  userRoleId: string;
  photo: string;
}

interface UserAccount {
  _id: string;
  name: string;
  email: string;
  role: string;
  photo: string;
}
interface UserRole {
  _id: string;
  personalId?: string;
  gender?: string;
  speciality?: string;
  department?: string | DepartmentProps;
  contact?: string;
  emergencyContact?: string;
  DOB?: Date;
  name?: string;
  role?: string;
  createdAt?: Date;
  updatedAt?: Date;
}
interface UserProfile {
  isLoading: boolean;
  userWithRole: {
    userAccount: UserAccount | null;
    userRole: UserRole | null;
  };
  userListFiltered: {
    items: UserProps[];
    total: number;
  };
}

const initialState: UserProfile = {
  isLoading: true,
  userWithRole: {
    userAccount: null,
    userRole: null,
  },
  userListFiltered: {
    items: [],
    total: 0,
  },
};

export const getUserWithRole = createAsyncThunk(
  "/user/profile/",
  async (_id: string) => {
    const response = await axios.post(
      `http://localhost:5000/api/user/profile/`,
      {
        _id,
      },
      {
        withCredentials: true,
      }
    );
    return response.data;
  }
);

  interface EditUserProps {
    _id?: string;
    name: string;
    email: string;
    role: string;
    userRoleId: string;
    photo: string;
  }
export const updateUser = createAsyncThunk(
  "/admin/doctor/update",
  async (formData: Partial<EditUserProps>) => {
    const response = await axios.put(
      `http://localhost:5000/api/user/profile/`,
      formData,
      {
        withCredentials: true,
      }
    );
    return response?.data;
  }
);

type Filter = {
  startDateRaw?: string;
  endDateRaw?: string;
  page?: number;
  limit?: number;
  staffId?: string;
  patientId?: string;
  status?: string;
};
export const getFilteredUsers = createAsyncThunk(
  "/admin/users/filtered",
  async (filter: Filter) => {
    const response = await axios.post(
      `http://localhost:5000/api/user/filtered`,
      filter,
      {
        withCredentials: true,
      }
    );
    return response.data;
  }
);

export const deleteUser = createAsyncThunk(
  "/admin/doctor/delete",
  async (id: string) => {
    const response = await axios.delete(
      `http://localhost:5000/api/user/${id}`,
      {
        withCredentials: true,
      }
    );
    return response?.data;
  }
);

const UserSlice = createSlice({
  name: "user",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(getUserWithRole.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(getUserWithRole.fulfilled, (state, action) => {
        state.isLoading = false;
        state.userWithRole = action.payload.data;
      })
      .addCase(getUserWithRole.rejected, (state) => {
        state.isLoading = false;
        state.userWithRole = {
          userAccount: null,
          userRole: null,
        };
      })
      .addCase(getFilteredUsers.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(getFilteredUsers.fulfilled, (state, action) => {
        const { items, total } = action.payload.data;
        state.isLoading = false;
        state.userListFiltered = { items, total };
      })
      .addCase(getFilteredUsers.rejected, (state) => {
        state.isLoading = false;
        state.userListFiltered = { items: [], total: 0 };
      })
      .addCase(updateUser.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(updateUser.fulfilled, (state, action) => {
        state.isLoading = false;
        state.userWithRole = action.payload.success && {
          ...state.userWithRole.userAccount,
          name: action.payload.data.name,
          email: action.payload.data.email,
        };
      })
      .addCase(updateUser.rejected, (state) => {
        state.isLoading = false;
      })
      .addCase(deleteUser.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(deleteUser.fulfilled, (state, action) => {
        state.isLoading = false;
        state.userListFiltered.items = state.userListFiltered.items.filter(
          (user) => user._id !== action.payload.data._id
        );
      })
      .addCase(deleteUser.rejected, (state) => {
        state.isLoading = false;
      });
  },
});

export default UserSlice.reducer;
