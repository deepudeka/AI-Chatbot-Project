const express = require("express");
const cors = require("cors");
require("dotenv").config();

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("Chatbot Backend Running Successfully");
});

// CHATBOT API
app.post("/chat", (req, res) => {

  const userMessage = req.body.message;

  console.log("User Message:", userMessage);

  // Simple bot reply
  const botReply = `You said: ${userMessage}`;

  res.json({
    reply: botReply
  });

});

const PORT = 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});