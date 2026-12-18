​<pre>import makeWASocket, { useMultiFileAuthState, DisconnectReason } from '@whiskeysockets/baileys';
import pino from 'pino';
​const BOT_NUMBER = '254725669299'; // Replace with your WhatsApp number (country code + number, no '+')
​async function startBot() {
const { state, saveCreds } = await useMultiFileAuthState('auth_info');
​const sock = makeWASocket({
auth: state,
logger: pino({ level: 'silent' }),
printQRInTerminal: false,
});
​if (!sock.authState.creds.registered) {
setTimeout(async () => {
const code = await sock.requestPairingCode(BOT_NUMBER);
console.log('Your WhatsApp Pairing Code:', code);
}, 3000);
}
​sock.ev.on('creds.update', saveCreds);
​sock.ev.on('connection.update', ({ connection, lastDisconnect }) => {
if (connection === 'close') {
const shouldReconnect = lastDisconnect?.error?.output?.statusCode !== DisconnectReason.loggedOut;
if (shouldReconnect) startBot();
} else if (connection === 'open') {
console.log('WhatsApp bot connected!');
}
});
​sock.ev.on('messages.upsert', async ({ messages }) => {
const msg = messages[0];
if (!msg.message || msg.key.fromMe) return;
​});
}
​startBot();</pre>
