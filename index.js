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

app.command("/slackdance-bot-help", async ({command, ack, respond}) => {
    await ack();
    await respond({
        text: `Available commands:
        /slackdance-bot-ping -> Shows how fast the bot is responding.
        /slackdance-bot-help -> Displays this message`
    });
});

(async () => {
    await app.start();
    console.log("Bot is running rn");
})();