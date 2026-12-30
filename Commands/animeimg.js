module.exports = {
  name: 'animeimg',
  async execute(sock, msg, args) {
    const chat = msg.key.remoteJid;
    const types = ['neko', 'waifu', 'husbando', 'kitsune'];
    const type = types.includes(args[0]) ? args[0] : 'neko';
    try {
      const r = await fetch('https://nekos.best/api/v2/' + type, { headers: { 'User-Agent': 'POKORA-BOT-V1' } });
      if (!r.ok) throw new Error('HTTP ' + r.status);
      const img = (await r.json()).results[0];
      const caption = 'Artiste : ' + (img.artist_name || 'inconnu') + '\n— POKORA BOT V1';
      await sock.sendMessage(chat, { image: { url: img.url }, caption }, { quoted: msg });
    } catch (e) {
      console.error(e);
      await sock.sendMessage(chat, { text: 'Image indisponible pour le moment.' }, { quoted: msg });
    }
  }
};
