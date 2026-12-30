module.exports = {
  name: 'couleur',
  async execute(sock, msg, args) {
    const reply = text => sock.sendMessage(msg.key.remoteJid, { text: text + '\n\n— POKORA BOT V1' }, { quoted: msg });
    const a=["Rouge","Bleu","Vert","Jaune","Violet"];
    reply(a[Math.floor(Math.random()*a.length)]);
  }
};
