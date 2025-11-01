import express from "express";
import bodyParser from "body-parser";
import dotenv from "dotenv";
import { GoogleGenAI } from "@google/genai";
import path from "path";
import { fileURLToPath } from "url";

dotenv.config();

const app = express();
const port = process.env.PORT || 5000;

// Path helpers
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Middleware
app.use(bodyParser.json());
app.use(express.static(path.join(__dirname, "public")));

// Initialize Google Gemini client
const ai = new GoogleGenAI(process.env.GEMINI_API_KEY);

app.post("/api/chat", async (req, res) => {
  const { message } = req.body;

  if (!message || message.trim() === "") {
    return res.status(400).json({ reply: "⚠️ Please provide a message" });
  }

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash", // Change if you want a different model
      contents: message,
    });

    res.json({ reply: response.text });
  } catch (err) {
    console.error("Gemini API Error:", err);
    res.status(500).json({ reply: "⚠️ Error connecting to Google Gemini API" });
  }
});

// Serve index.html at root
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "index.html"));
});

app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});
