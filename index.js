require('dotenv').config();
const TelegramBot = require('node-telegram-bot-api');

const bot = new TelegramBot(process.env.BOT_TOKEN, { polling: true });

// 🔐 ADMIN
const ADMIN_ID = 8550259849; // 👈 TU ID

// 🗂️ Base en memoria
const usuarios = {};

// 🧠 Funciones
function tieneToken(userId) {
    return usuarios[userId] && usuarios[userId].length > 0;
}

function agregarToken(userId, token) {
    if (!usuarios[userId]) {
        usuarios[userId] = [];
    }
    usuarios[userId].push(token);
}

// /start
bot.onText(/\/start/, (msg) => {
    bot.sendMessage(msg.chat.id, `
👋 Bienvenido al sistema

🆔 Tu ID: ${msg.from.id}

Usá /comandos
    `);
});

// /comandos (LISTA COMO TU IMAGEN)
bot.onText(/\/comandos/, (msg) => {
    bot.sendMessage(msg.chat.id, `
📜 OPCIONES DISPONIBLES:

➡️ /foto - Obtener foto documento
➡️ /renaper - Obtener datos Renaper
➡️ /vehiculos - Titulares de vehículos
➡️ /telefonos - Teléfonos y titulares
➡️ /mails - Mails
➡️ /familia - Familiares por DNI
➡️ /crediticia - Información crediticia
➡️ /busqueda - Búsqueda DNI/CUIT
➡️ /medicos - Informes médicos
➡️ /domicilio - Domicilios
➡️ /agip - Datos AGIP
➡️ /riesgo - Riesgo online
➡️ /dnrpa - Datos DNRPA

🔐 TOKENS:
/addtoken ID TOKEN
/tokens - Ver tus tokens
    `);
});


// 🔐 AGREGAR TOKEN (ADMIN)
bot.onText(/\/addtoken (.+) (.+)/, (msg, match) => {
    if (msg.from.id !== ADMIN_ID) {
        return bot.sendMessage(msg.chat.id, '⛔ No sos admin');
    }

    const userId = match[1];
    const token = match[2];

    agregarToken(userId, token);

    bot.sendMessage(msg.chat.id, `✅ Token agregado a ${userId}`);
});


// 🔐 VER TOKENS
bot.onText(/\/tokens/, (msg) => {
    const userId = msg.from.id;

    if (!usuarios[userId]) {
        return bot.sendMessage(msg.chat.id, `
🔐 No tenés tokens asignados
        `);
    }

    const lista = usuarios[userId]
        .map((t, i) => `${i + 1}. ${t}`)
        .join('\n');

    bot.sendMessage(msg.chat.id, `
🔐 TUS TOKENS:

Cantidad: ${usuarios[userId].length}

${lista}
    `);
});


// 🔎 COMANDOS SIMULADOS

function comandoProtegido(nombre) {
    bot.onText(new RegExp(`\\/${nombre}`), (msg) => {

        if (!tieneToken(msg.from.id)) {
            return bot.sendMessage(msg.chat.id, '🔐 Necesitás token');
        }

        bot.sendMessage(msg.chat.id, `
🔎 ${nombre.toUpperCase()}

⚠️ Función simulada
(Esperando integración con API)
        `);
    });
}

// Lista de comandos
[
    'foto',
    'renaper',
    'vehiculos',
    'telefonos',
    'mails',
    'familia',
    'crediticia',
    'busqueda',
    'medicos',
    'domicilio',
    'agip',
    'riesgo',
    'dnrpa'
].forEach(comandoProtegido);


// default
bot.on('message', (msg) => {
    if (msg.text.startsWith('/')) return;

    bot.sendMessage(msg.chat.id, 'Usá /comandos');
});

console.log('🤖 Bot PRO con sistema de tokens y comandos');