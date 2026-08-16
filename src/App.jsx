import { useState } from "react";
import { Routes, Route } from "react-router-dom";

import Sidebar from "./components/Sidebar";
import ChatHeader from "./components/ChatHeader";
import Message from "./components/Message";
import MessageInput from "./components/MessageInput";
import Profile from "./components/Profile";
import Settings from "./components/Setting";
import Login from "./components/Login";
import Register from "./components/Register";

import "./App.css";

function ChatPage({ chats, activeChat, isLoading, handleSend }) {
  const activeChatData = chats.find((chat) => chat.id === activeChat);
  const messages = activeChatData?.messages || [];

  return (
    <div className="app">
      <ChatHeader />

      <main className="chat-area">
        {messages.map((message) => (
          <Message
            key={message.id}
            text={message.text}
            sender={message.sender}
            time={message.time}
          />
        ))}

        {isLoading && (
          <div className="message-row ai">
            <div className="message-bubble loading-message">
              <p>Power AI सोच रहा है... 🤔</p>
            </div>
          </div>
        )}
      </main>

      <MessageInput onSend={handleSend} />
    </div>
  );
}

function App() {
  const [chats, setChats] = useState([
    {
      id: 1,
      title: "New conversation",
      messages: [
        {
          id: 1,
          text: "Hello! 👋 मैं Power AI हूँ। मैं आपकी कैसे मदद कर सकता हूँ?",
          sender: "ai",
          time: "Now",
        },
      ],
    },
  ]);

  const [activeChat, setActiveChat] = useState(1);
  const [isLoading, setIsLoading] = useState(false);

  // 🔊 AI को बोलने के लिए
  const speakText = (text) => {
    if (!text || !("speechSynthesis" in window)) {
      return;
    }

    window.speechSynthesis.cancel();

    const speech = new SpeechSynthesisUtterance(text);

    speech.lang = "hi-IN";
    speech.rate = 1;
    speech.pitch = 1;
    speech.volume = 1;

    window.speechSynthesis.speak(speech);
  };

  const handleSend = async (text) => {
    const userMessage = {
      id: Date.now(),
      text,
      sender: "user",
      time: "Now",
    };

    setChats((prevChats) =>
      prevChats.map((chat) =>
        chat.id === activeChat
          ? {
              ...chat,
              messages: [...chat.messages, userMessage],
              title:
                chat.title === "New conversation"
                  ? text.slice(0, 30)
                  : chat.title,
            }
          : chat,
      ),
    );

    setIsLoading(true);

    try {
      const response = await fetch("http://localhost:5000/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          message: text,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Server error");
      }

      const aiMessage = {
        id: Date.now() + 1,
        text: data.reply || "AI ने कोई response नहीं दिया।",
        sender: "ai",
        time: "Now",
      };

      // 🔊 AI का जवाब बोलकर सुनाओ
      speakText(aiMessage.text);

      setChats((prevChats) =>
        prevChats.map((chat) =>
          chat.id === activeChat
            ? {
                ...chat,
                messages: [...chat.messages, aiMessage],
              }
            : chat,
        ),
      );
    } catch (error) {
      console.error("Chat Error:", error);

      const errorMessage = {
        id: Date.now() + 1,
        text: `⚠️ ${error.message}`,
        sender: "ai",
        time: "Now",
      };

      setChats((prevChats) =>
        prevChats.map((chat) =>
          chat.id === activeChat
            ? {
                ...chat,
                messages: [...chat.messages, errorMessage],
              }
            : chat,
        ),
      );
    } finally {
      setIsLoading(false);
    }
  };

  const handleNewChat = () => {
    const newId = Date.now();

    const newChat = {
      id: newId,
      title: "New conversation",
      messages: [
        {
          id: newId + 1,
          text: "नई chat शुरू हो गई है! 👋",
          sender: "ai",
          time: "Now",
        },
      ],
    };

    setChats((prevChats) => [...prevChats, newChat]);
    setActiveChat(newId);
  };

  const handleSelectChat = (id) => {
    setActiveChat(id);
  };

  return (
    <div className="app-layout">
      <Sidebar
        chats={chats}
        onNewChat={handleNewChat}
        onSelectChat={handleSelectChat}
        activeChat={activeChat}
      />

      <Routes>
        <Route
          path="/"
          element={
            <ChatPage
              chats={chats}
              activeChat={activeChat}
              isLoading={isLoading}
              handleSend={handleSend}
            />
          }
        />

        <Route path="/login" element={<Login />} />

        <Route path="/register" element={<Register />} />

        <Route path="/profile" element={<Profile />} />

        <Route path="/settings" element={<Settings />} />
      </Routes>
    </div>
  );
}

export default App;
