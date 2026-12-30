module.exports = {
  name: 'traduire',
  async execute(sock, msg, args) {
    const reply = text => sock.sendMessage(msg.key.remoteJid, { text: text + '\n\n— POKORA BOT V1' }, { quoted: msg });
    const t = args.join(' ');
    if (!t) return reply('Écris : .traduire ton texte');
    const key = process.env.ANTHROPIC_API_KEY;
    if (!key) return reply('Clé API manquante.');
    try {
      const r = await fetch('https://api.anthropic.com/v1/messages', {
        method: 'POST',
        headers: { 'content-type': 'application/json', 'x-api-key': key, 'anthropic-version': '2023-06-01' },
        body: JSON.stringify({ model: 'claude-haiku-5-5', max_tokens: 800, system: "Traduis en français, ou en anglais si le texte est déjà en français.", messages: [{ role: 'user', content: t }] })
      });
      const d = await r.json();
      if (!r.ok) throw new Error(d.error?.message);
      await reply(d.content.filter(b => b.type === 'text').map(b => b.text).join(''));
    } catch (e) {
      console.error(e);
      await reply('L’IA ne répond pas pour le moment.');
    }
  }
};
