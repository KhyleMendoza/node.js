let sendBtn = document.getElementById("send")
let input = document.getElementById("message")
let name = document.getElementById("name")

sendBtn.addEventListener("click", async ()=> {
    const message = input.value
    const res = await fetch("http://localhost:3000/api/chat", {
        method: "POST",
        headers: {
            "Content-type": "application/json"
        },
        body: JSON.stringify({
            message: message,
        })
    })
    const data = await res.json()
    console.log(data)
    console.log(data.reply)
    console.log(data.id)
    console.log(data.name)
})