import express from "express";
import cors from "cors";

const app = express()
const port = 3000;

app.use(cors({
    origin: "http://127.0.0.1:5500"
}))

app.use(express.json())

app.post("/api/chat", (req, res) => {
    const { message } = req.body;

    console.log("Client said:", message)
    
    let reply = ""

    const messages = message.toLowerCase()
    if(messages == "hi") {
        reply = "hello"
    } else if (messages == "hello") {
        reply = "hi"
    } else {
        reply = "arianne"
    }

    res.json({
        reply: reply,
        id: 20,
        name: "Arianne"
    })
})

app.listen(port, () => {
    console.log("Server running on http://localhost:3000")
})