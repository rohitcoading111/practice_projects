import { createAsyncThunk } from "@reduxjs/toolkit";
import {createNote,updateNote} from "../services/notes.services.js"


export const  createNotes =  createAsyncThunk(
    "notes/createNote",
    async ({data},{rejectWithValue})=>{
        try {
           const res = await createNote(data);
           return res.data;   
        } catch (error) {
            return rejectWithValue(
                error.response?.data?.message ||
                error.message ||
                "Failed to create note"
            );
        }
    }
);

export const updateNotes = createAsyncThunk(
    "/update/updateNote",
    async({data},{rejectWithValue})=>{
        try {
            const res = await updateNote(data);
            return res.data;
        } catch (error) {
             return rejectWithValue(
                error.response?.data?.message ||
                error.message ||
                "Failed to update note"
            );
        }
    }
)

