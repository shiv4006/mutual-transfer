require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());


const PORT = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGO_URI;

mongoose.connect(MONGO_URI)
  .then(() => console.log('MongoDB connected'))
  .catch(err => console.error('MongoDB connection error:', err));

// Routes
app.use('/api/auth', require('./routes/auth'));
app.use('/api/transfer-requests', require('./routes/transferRequest'));

app.get('/', (req, res) => {
  res.send('MERN backend running');
});


const server = app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

// Socket.IO setup
const { Server } = require('socket.io');
const Message = require('./models/Message');
const io = new Server(server, {
  cors: {
    origin: '*',
    methods: ['GET', 'POST']
  }
});

io.on('connection', (socket) => {
  // Join chat room for a transfer request
  socket.on('join', ({ chatId }) => {
    socket.join(chatId);
  });

  // Send message
  socket.on('message', async (msg) => {
    const { chatId, from, to, text } = msg;
    // Validate from and to as ObjectId
    if (!from || !to || !require('mongoose').Types.ObjectId.isValid(from) || !require('mongoose').Types.ObjectId.isValid(to)) {
      // Optionally emit an error event here
      return;
    }
    const message = await Message.create({ chatId, from, to, text });
    io.to(chatId).emit('message', { ...message.toObject(), from });
    io.to(to).emit('notification', { chatId, text, from });
  });

  // Join personal room for notifications
  socket.on('joinUser', (userId) => {
    socket.join(userId);
  });
});
