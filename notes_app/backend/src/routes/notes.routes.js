import {createNotesController,getNotesController,getSingleNoteController,deleteNoteController,updateNotesController} from "../controller/notes.controller.js"
import {notes} from "../validators/notes.validator.js"
import express from "express"


const router = express.Router();

router.post("/createNote", notes, createNotesController);

router.get("/getAllNotes", getNotesController);

router.get("/getSingleNote/:id", getSingleNoteController);

router.patch("/updateNote/:id", updateNotesController);

router.delete("/delete/:id", deleteNoteController);


export default router;