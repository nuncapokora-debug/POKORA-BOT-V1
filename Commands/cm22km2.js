module.exports = {
  name: 'cm22km2',
  async execute(sock, msg, args) {
    const reply = text => sock.sendMessage(msg.key.remoteJid, { text: text + '\n\n— POKORA BOT V1' }, { quoted: msg });
    const x=Number((args[0]||'').replace(',','.'));
    if(!args[0]||!Number.isFinite(x)) return reply('Donne un nombre.');
    reply(x+' cm2 = '+(x*1e-10)+' km2');
  }
};
