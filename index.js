require('dotenv').config();
const { Client, GatewayIntentBits } = require('discord.js');
const axios = require('axios');

const client = new Client({
    intents: [GatewayIntentBits.Guilds, GatewayIntentBits.GuildMessages,GatewayIntentBits.MessageContent]
});

client.on('ready', () => {
    console.log('Bot is ready!');
});




client.on('messageCreate', async msg => {

    async function getMeme(){
        const res = await axios.get('https://memeapi.pythonanywhere.com/');
        return res.data.memes[0].url;
      }

    console.log('Message received:', msg.content);
    switch (msg.content) {
        case "ping":
          msg.reply("Pong!");
          break;
        //starting meme command
        case "!meme":
          msg.channel.send("Here's your meme!"); //the reply to the user command
          const img = await getMeme(); //fetches the URL from the API
          msg.channel.send(img); //sends the image URL to Discord
          break;
       }
});


client.login(process.env.CLIENT_TOKEN);
