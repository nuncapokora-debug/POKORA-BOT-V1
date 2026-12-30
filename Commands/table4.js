module.exports = {
  name: 'table4',
  async execute(sock, msg, args) {
    const reply = text => sock.sendMessage(msg.key.remoteJid, { text: text + '\n\n— POKORA BOT V1' }, { quoted: msg });
    reply(Array.from({length:10},(_,k)=>'4 x '+(k+1)+' = '+4*(k+1)).join('\n'));
  }
};
