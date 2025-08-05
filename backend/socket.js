const Channel = require('./models/Channel');

/**
 * Configure Socket.io for real‑time messaging.
 * @param {import('socket.io').Server} io
 */
function socketSetup(io) {
  io.on('connection', (socket) => {
    console.log('User connected', socket.id);

    // Join a channel room
    socket.on('joinChannel', ({ channelId }) => {
      if (channelId) {
        socket.join(channelId);
      }
    });

    // Handle sending of messages
    socket.on('sendMessage', async ({ channelId, userId, content }) => {
      if (!channelId || !userId || !content) return;
      try {
        const channel = await Channel.findById(channelId);
        if (!channel) return;
        const newMessage = { sender: userId, content, timestamp: new Date() };
        channel.messages.push(newMessage);
        await channel.save();
        io.to(channelId).emit('receiveMessage', newMessage);
      } catch (err) {
        console.error('Error sending message:', err);
      }
    });

    socket.on('disconnect', () => {
      console.log('User disconnected', socket.id);
    });
  });
}

module.exports = { socketSetup };