require("dotenv").config();
const { Client, GatewayIntentBits } = require("discord.js");

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent,
  ],
});

client.once("ready", () => {
  console.log(`✅ Logged in as ${client.user.tag}`);
});

client.on("messageCreate", (message) => {
  if (message.author.bot) return;

  if (message.content === "!ping") {
    message.reply("Pong! 🏓");
  }

  if (message.content === "!study") {
    message.reply("📚 Time to study! Starting a 25-minute Pomodoro timer ⏳");
    setTimeout(() => {
      message.reply(
        "⏰ Break time! You studied for 25 minutes. Take 5 mins off 😌"
      );
    }, 25 * 60 * 1000); // 25 mins
  }

  if (message.content === "!motivate") {
    const quotes = [
      "Keep going, you’re doing amazing! 🚀",
      "Small progress is still progress 🌱",
      "Focus on progress, not perfection 💡",
    ];
    const random = quotes[Math.floor(Math.random() * quotes.length)];
    message.reply(random);
  }
});

client.login(process.env.DISCORD_TOKEN);
