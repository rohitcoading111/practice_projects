import {createSlice} from '@reduxjs/toolkit';

const initialState = {
    messages:[],
    isLoading:false,
    error:null,
    conversationId:null,
}


const aiSlice = createSlice({
    name: "ai",
    initialState,
    reducers:{
        addMessage:(state ,action) => {
            state.messages.push(action.payload);
        },
        addAIChunk:(state ,action) => {
           const lastMessage = state.messages[state.messages.length - 1];
           if(lastMessage && lastMessage.role === "assistant"){
                lastMessage.content += action.payload;
           }
        },

        setLoading:(state ,action) => {
            state.isLoading = action.payload;
        },

        setError: (state , action) => {
            state.error = action.payload;
        },
        setConversationId: (state, action) => {
            state.conversationId = action.payload;
        },
        resetConversationId: (state) => {
  state.conversationId = null;
},
        clearMessages : (state) => {
            state.messages = [];
            state.conversationId = null;
        },
        
    }
})

export const {
  addMessage,
  addAIChunk,
  setLoading,
  setError,
  setConversationId,
  clearMessages,
  resetConversationId
} = aiSlice.actions;

export default aiSlice.reducer;