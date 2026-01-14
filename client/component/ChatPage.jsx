import axios from 'axios';
import React from 'react'
import { useState } from 'react'

const ChatPage = () => {
    const [message,setMessage] = useState('');
    const [response,setResponse] = useState(null);
    const [chat,setChat] = useState(false);
    const [loading,setLoading] = useState(false);

    const handleChat = async(e) =>{
        e.preventDefault();
        setLoading(true);

        const res = await axios.post('http://localhost:4000/api/chat/chatAgent',{
            message
        },{
            headers:{
                "Content-Type":"application/json"
            }
        })

        const response = res.data;

        if(response.answer){
            setResponse(response.answer);
            console.log(response.answer);
            setChat(true);
            setLoading(false)
        }
    }
  return (
    <>
      <div className='chat'>
        <div className='flex flex-col items-center justify-center h-dvh'>
            <div className='border-2 p-4 rounded-2xl'>
                <form>
                    <h1 className='font-bold text-4xl! text-center'>Chat InterFace</h1>
                    <div className='flex flex-col mt-2 mb-2'>
                        <label htmlFor='message'>Users Query:</label>
                        <textarea
                        className='border-2 rounded-md'
                        value={message}
                        onChange={(e)=>setMessage(e.target.value)}
                        placeholder='Enter your query'/>
                    </div>

                    <button
                    type='submit'
                    className='border-2 w-full rounded-2xl'
                    onClick={handleChat}
                    disabled={loading}>
                        {loading ? "Submitting" : "Submit"}
                    </button>
                    
                    {chat &&
                    !loading &&(
                        <>
                        <p className='bg-yellow-300'>{response}</p>
                        </>
                    )}
                </form>
            </div>

        </div>

      </div>
    </>
  )
}

export default ChatPage