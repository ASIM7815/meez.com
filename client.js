// Initialize Socket.io connection
window.socket = io('http://localhost:3000');
window.currentUser = 'YourName';
window.currentChat = null;

const socket = window.socket;
const currentUser = window.currentUser;

// Connect to server
socket.emit('join', currentUser);

// Receive messages
socket.on('newMessage', (message) => {
  displayMessage(message);
});

// User status updates
socket.on('userStatus', (data) => {
  console.log(`${data.username} is ${data.online ? 'online' : 'offline'}`);
});

// Load chat history
async function loadMessages(chatId) {
  try {
    const response = await fetch(`http://localhost:3000/api/messages/${chatId}`);
    const messages = await response.json();
    const messagesArea = document.querySelector('.messages-area');
    if (messagesArea) {
      messagesArea.innerHTML = '<div class="date-divider"><span>Today</span></div>';
    }
    messages.forEach(displayMessage);
  } catch (err) {
    console.log('Server not connected');
  }
}

function displayMessage(message) {
  const messagesArea = document.querySelector('.messages-area');
  if (!messagesArea) return;
  
  const messageDiv = document.createElement('div');
  messageDiv.className = message.sender === currentUser ? 'message sent' : 'message received';
  const time = new Date(message.timestamp).toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
  messageDiv.innerHTML = `<div class="message-content"><p>${message.text}</p><span class="message-time">${time}</span></div>`;
  messagesArea.appendChild(messageDiv);
  messagesArea.scrollTop = messagesArea.scrollHeight;
}

window.loadMessages = loadMessages;
