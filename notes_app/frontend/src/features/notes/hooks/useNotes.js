import {useSelector,useDispatch} from "react-redux";
import {getSingleNotes,getAllNotes,deleteNotes,updateNotes,createNotes} from "../thunk/notes.thunk.js"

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
    const updateNote = async (id,data) => {
        await dispatch(updateNotes({id,data} ));
    }
    const createNote = async (data) => {
      await dispatch(createNotes({ data }));
    };

    return {
    notes,
    singleNote,
    loading,
    errors,
    fetchNotes,
    deleteNote,
    getSingleNote,
    updateNote,
    createNote
}
}