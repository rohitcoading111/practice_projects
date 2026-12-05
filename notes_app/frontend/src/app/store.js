import { configureStore } from "@reduxjs/toolkit";
import notesSlice from "../features/notes/state/notesSlice.js";
import aiSlice from "../features/ai/slice/ai.slice.js";
export const store = configureStore({
    reducer: {
        notes: notesSlice,
        ai: aiSlice,
    },
});

export default store;