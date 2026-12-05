import {createSlice} from '@reduxjs/toolkit';

const initialState = {
    messages:[],
    isLoading:false,
    error:null
}


const aiSlice = createSlice({
    name: "ai",
    initialState,
    reducers:{
        addMessage:(state ,action) => {
            state.messages.push(action.payload);
        },
        AddAIChunk:(state ,action) => {
           const lastMessage = state.messages[state.messages.length - 1];
           if(lastMessage && lastMessage.role === "assistant"){
                lastMessage.content += action.payload;
           }
        },

        setLoadiong:(state ,action) => {
            state.isLoading = action.payload;
        },

        setError: (state , action) => {
            state.error = action.payload;
        },
        clearMessages : (state) => {
            state.messages = [];
        }
    }
})

export const {
  addMessage,
  addAIChunk,
  setLoading,
  setError,
  clearMessages,
} = aiSlice.actions;

export default aiSlice.reducer;