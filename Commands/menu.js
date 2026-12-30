const fs = require('fs');
const { current } = require('./theme.js');
module.exports = {
  name: 'menu',
  async execute(sock, msg) {
    const [, titre, puce, fin] = current();
    const list = fs.readdirSync(__dirname).filter(f => f.endsWith('.js')).map(f => puce + '.' + f.slice(0, -3)).join('\n');
    await sock.sendMessage(msg.key.remoteJid, { text: titre + '\n\n' + list + '\n\n' + fin }, { quoted: msg });
  }
};
