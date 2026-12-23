import "./ChatWindow.css";
import Chat from "./Chat";
import { MyContext } from "./MyContext";
// import {checkAuth} from

import React, { useContext, useState, useEffect } from "react";
import { ScaleLoader } from "react-spinners";
import { useNavigate } from "react-router-dom";
// import { useContext } from "react";
import { AuthContext } from "./ContextAPI/AuthContext";
const ChatWindow = ({onmenuClick}) => {
  const {
    prompt,
    setPrompt,
    reply,
    setReply,
    currThreadId,
    setNewChat,
    setCurrThread,
    prevChats,
    setPrevChats,
  } = useContext(MyContext);
  const [Loader, setLoader] = useState(false);

  const [isOpen, setIsopen] = useState(false);
  const navigate = useNavigate();
  const { setUser } = useContext(AuthContext);
  const { checkAuth } = useContext(AuthContext);
   const API_URL = import.meta.env.VITE_API_URL;
  const getreply = async () => {
    if (!prompt.trim() || Loader) return;
    setLoader(true);
    setNewChat(false);
    const options = {
      method: "POST",
      headers: {
        "Content-type": "application/json",
      },
      credentials: "include",
      body: JSON.stringify({
        message: prompt,
        threadId: currThreadId,
      }),
    };

    try {
      const response = await fetch(`${API_URL}/api/chat` , options);
      const res = await response.json();
      if (!response.ok) {
        throw new Error(res.message || "Something went wrong");
      }

      console.log(res);
      setReply(res.reply);
    } catch (error) {
      console.log(error);
    } finally {
      setLoader(false);
    }
  };

  const showOpt = () => {
    setIsopen(!isOpen);
  };

  useEffect(() => {
    if (prompt && reply) {
      setPrevChats((prevChats) => [
        ...prevChats,
        {
          role: "user",
          content: prompt,
        },
        {
          role: "assistant",
          content: reply,
        },
      ]);
    }

    setPrompt("");
  }, [reply]);

  const handleLogout = async () => {
    try {
      const resp = await fetch(`${API_URL}/api/auth/logout`, {
        method: "POST",
        credentials: "include",
      });

      const data = await resp.json();

      console.log("Logout API:", resp.status, data);

      if (!resp.ok) {
        throw new Error(data.message || "Logout failed");
      }

      localStorage.removeItem("userName");
      // Clear frontend authentication state
      setUser(null);
      // Navigate to login
      navigate("/login", { replace: true });
    } catch (error) {
      console.error("Logout failed:", error.message);
      alert(error.message);
    }
  };

  return (
    <div className="chatWindow">
      <div className="navbar">
        <span>
          AlphaGPT <i className="fa-solid fa-chevron-down"></i>
          <button
          className="menuToggle"
          onClick={onmenuClick}
          aria-label="Toggle sidebar"
        >
          <i className="fa-solid fa-bars"></i>
        </button>
        </span>
        

        <div className="userIcon">
          <span onClick={showOpt} className="usericon">
            <i className="fa-solid fa-user"></i>
          </span>
        </div>
      </div>

      {isOpen && (
        <div className="dropDown">
          <div className="dropDownItem">
            <i className="fa-solid fa-gear"></i>
            Settings
          </div>
          <div className="dropDownItem">
            <i className="fa-solid fa-cloud-arrow-up"></i>
            Upgrade plan
          </div>
          <div className="dropDownItem logout" onClick={handleLogout}>
            <i class="fa-chisel fa-regular fa-arrow-right-from-bracket"></i>
            Logout
          </div>
          {/* <div className="dropDownItem">item 4</div> */}
        </div>
      )}

      <Chat />
      {/* <h1>chat window </h1> */}
      <ScaleLoader color="#fff" loading={Loader}></ScaleLoader>
      <div className="chatInput">
        <div className="inputBox">
          <input
            type="text"
            placeholder="Ask anything"
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            onKeyDown={(e) => (e.key === "Enter" ? getreply() : "")}
          />
          <div id="submit" onClick={getreply}>
            <i className="fa-solid fa-paper-plane"></i>
          </div>
        </div>
        <p className="info">
          AlphaGPT can make mistakes.Check important info, See Cookie
          Preference.
        </p>
      </div>
    </div>
  );
};

export default ChatWindow;
