import React, { useState, useEffect } from 'react';
import io from 'socket.io-client';
import { register, login, createChannel, fetchChannels } from './services/api';

// Initialize Socket.io client once
const socket = io('http://localhost:5000');

function App() {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState('');
  const [channels, setChannels] = useState([]);
  const [selectedChannel, setSelectedChannel] = useState(null);
  const [newChannelName, setNewChannelName] = useState('');
  const [message, setMessage] = useState('');
  const [messages, setMessages] = useState([]);

  useEffect(() => {
    // Listen for incoming messages
    socket.on('receiveMessage', (msg) => {
      setMessages((prev) => [...prev, msg]);
    });
    return () => {
      socket.off('receiveMessage');
    };
  }, []);

  // Prompt user for registration
  const handleRegister = async () => {
    const username = window.prompt('Username:');
    const email = window.prompt('Email:');
    const password = window.prompt('Password:');
    if (!username || !email || !password) return;
    try {
      const { data } = await register({ username, email, password });
      setUser(data.user);
      setToken(data.token);
      // Load channels after registration
      const channelsRes = await fetchChannels(data.token);
      setChannels(channelsRes.data);
    } catch (err) {
      alert(err.response?.data?.message || 'Error registering');
    }
  };

  // Prompt user for login
  const handleLogin = async () => {
    const email = window.prompt('Email:');
    const password = window.prompt('Password:');
    if (!email || !password) return;
    try {
      const { data } = await login({ email, password });
      setUser(data.user);
      setToken(data.token);
      const channelsRes = await fetchChannels(data.token);
      setChannels(channelsRes.data);
    } catch (err) {
      alert(err.response?.data?.message || 'Error logging in');
    }
  };

  // Create a new channel
  const handleCreateChannel = async () => {
    if (!newChannelName.trim()) return;
    try {
      const { data } = await createChannel({ name: newChannelName.trim() }, token);
      setChannels((prev) => [...prev, data]);
      setNewChannelName('');
    } catch (err) {
      alert(err.response?.data?.message || 'Error creating channel');
    }
  };

  // Select a channel to view messages
  const selectChannel = (channel) => {
    setSelectedChannel(channel);
    setMessages(channel.messages);
    // Join Socket.io room for this channel
    socket.emit('joinChannel', { channelId: channel._id });
  };

  // Send a message
  const sendMessage = () => {
    if (!message.trim() || !selectedChannel) return;
    socket.emit('sendMessage', {
      channelId: selectedChannel._id,
      userId: user.id,
      content: message.trim(),
    });
    setMessage('');
  };

  return (
    <div style={{ fontFamily: 'Arial, sans-serif' }}>
      {!user ? (
        <div style={{ textAlign: 'center', marginTop: '100px' }}>
          <h2>Welcome to Discord Clone</h2>
          <p>Please register or log in to continue.</p>
          <button onClick={handleRegister} style={{ margin: '0 10px' }}>Register</button>
          <button onClick={handleLogin} style={{ margin: '0 10px' }}>Login</button>
        </div>
      ) : (
        <div style={{ display: 'flex', height: '100vh' }}>
          {/* Channel list */}
          <div style={{ width: '25%', borderRight: '1px solid #ddd', padding: '10px' }}>
            <h3>Channels</h3>
            <ul style={{ listStyle: 'none', paddingLeft: 0 }}>
              {channels.map((channel) => (
                <li
                  key={channel._id}
                  onClick={() => selectChannel(channel)}
                  style={{
                    padding: '5px 0',
                    cursor: 'pointer',
                    fontWeight: selectedChannel && selectedChannel._id === channel._id ? 'bold' : 'normal',
                  }}
                >
                  {channel.name}
                </li>
              ))}
            </ul>
            <div style={{ marginTop: '20px' }}>
              <input
                type="text"
                value={newChannelName}
                onChange={(e) => setNewChannelName(e.target.value)}
                placeholder="New channel name"
                style={{ width: '100%', padding: '5px' }}
              />
              <button onClick={handleCreateChannel} style={{ width: '100%', marginTop: '5px' }}>Create Channel</button>
            </div>
          </div>
          {/* Chat window */}
          <div style={{ flex: 1, padding: '10px' }}>
            {selectedChannel ? (
              <>
                <h3>{selectedChannel.name}</h3>
                <div style={{ height: '70vh', overflowY: 'scroll', border: '1px solid #ddd', padding: '5px', marginBottom: '10px' }}>
                  {messages.map((msg, index) => (
                    <div key={index} style={{ marginBottom: '5px' }}>
                      <strong>{msg.sender}</strong>: {msg.content}
                    </div>
                  ))}
                </div>
                <div style={{ display: 'flex' }}>
                  <input
                    type="text"
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    onKeyDown={(e) => { if (e.key === 'Enter') sendMessage(); }}
                    placeholder="Type a message"
                    style={{ flex: 1, padding: '5px' }}
                  />
                  <button onClick={sendMessage} style={{ marginLeft: '5px' }}>Send</button>
                </div>
              </>
            ) : (
              <p>Select a channel to start chatting</p>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export default App;