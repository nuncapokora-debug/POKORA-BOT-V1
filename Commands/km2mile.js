module.exports = {
  name: 'km2mile',
  async execute(sock, msg, args) {
    const reply = text => sock.sendMessage(msg.key.remoteJid, { text: text + '\n\n— POKORA BOT V1' }, { quoted: msg });
    const x=Number((args[0]||'').replace(',','.'));
    if(!args[0]||!Number.isFinite(x)) return reply('Donne un nombre.');
    reply(x+' km = '+(x*0.621371192237334)+' mile');
  }
};
