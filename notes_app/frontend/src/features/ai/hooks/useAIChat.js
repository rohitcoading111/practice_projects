import {useDispatch , useSelector} from "react-redux";

import { 
  addMessage,
  addAIChunk,
  setLoading,
  setError,
  clearMessages,} 
  from "../slice/ai.slice.js";

import {getAiResponse} from "../services/ai.api.js";


const useAiChat = () => {
    const dispatch = useDispatch();
    const { messages, loading, error } = useSelector(
    (state) => state.ai
     );

    const sendMessage = async (prompt) => { 
        dispatch(setLoading(true));
        dispatch(setError(null));
        try{
            dispatch(
                addMessage({
                    role: "user",
                    content:prompt,
                })
            );
            dispatch(
                addMessage({
                    role:"assistant",
                    content :"",
                })
            )
            const res = await getAiResponse(prompt);
            const reader = res.body.getReader();
            const decoder = new TextDecoder("utf-8");

            while(true){
                const {done,value}  = await reader.read();
                if(done) break;
                const chunk = decoder.decode(value,{stream:true});
                dispatch(addAIChunk(chunk));
            }
            const remaining = decoder.decode();
            if(remaining){
                dispatch(addAIChunk(remaining));
            }
        }
        catch (error){
             dispatch(setError(error.message));
        } finally {
             dispatch(setLoading(false));
        }
    }

    const clearChat  = () => {
        dispatch(clearMessages());
    }
    return {
        messages,
        loading,
        error,
        sendMessage,
        clearChat,
    }
}

export  default useAiChat;


