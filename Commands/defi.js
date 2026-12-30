module.exports = {
  name: 'defi',
  async execute(sock, msg, args) {
    const reply = text => sock.sendMessage(msg.key.remoteJid, { text: text + '\n\n— POKORA BOT V1' }, { quoted: msg });
    const a=["Envoie un vocal en chantant","Fais un compliment à quelqu’un","Écris sans la lettre E pendant 5 minutes"];
    reply(a[Math.floor(Math.random()*a.length)]);
  }
};
