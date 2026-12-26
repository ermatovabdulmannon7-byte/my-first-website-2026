require("dotenv").config();
const express = require("express");
const cors = require("cors");

const app = express();

const PORT = 3000;
const BOT_TOKEN = process.env.TELEGRAM_BOT_TOKEN;
const CHAT_ID = process.env.TELEGRAM_CHAT_ID;
app.use(cors());
app.use(express.json());
// Asosiy server manzili
app.get("/", (req, res) => {
    res.send("Salom! Mening birinchi Backend serverim ishlayapti!");
});
// JSON ma'lumotlarni qabul qilish
async function sendTelegram(text) {
    const url = `https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`;

    const response = await fetch(url, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            chat_id: CHAT_ID,
            text: text
        })
    });

    return await response.json();
}

app.post("/contact", async (req, res) => 
{

    const { name, phone, message } = req.body;

    console.log("Yangi mijoz!");
    console.log("Ism:", name);
    console.log("Telefon:", phone);
    console.log("Xabar:", message);
const telegramText = `
🆕 Yangi mijoz!
👤 Ism: ${name}
📞 Telefon: ${phone}
💬 Xabar: ${message}
`;

await sendTelegram(telegramText);
console.log("Telegram javobi boshlandi");
res.json({
        success: true,
        message: "Xabaringiz serverga yetib keldi!"
    });

});
app.listen(PORT, () => {
    console.log(`Server http://localhost:${PORT} da ishlayapti`);
});