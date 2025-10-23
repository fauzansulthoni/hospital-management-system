import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";
import type { RoomProps } from "../types/room";

interface RoomState {
  isLoading: boolean;
  roomList: RoomProps[];
}

const initialState: RoomState = {
  isLoading: false,
  roomList: [],
};

export const getAllRooms = createAsyncThunk("/admin/rooms/", async () => {
  const response = await axios.get(`http://localhost:5000/api/admin/room/`, {
    withCredentials: true,
  });
  return response.data;
});

export const addRoom = createAsyncThunk(
  "/admin/room/add",
  async (formData: RoomProps) => {
    const response = await axios.post(
      "http://localhost:5000/api/admin/room/",
      formData
    );
    return response.data;
  }
);

export const deleteRoom = createAsyncThunk(
  "/admin/room/delete",
  async (id: string) => {
    const response = await axios.delete(
      `http://localhost:5000/api/admin/room/${id}`,
      {
        withCredentials: true,
      }
    );
    return response?.data;
  }
);

export const updateRoom = createAsyncThunk(
  "/admin/room/update",
  async (formData: RoomProps) => {
    const { _id } = formData;
    const response = await axios.put(
      `http://localhost:5000/api/admin/room/${_id}`,
      formData,
      {
        withCredentials: true,
      }
    );
    return response?.data;
  }
);

const RoomSlice = createSlice({
  name: "room",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(getAllRooms.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(getAllRooms.fulfilled, (state, action) => {
        state.isLoading = false;
        state.roomList = action.payload.data;
      })
      .addCase(getAllRooms.rejected, (state) => {
        state.isLoading = false;
        state.roomList = [];
      })
      .addCase(addRoom.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(addRoom.fulfilled, (state, action) => {
        state.isLoading = false;
        state.roomList = [...state.roomList, action.payload.data];
      })
      .addCase(addRoom.rejected, (state) => {
        state.isLoading = false;
      })
      .addCase(updateRoom.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(updateRoom.fulfilled, (state, action) => {
        state.isLoading = false;
        state.roomList = state.roomList.map((room) =>
          room._id === action.payload.data._id
            ? { ...room, ...action.payload.data }
            : room
        );
      })
      .addCase(updateRoom.rejected, (state) => {
        state.isLoading = false;
      })
      .addCase(deleteRoom.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(deleteRoom.fulfilled, (state, action) => {
        state.isLoading = false;
        state.roomList = state.roomList.filter(
          (room) => room._id !== action.payload.data._id
        );
      })
      .addCase(deleteRoom.rejected, (state) => {
        state.isLoading = false;
      });
  },
});
export default RoomSlice.reducer;
