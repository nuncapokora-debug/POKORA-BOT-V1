module.exports = {
  name: 'animal',
  async execute(sock, msg, args) {
    const reply = text => sock.sendMessage(msg.key.remoteJid, { text: text + '\n\n— POKORA BOT V1' }, { quoted: msg });
    const a=["Chat","Chien","Lion","Panda","Aigle"];
    reply(a[Math.floor(Math.random()*a.length)]);
  }
};
