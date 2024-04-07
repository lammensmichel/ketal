const express = require('express');
const http = require('http');
const socketIo = require('socket.io');
const cors = require('cors');

const app = express();
const allowedOrigins = [
  'http://localhost:3000', // serveur Node.js
  'http://localhost:4200', // app angular
  'http://localhost:4211', // docker
  'http://ketal.paquet.fun',
  'https://ketal.paquet.fun',
  'http://www.ketal.paquet.fun',
  'https://www.ketal.paquet.fun',
  'http://79.137.35.181',
  'https://79.137.35.181'
];
app.use(cors({
  methods: 'GET,HEAD,PUT,PATCH,POST,DELETE',
  credentials: true,
  origin: function (origin, callback) {
    if (!origin || allowedOrigins.includes(origin)) {
      callback(null, true);
    } else {
      callback(new Error('Not allowed by CORS'));
    }
  }
}));
const server = http.createServer(app);
// Passer les options CORS à l'initialisation de Socket.IO
const socketIoOptions = {
  cors: {
    origin: allowedOrigins,
    methods: ['GET', 'POST'],
  }
};

// Initialisez Socket.IO avec les options
const io = socketIo(server, socketIoOptions);


let games = [];

io.on('connection', (socket) => {
  socket.emit('game', games);

  socket.on('delete-game', (gameDeleted) => {
    console.log('delete-game', gameDeleted);
    games = games.filter((game) => game.id !== gameDeleted.id);
    io.emit('game', games);
  });

  socket.on('create-game', (game) => {
    console.log('create-game', game);
    games[game.id] = game;
    io.emit('game', game);
  });

  socket.on('update-game', (game) => {
    console.log('update game', game);
    games[game.id] = game;
    io.emit('game', game);
  });


  socket.on('join-game', (gameID) => {
    console.log('join-game', gameID);
    // Vérifiez si le salon existe
    const game = games[gameID];
    if (game) {
      socket.emit('game-joined', game);
    } else {
      socket.emit('game-not-found', game);
    }
  });

});

server.listen(3000, () => {
  console.log(`Serveur en cours d'exécution sur le port 3000`);
});
