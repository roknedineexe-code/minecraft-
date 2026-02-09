const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const { startBot, stopBot } = require('./bot');

const app = express();
const server = http.createServer(app);
const io = new Server(server);

app.use(express.static('public'));

io.on('connection', socket => {
  socket.emit('log', '🟢 Web connected!');

  socket.on('start', config => {
    startBot(config, msg => {
      socket.emit('log', msg);
    });
  });

  socket.on('stop', () => {
    stopBot();
    socket.emit('log', '🛑 Bot stopped');
  });
});

const PORT = process.env.PORT || 3000;
server.listen(PORT, () => {
  console.log(`🌍 Control panel running on port ${PORT}`);
});
