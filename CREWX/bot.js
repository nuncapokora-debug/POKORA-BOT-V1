const TelegramBot = require('node-telegram-bot-api');
const fs = require('fs');
const path = require('path');
const config = require('./config');

if (!config.BOT_TOKEN || config.BOT_TOKEN === 'COLLE_TON_TOKEN_ICI') {
  console.error('CREWX : ajoute le token BotFather dans config.js');
  process.exit(1);
}

const bot = new TelegramBot(config.BOT_TOKEN, { polling: true });
const dir = path.join(__dirname, 'files');

bot.onText(/\/start/, msg =>
  bot.sendMessage(msg.chat.id,
    '👑 CREWX BOT\\nCréé par Pokora Nunca\\n\\nTape /files pour recevoir les fichiers disponibles.')
);

bot.onText(/\/files/, async msg => {
  const names = fs.readdirSync(dir).filter(n => fs.statSync(path.join(dir, n)).isFile());
  if (!names.length) return bot.sendMessage(msg.chat.id, 'Aucun fichier disponible pour le moment.');
  await bot.sendMessage(msg.chat.id, '📁 Fichiers CREWX — par Pokora Nunca');
  for (const name of names) {
    await bot.sendDocument(msg.chat.id, path.join(dir, name), {
      caption: `CREWX • ${name}\\nCréateur : Pokora Nunca`
    });
  }
});

bot.on('polling_error', err => console.error('Erreur Telegram:', err.message));
console.log('CREWX BOT — par Pokora Nunca — démarré.');
