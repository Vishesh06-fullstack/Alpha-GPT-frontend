import "./Sidebar.css";
import { use, useContext, useEffect } from "react";
import chatgpt from "./assets/chatgpt.png";
import React from 'react'


import { MyContext } from "./MyContext";
import {v1 as uuidv1} from "uuid";
const Sidebar = ({isOpen,onClose}) => {
  const {allThreads , currThreadId , setAllThreads , newChat , setPrevChats, setCurrThread ,  setNewChat , setReply , setPrompt} = useContext(MyContext);
    const API_URL = import.meta.env.VITE_API_URL;
  const getAllThreads = async() => {

    try {
      const threadFetch = await fetch(`${API_URL}/api/threads` , {
        credentials : "include"
      });
      const res = await threadFetch.json();
      const filteredData = res.map(thread => ({
        threadId : thread.threadId , title : thread.title
      }));
      console.log(res);
      console.log(filteredData);
      setAllThreads(filteredData);
    } catch (error) {
      console.log(error)
    }
  }

  const createNewChat = () => {
         console.log("Clickable")
         setNewChat(true);
         setPrompt("");
         setReply(null);
         setCurrThread(uuidv1());
         setPrevChats([]);

         onClose();
  }

  useEffect(() => {
     getAllThreads();
  } , [currThreadId])


  const changeThread = async(newThreadId) => {
      setCurrThread(newThreadId);


      try {
        const response = await fetch(`${API_URL}/api/thread/${newThreadId}` , {
          credentials : "include"
        });
        const data = await response.json();
        console.log(data);
        setPrevChats(data);
        setReply(null);
        setNewChat(false);

        onClose();
      } catch (error) {
        console.log(error);
      }
  }

  const deleteThread = async(threadId) => {
     
     try {
       const response = await fetch(`${API_URL}/api/thread/${threadId}` , {method : "DELETE" , credentials : "include"} );

       const data = await response.json();
       console.log(data)

       setAllThreads(prev => prev.filter(thread => thread.threadId !== threadId ) )

       if(threadId == currThreadId){
          createNewChat();
       }
       
     } catch (error) {
        console.log(error);
     }
  }


  return (
   <section className={`sidebar ${isOpen ? "open" : ""}`}>
      
    {/* new chatbutton */}
      <button onClick={createNewChat}>
        <img  className="logo" src={chatgpt} alt="chatgpt"/>
        <span><i className="fa-solid fa-pen-to-square"></i></span>
      </button>

      {/* history */}

      <ul className="history">
          {
            allThreads?.map((thread , idx) => (

              <li key={idx}
              onClick={() => changeThread(thread.threadId)}
              className={thread.threadId === currThreadId ? "highlighted" : ""}
              >{thread.title}
              <i className="fa-solid fa-trash"
              onClick={(e) => {
                e.stopPropagation();
                deleteThread(thread.threadId)
              }}
              > </i>
              </li>
            ))
          }
      </ul>

      {/* sign */}

      <div className="sign">
        <p>By Vishesh &hearts;</p>
      </div>
    </section>
  )
}

export default Sidebar
