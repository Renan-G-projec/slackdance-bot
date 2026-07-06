// Ad Maiorem Dei Gloriam!

require("dotenv").config();

const { App } = require("@slack/bolt");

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

(async () => {
    await app.start();
    console.log("Bot is running rn");
})();