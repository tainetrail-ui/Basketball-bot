require("dotenv").config();
const { Client, GatewayIntentBits } = require("discord.js");
const fetch = (...args) => import('node-fetch').then(({default: fetch}) => fetch(...args));

const client = new Client({
  intents: [GatewayIntentBits.Guilds]
});

const CHANNEL_ID = process.env.CHANNEL_ID;

/* 🏀 NBA SCHEDULE */
async function postSchedule() {
  const channel = await client.channels.fetch(CHANNEL_ID);

  const res = await fetch("https://www.balldontlie.io/api/v1/games?per_page=5");
  const data = await res.json();

  let msg = "🏀 NBA SCHEDULE DROP 🏀\n\n";

  data.data.forEach(g => {
    msg += `${g.home_team.full_name} vs ${g.visitor_team.full_name}\n`;
  });

  channel.send(msg);
}

/* 😂 MEMES */
async function postMeme() {
  const channel = await client.channels.fetch(CHANNEL_ID);

  const res = await fetch("https://meme-api.com/gimme/nbamemes");
  const data = await res.json();

  channel.send({
    content: "😂 NBA MEME DROP",
    embeds: [{ image: { url: data.url } }]
  });
}

/* ⚡ LOOP */
function start() {
  setInterval(postSchedule, 1000 * 60 * 60 * 12);
  setInterval(postMeme, 1000 * 60 * 60 * 3);
}

client.once("ready", () => {
  console.log("NBA BOT ONLINE 🔥");
  start();
  postSchedule();
  postMeme();
});

client.login(process.env.DISCORD_TOKEN);
