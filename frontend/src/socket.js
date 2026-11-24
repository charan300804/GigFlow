import io from 'socket.io-client';

// Initialize socket connection
// Replace with your actual backend URL
const SOCKET_URL = import.meta.env.VITE_SOCKET_URL || 'http://localhost:5000';

const socket = io(SOCKET_URL, {
    withCredentials: true,
    autoConnect: false, // We connect manually when user is authenticated
});

export default socket;
