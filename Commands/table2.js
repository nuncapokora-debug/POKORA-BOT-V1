module.exports = {
  name: 'table2',
  async execute(sock, msg, args) {
    const reply = text => sock.sendMessage(msg.key.remoteJid, { text: text + '\n\n— POKORA BOT V1' }, { quoted: msg });
    reply(Array.from({length:10},(_,k)=>'2 x '+(k+1)+' = '+2*(k+1)).join('\n'));
  }
};
