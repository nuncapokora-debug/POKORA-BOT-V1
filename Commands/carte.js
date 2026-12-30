module.exports = {
  name: 'carte',
  async execute(sock, msg, args) {
    const reply = text => sock.sendMessage(msg.key.remoteJid, { text: text + '\n\n— POKORA BOT V1' }, { quoted: msg });
    const a=["As","Roi","Dame","Valet","10"];
    reply(a[Math.floor(Math.random()*a.length)]);
  }
};
