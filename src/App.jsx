import React, { useState } from 'react';
import Sidebar from './Sidebar';
import ChatWindow from "./ChatWindow";
import {BrowserRouter , Routes , Route} from "react-router-dom";
import {MyContext} from "./MyContext";
import Signup from './components/Signup';
import Login from "./components/Login";
import ProtectedRoute from "./components/ProtectedRoute";
import "./App.css";

import {v1 as uuidv1} from "uuid";

const App = () => {
  const[prompt , setPrompt] = useState("");
  const[reply , setReply] = useState(null);
  const[currThreadId , setCurrThread] = useState(uuidv1());
  const[prevChats , setPrevChats] = useState([]);
  //store all chats of currThreads
  const[newChat , setNewChat] = useState(true);
  const[allThreads , setAllThreads] = useState([]);
  const [isSidebarOpen , setIsSidebarOpen] = useState(false);


  const providerValue = {
      prompt , setPrompt,
      reply , setReply,
      currThreadId , setCurrThread,
      newChat , setNewChat,
      prevChats , setPrevChats,
      allThreads , setAllThreads,
      isSidebarOpen , setIsSidebarOpen
  };
  return (
    
      <MyContext.Provider value={providerValue}>
        <BrowserRouter>
         <Routes>

          <Route path='/signup' element={<Signup/>}  />

          <Route path='/login' element={<Login/>} />


          <Route element={<ProtectedRoute/>}>
            <Route path='/' element={
            <div className='app'>

              <div 
                className={`sidebarOverlay${isSidebarOpen ? "show" : ""}`}
                onClick={() => setIsSidebarOpen(false)}
              />
              <Sidebar isOpen={isSidebarOpen} onClose={() => setIsSidebarOpen(false)}/>
              
              <ChatWindow onmenuClick={() => setIsSidebarOpen(prev => !prev)}/>
            </div>
          }/>
          </Route>
         </Routes>
        </BrowserRouter>
      </MyContext.Provider>
   
  )
}

export default App
