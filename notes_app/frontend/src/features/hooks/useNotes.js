import {useSelector,useDispatch} from "react-redux";
import {getSingleNotes,getAllNotes,deleteNotes} from "../notes/thunk/notes.thunk.js"

export const useNote = ()=> {
    const dispatch = useDispatch();
    const {notes,singleNote,loading,errors} = useSelector((state)=> state.notes);
    const fetchNotes = async()=>{
       await dispatch(getAllNotes());
    }
    const deleteNote = async (id) => {
       await dispatch(deleteNotes({id}));
    }
    const getSingleNote = async (id) => {
        await dispatch(getSingleNotes({id}));
    }

    return {
    notes,
    singleNote,
    loading,
    errors,
    fetchNotes,
    deleteNote,
    getSingleNote
}
}