import { configureStore } from "@reduxjs/toolkit";
import notesSlice from "../features/notes/state/notesSlice.js";

export const store = configureStore({
    reducer: {
        notes: notesSlice,
    },
});

export default store;