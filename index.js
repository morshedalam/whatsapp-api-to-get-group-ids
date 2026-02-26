const { Client } = require('whatsapp-web.js');
const qrcode = require('qrcode-terminal');

const client = new Client();

client.on('qr', qr => {
    qrcode.generate(qr, { small: true });
});

client.on('ready', async () => {
    console.log('Client is ready!');

    const chats = await client.getChats();
    chats.filter(c => c.isGroup).forEach(c => {
        console.log('Group Name:', c.name);
        console.log('Group ID:', c.id._serialized);
    });
});

client.initialize();
