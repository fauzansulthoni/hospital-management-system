import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";
import type { RoomAssignmentProps } from "../types/roomAssignment";

interface RoomAssignmentState {
  isLoading: boolean;
  roomAssignmentList: RoomAssignmentProps[];
  roomAssignmentListFiltered: {
    items: RoomAssignmentProps[];
    total: number;
  };
}

const initialState: RoomAssignmentState = {
  isLoading: false,
  roomAssignmentList: [],
  roomAssignmentListFiltered: {
    items: [],
    total: 0,
  },
};

export const getAllRoomAssignments = createAsyncThunk(
  "/admin/roomAssignments/",
  async () => {
    const response = await axios.get(
      `http://localhost:5000/api/admin/roomAssignment/`,
      {
        withCredentials: true,
      }
    );
    return response.data;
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

export const getFilteredRoomAssignments = createAsyncThunk(
  "/admin/roomAssignments/filtered",
  async (filter: Filter) => {
    const response = await axios.post(
      `http://localhost:5000/api/admin/roomAssignment/filtered`,
      filter,
      {
        withCredentials: true,
      }
    );
    return response.data;
  }
);

export const addRoomAssignment = createAsyncThunk(
  "/admin/roomAssignment/add",
  async (formData: RoomAssignmentProps) => {
    const response = await axios.post(
      "http://localhost:5000/api/admin/roomAssignment/",
      formData
    );
    return response.data;
  }
);

export const deleteRoomAssignment = createAsyncThunk(
  "/admin/roomAssignment/delete",
  async (id: string) => {
    const response = await axios.delete(
      `http://localhost:5000/api/admin/roomAssignment/${id}`,
      {
        withCredentials: true,
      }
    );
    return response?.data;
  }
);

export const updateRoomAssignment = createAsyncThunk(
  "/admin/roomAssignment/update",
  async (formData: RoomAssignmentProps) => {
    const { _id } = formData;
    const response = await axios.put(
      `http://localhost:5000/api/admin/roomAssignment/${_id}`,
      formData,
      {
        withCredentials: true,
      }
    );
    return response?.data;
  }
);

const RoomAssignmentSlice = createSlice({
  name: "roomAssignment",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(getAllRoomAssignments.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(getAllRoomAssignments.fulfilled, (state, action) => {
        state.isLoading = false;
        state.roomAssignmentList = action.payload.data;
      })
      .addCase(getAllRoomAssignments.rejected, (state) => {
        state.isLoading = false;
        state.roomAssignmentList = [];
      })
      .addCase(getFilteredRoomAssignments.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(getFilteredRoomAssignments.fulfilled, (state, action) => {
        const { items, total } = action.payload.data;
        state.isLoading = false;
        state.roomAssignmentListFiltered = { items, total };
      })
      .addCase(getFilteredRoomAssignments.rejected, (state) => {
        state.isLoading = false;
        state.roomAssignmentListFiltered = { items: [], total: 0 };
      })
      .addCase(addRoomAssignment.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(addRoomAssignment.fulfilled, (state, action) => {
        state.isLoading = false;
        state.roomAssignmentList = [
          ...state.roomAssignmentList,
          action.payload.data,
        ];
      })
      .addCase(addRoomAssignment.rejected, (state) => {
        state.isLoading = false;
      })
      .addCase(updateRoomAssignment.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(updateRoomAssignment.fulfilled, (state, action) => {
        state.isLoading = false;
        state.roomAssignmentList = state.roomAssignmentList.map(
          (roomAssignment) =>
            roomAssignment._id === action.payload.data._id
              ? { ...roomAssignment, ...action.payload.data }
              : roomAssignment
        );
      })
      .addCase(updateRoomAssignment.rejected, (state) => {
        state.isLoading = false;
      })
      .addCase(deleteRoomAssignment.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(deleteRoomAssignment.fulfilled, (state, action) => {
        state.isLoading = false;
        state.roomAssignmentList = state.roomAssignmentList.filter(
          (roomAssignment) => roomAssignment._id !== action.payload.data._id
        );
      })
      .addCase(deleteRoomAssignment.rejected, (state) => {
        state.isLoading = false;
      });
  },
});
export default RoomAssignmentSlice.reducer;
