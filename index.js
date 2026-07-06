// Ad Maiorem Dei Gloriam!

require("dotenv").config();

const { App } = require("@slack/bolt");
const axios = require("axios");

const app = new App({
    token: process.env.SLACK_BOT_TOKEN,
    appToken: process.env.SLACK_APP_TOKEN,
    socketMode: true
})

app.command("/slackdance-bot-ping", async ({command, ack, respond}) => {
    const startTime = Date.now();
    await ack();
    const latencyTime = Date.now() - startTime;
    await respond({text: `Pong! Like a star in the skies.\n Latency: ${latencyTime}ms.`});
});

app.command("/slackdance-bot-help", async ({command, ack, respond}) => {
    await ack();
    await respond({
        text: `Available commands:\n/slackdance-bot-ping -> Shows how fast the bot is responding.\n/slackdance-bot-help -> Displays this message`
    });
});

app.command("/slackdance-bot-getrandomproject", async ({command, ack, respond}) => {
    const randomProj = Number.parseInt(Math.random() * 20000);
    await ack();
    const response = await axios.get(`https://stardance-api.ultimatecraw.xyz/projects/${randomProj}`);
    await respond({
        text: `Project Number ${response.data.id} - ${response.data.title} (${response.data.author})\nNumber of devlogs: ${response.data.devlogs}\nHours logged: ${response.data.hours}`
    })
});

(async () => {
    await app.start();
    console.log("Bot is running rn");
})();