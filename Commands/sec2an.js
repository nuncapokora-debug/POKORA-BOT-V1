module.exports = {
  name: 'sec2an',
  async execute(sock, msg, args) {
    const reply = text => sock.sendMessage(msg.key.remoteJid, { text: text + '\n\n— POKORA BOT V1' }, { quoted: msg });
    const x=Number((args[0]||'').replace(',','.'));
    if(!args[0]||!Number.isFinite(x)) return reply('Donne un nombre.');
    reply(x+' sec = '+(x*3.1709791983764586e-8)+' an');
  }
};
