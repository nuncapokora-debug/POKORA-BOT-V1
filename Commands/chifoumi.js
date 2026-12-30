module.exports = {
  name: 'chifoumi',
  async execute(sock, msg, args) {
    const reply = text => sock.sendMessage(msg.key.remoteJid, { text: text + '\n\n— POKORA BOT V1' }, { quoted: msg });
    const a=["Pierre","Feuille","Ciseaux"];
    reply(a[Math.floor(Math.random()*a.length)]);
  }
};
