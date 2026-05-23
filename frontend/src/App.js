import React, { useState } from "react";
import axios from "axios";
import "./App.css";

function App() {

  const [message, setMessage] = useState("");
  const [chat, setChat] = useState([]);

  const sendMessage = async () => {

    if (message.trim() === "") return;

    const userMessage = {
      sender: "user",
      text: message
    };

    setChat((prev) => [...prev, userMessage]);

    try {

      const response = await axios.post(
        "http://localhost:5000/chat",
        {
          message: message
        }
      );

      const botMessage = {
        sender: "bot",
        text: response.data.reply
      };

      setChat((prev) => [...prev, botMessage]);

    } catch (error) {
      console.log(error);
    }

    setMessage("");
  };

  return (
    <div className="app">

      <h1>AI Chatbot</h1>

      <div className="chat-container">

        {chat.map((msg, index) => (
          <div
            key={index}
            className={msg.sender === "user" ? "user" : "bot"}
          >
            {msg.text}
          </div>
        ))}

      </div>

      <div className="input-area">

        <input
          type="text"
          placeholder="Type message..."
          value={message}
          onChange={(e) => setMessage(e.target.value)}
        />

        <button onClick={sendMessage}>
          Send
        </button>

      </div>

    </div>
  );
}

export default App;