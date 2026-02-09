const mineflayer = require('mineflayer');

let bot = null;

function startBot(config, log) {
  if (bot) {
    log('⚠️ Bot already running!');
    return;
  }

  log(`🔌 Starting bot on ${config.host}:${config.port} as ${config.username}`);

  bot = mineflayer.createBot({
    host: config.host,
    port: config.port,
    username: config.username,
    version: config.version || false
  });

  bot.on('login', () => {
    log('✅ Bot logged in!');
  });

  bot.on('end', () => {
    log('❌ Bot disconnected');
    bot = null;
  });

  bot.on('error', err => {
    log('⚠️ ' + err.message);
  });

  // AFK action every 2 minutes
  bot.afkInterval = setInterval(() => {
    if (!bot) return;
    log('🔁 Performing AFK action');

    bot.setControlState('jump', true);
    setTimeout(() => bot.setControlState('jump', false), 300);

    bot.setControlState('sneak', true);
    setTimeout(() => bot.setControlState('sneak', false), 300);

  }, 120000);
}

function stopBot() {
  if (bot) {
    clearInterval(bot.afkInterval);
    bot.quit('Stopped by user');
    bot = null;
  }
}

module.exports = { startBot, stopBot };
