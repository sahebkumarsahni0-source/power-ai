import express from "express"
import cors from "cors"
import dotenv from "dotenv"
import { GoogleGenAI } from "@google/genai"

dotenv.config()

const app = express()

app.use(cors())
app.use(express.json())

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
})

app.get("/", (req, res) => {
  res.json({
    message: "Gemini AI server is running 🚀",
  })
})

app.post("/api/chat", async (req, res) => {
  try {
    const { message } = req.body

    if (!message) {
      return res.status(400).json({
        error: "Message is required",
      })
    }

    console.log("User:", message)

    const response = await ai.models.generateContent({
     model: "gemini-3.5-flash",
      contents: message,
    })

    const reply = response.text

    console.log("Gemini:", reply)

    res.json({
      reply,
    })
  } catch (error) {
    console.error("===== GEMINI ERROR =====")
    console.error(error)
    console.error("========================")

    res.status(500).json({
      error: error.message || "Gemini response failed",
    })
  }
})

const PORT = 5000

app.listen(PORT, () => {
  console.log(`Gemini AI server running on http://localhost:${PORT}`)
})