# 📚 StudyBuddy Discord Bot

A simple **Discord bot** built with **Node.js** and **Discord.js v14** to help students stay focused and motivated while studying.  
This MVP version supports **text-based commands** with basic study and motivation features.

---

## ✨ Features

- 🏓 `!ping` → Test if the bot is online
- 📚 `!study` → Start a 25-minute Pomodoro study session (notifies you when break time starts)
- 💬 `!motivate` → Get a random motivational quote

---

## 🛠️ Tech Stack

- [Node.js](https://nodejs.org/)
- [Discord.js v14](https://discord.js.org/)
- [dotenv](https://www.npmjs.com/package/dotenv) for environment variables

---

## 🚀 Setup & Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/your-username/studybuddy-bot.git
   cd studybuddy-bot
   ```
2. **Install dependencies**
   ```bash
   npm install
   ```
3. **Create a .env file in the root directory**
   ```env
   DISCORD_TOKEN=your-bot-token
   ```
4. **Run the bot**

   ```bash
   node index.js

   ```

## 📌 Example Usage

In your Discord server, type:

```css
!ping → Bot replies with "Pong! 🏓"
!study → Starts a Pomodoro timer (25 mins)
!motivate → Sends a motivational quote
```
