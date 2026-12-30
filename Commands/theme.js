const fs = require('fs');
const path = require('path');
const file = path.join(__dirname, '..', 'theme.json');
// [nom, titre, début de ligne, fin du menu]
const themes = [
  ['classique', '*POKORA BOT V1*', '• ', '—'],
  ['feu', '🔥 *POKORA BOT V1* 🔥', '🔥 ', '🔥🔥🔥'],
  ['ocean', '🌊 *POKORA BOT V1* 🌊', '🐬 ', '🌊🌊🌊'],
  ['royal', '👑 *POKORA BOT V1* 👑', '⚜️ ', '👑👑👑'],
  ['nature', '🌿 *POKORA BOT V1* 🌿', '🍃 ', '🌳🌳🌳'],
  ['espace', '🚀 *POKORA BOT V1* 🚀', '⭐ ', '🌌🌌🌌'],
  ['amour', '💖 *POKORA BOT V1* 💖', '❤️ ', '💕💕💕'],
  ['gamer', '🎮 *POKORA BOT V1* 🎮', '🕹️ ', 'GAME ON'],
  ['cadre', '╔═══ POKORA BOT V1 ═══', '║ ', '╚═══════════════'],
  ['dark', '🖤 *POKORA BOT V1* 🖤', '☠️ ', '🦇🦇🦇'],
  ['sakura', '🌸 *POKORA BOT V1* 🌸', '🌸 ', '🌸🌸🌸'],
  ['ninja', '🥷 *POKORA BOT V1* 🥷', '🥷 ', '🍥🍥🍥'],
  ['samourai', '⚔️ *POKORA BOT V1* ⚔️', '⚔️ ', '🏯🏯🏯'],
  ['pirate', '🏴‍☠️ *POKORA BOT V1* 🏴‍☠️', '🏴‍☠️ ', '⛵⛵⛵'],
  ['magie', '🔮 *POKORA BOT V1* 🔮', '🔮 ', '✨✨✨']
];

function current() {
  try { return themes[JSON.parse(fs.readFileSync(file)).theme] || themes[0]; }
  catch { return themes[0]; }
}

module.exports = {
  name: 'theme',
  current,
  async execute(sock, msg, args) {
    const reply = text => sock.sendMessage(msg.key.remoteJid, { text }, { quoted: msg });
    const n = Number(args[0]);
    if (!Number.isInteger(n) || n < 1 || n > themes.length) {
      return reply('*Liste des thèmes*\n\n' + themes.map((t, i) => (i + 1) + '. ' + t[0]).join('\n') + '\n\nPour changer : .theme 2');
    }
    fs.writeFileSync(file, JSON.stringify({ theme: n - 1 }));
    return reply('Thème activé : ' + themes[n - 1][0] + '\nTape .menu');
  }
};
