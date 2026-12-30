module.exports = {
  name: 'verite',
  async execute(sock, msg, args) {
    const reply = text => sock.sendMessage(msg.key.remoteJid, { text: text + '\n\n— POKORA BOT V1' }, { quoted: msg });
    const a=["Quel est ton plus grand rêve ?","Quelle est ta plus grande peur ?","Quel film revois-tu toujours ?"];
    reply(a[Math.floor(Math.random()*a.length)]);
  }
};
