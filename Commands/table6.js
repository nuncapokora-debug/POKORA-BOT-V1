module.exports = {
  name: 'table6',
  async execute(sock, msg, args) {
    const reply = text => sock.sendMessage(msg.key.remoteJid, { text: text + '\n\n— POKORA BOT V1' }, { quoted: msg });
    reply(Array.from({length:10},(_,k)=>'6 x '+(k+1)+' = '+6*(k+1)).join('\n'));
  }
};
