module.exports = {
  name: 'de20',
  async execute(sock, msg, args) {
    const reply = text => sock.sendMessage(msg.key.remoteJid, { text: text + '\n\n— POKORA BOT V1' }, { quoted: msg });
    reply(String(1+Math.floor(Math.random()*20)));
  }
};
