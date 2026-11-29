import { createAsyncThunk } from "@reduxjs/toolkit";
import {createNote,updateNote,deleteNote,getSingleNote,getAllNote} from "../services/notes.services.js"

// create note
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
// update note
export const updateNotes = createAsyncThunk(
    "/update/updateNote",
    async({data,id},{rejectWithValue})=>{
        try {
            const res = await updateNote(data,id);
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
// delete note
export const deleteNotes = createAsyncThunk(
    "/delete/deleteNote",
    async({id},{rejectWithValue})=>{
        try {
            const res = await deleteNote(id);
            return res.data;
        } catch (error) {
             return rejectWithValue(
                error.response?.data?.message ||
                error.message ||
                "Failed to delete note"
            );
        }
    }
)
// get single note
export const getSingleNotes = createAsyncThunk(
    "/get/getSingleNotes",
    async({id},{rejectWithValue})=>{
        try {
            const res = await getSingleNote(id);
            return res.data;
        } catch (error) {
             return rejectWithValue(
                error.response?.data?.message ||
                error.message ||
                "Failed to get this note"
            );
        }
    }
)
// get all notes
export const getAllNotes = createAsyncThunk(
    "/get/getAllNotes",
    async({rejectWithValue})=>{
        try {
            const res = await getAllNote();
            return res.data;
        } catch (error) {
             return rejectWithValue(
                error.response?.data?.message ||
                error.message ||
                "Failed to get this note"
            );
        }
    }
)
