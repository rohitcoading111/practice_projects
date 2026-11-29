import { createSlice } from "@reduxjs/toolkit";

import {
  createNotes,
  updateNotes,
  deleteNotes,
  getSingleNotes,
  getAllNotes,
} from "../thunk/notes.thunk.js";

const notesSlice = createSlice({
  name: "notes",
  initialState: {
    loading: false,
    notes: [],
    errors: null,
  },
  extraReducers: (builder) => {
    builder
      .addCase(getAllNotes.pending, (state) => {
        state.loading = true;
        state.errors = null;
      })
      .addCase(getAllNotes.fulfilled, (state, action) => {
        state.notes = action.payload.data;
        state.loading = false;
        state.errors = null;
      })
      .addCase(getAllNotes.rejected, (state, action) => {
        state.loading = false;
        state.errors = action.payload;
      })
      .addCase(createNotes.pending,(state)=>{
        state.loading = true;
        state.errors = null;
      })
      .addCase(createNotes.fulfilled,(state,action) => {
        state.loading = false;
        const data = action.payload.data
        state.notes.push(data);
        state.errors = null;
      })
      .addCase(createNotes.rejected,(state,action)=>{
        state.loading = false;
        state.errors = action.payload;
      })
  },
});
