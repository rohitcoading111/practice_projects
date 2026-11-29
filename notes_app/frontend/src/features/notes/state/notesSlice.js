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
    singleNote: null,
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
      .addCase(createNotes.pending, (state) => {
        state.loading = true;
        state.errors = null;
      })
      .addCase(createNotes.fulfilled, (state, action) => {
        state.loading = false;
        const data = action.payload.data;
        state.notes.push(data);
        state.errors = null;
      })
      .addCase(createNotes.rejected, (state, action) => {
        state.loading = false;
        state.errors = action.payload;
      })
      .addCase(updateNotes.pending, (state) => {
        state.loading = true;
        state.errors = null;
      })
      .addCase(updateNotes.fulfilled, (state, action) => {
        state.loading = false;
        const data = action.payload.data;
        const index = state.notes.findIndex((notes) => {
          if (notes._id === data._id) {
            return true;
          } else return false;
        });
        if (index !== -1) {
          state.notes[index] = data;
        }
        state.errors = null;
      })
      .addCase(updateNotes.rejected, (state, action) => {
        state.loading = false;
        state.errors = action.payload;
      })
      .addCase(deleteNotes.pending, (state) => {
        state.loading = true;
        state.errors = null;
      })
      .addCase(deleteNotes.fulfilled, (state, action) => {
        const data = action.payload.data;
        state.notes = state.notes.filter((note) => {
          return note._id !== data._id;
        });

        state.loading = false;
        state.errors = null;
      })
      .addCase(deleteNotes.rejected, (state, action) => {
        state.loading = false;
        state.errors = action.payload;
      })
      .addCase(getSingleNotes.pending, (state) => {
        state.loading = true;
        state.errors = null;
      })
      .addCase(getSingleNotes.fulfilled, (state, action) => {
        const data = action.payload.data;
        state.singleNote = state.notes.find((note) => note._id === data._id);
        state.loading = false;
        state.errors = null;
      })
      .addCase(getSingleNotes.rejected, (state, action) => {
        state.loading = false;
        state.errors = action.payload;
      });
  },
});


export default  notesSlice.reducer;