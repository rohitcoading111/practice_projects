import api from "../../../app/api.js"

export const createNote = async(data) =>{
    const res = await api.post("/createNote",data);
    return res;
}

export const updateNote = async (data,id)=>{
    const res = await api.patch(`/updateNote/${id}`,data);
    return res;
}

export const deleteNote = async (id) =>{
    const res = await api.delete(`/delete/${id}`)
    return res;
}

export const getSingleNote = async (id) => {
    const res = await api.get(`/getSingleNote/${id}`);
    return  res;
}

export const getAllNote = async ()=>{
    const res = await api.get("/getAllNotes");
    return res;
}