module.exports = {
  name: 'alterne',
  async execute(sock, msg, args) {
    const reply = text => sock.sendMessage(msg.key.remoteJid, { text: text + '\n\n— POKORA BOT V1' }, { quoted: msg });
    const t=args.join(' ');
    if(!t) return reply('Ecris un texte.');
    reply([...t].map((c,i)=>i%2?c.toUpperCase():c.toLowerCase()).join(''));
  }
};
