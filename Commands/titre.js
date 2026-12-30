module.exports = {
  name: 'titre',
  async execute(sock, msg, args) {
    const reply = text => sock.sendMessage(msg.key.remoteJid, { text: text + '\n\n— POKORA BOT V1' }, { quoted: msg });
    const t=args.join(' ');
    if(!t) return reply('Ecris un texte.');
    reply(t.replace(/(^|\s)\S/g,c=>c.toUpperCase()));
  }
};
