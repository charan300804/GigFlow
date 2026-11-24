const socketIo = require('socket.io');
const jwt = require('jsonwebtoken');

let io;

const getToken = (socket, data) => {
    if (data && typeof data === 'object' && data.token) return data.token;
    if (socket.handshake.auth && socket.handshake.auth.token) return socket.handshake.auth.token;
    if (socket.handshake.query && socket.handshake.query.token) return socket.handshake.query.token;
    if (socket.handshake.headers && socket.handshake.headers.authorization) {
        const parts = socket.handshake.headers.authorization.split(' ');
        if (parts.length === 2 && parts[0] === 'Bearer') return parts[1];
    }
    if (socket.handshake.headers && socket.handshake.headers.cookie) {
        const match = socket.handshake.headers.cookie.match(/(?:^|;\s*)token=([^;]+)/);
        if (match) return decodeURIComponent(match[1]);
    }
    return null;
};

const initSocket = (server) => {
    io = socketIo(server, {
        cors: {
            origin: process.env.CLIENT_URL || "http://localhost:5173",
            methods: ["GET", "POST"],
            credentials: true
        }
    });

    // Authenticate socket connection via cookie, auth header, query, or auth payload
    io.use((socket, next) => {
        const token = getToken(socket);
        if (token) {
            try {
                const decoded = jwt.verify(token, process.env.JWT_SECRET || 'secret1234567890');
                socket.userId = decoded.id;
            } catch (err) {
                console.warn('Socket authentication token invalid:', err.message);
            }
        }
        next();
    });

    io.on('connection', (socket) => {
        console.log('New client connected:', socket.id);

        // Secure socket room: users can only join their authenticated room
        socket.on('join_user', (data) => {
            const targetUserId = (typeof data === 'object' && data !== null) ? (data.userId || data._id) : data;
            let authId = socket.userId;

            if (!authId) {
                const token = getToken(socket, data);
                if (token) {
                    try {
                        const decoded = jwt.verify(token, process.env.JWT_SECRET || 'secret1234567890');
                        authId = decoded.id;
                        socket.userId = authId;
                    } catch (err) {
                        console.warn('Socket token verification failed during join_user:', err.message);
                    }
                }
            }

            if (!authId) {
                console.warn(`Unauthenticated socket ${socket.id} attempted to join room ${targetUserId}`);
                return socket.emit('error', 'Authentication required to join user room');
            }

            if (targetUserId && authId.toString() === targetUserId.toString()) {
                socket.join(targetUserId.toString());
                console.log(`User ${targetUserId} joined their room`);
            } else {
                console.warn(`Unauthorized room join: socket user ${authId} cannot join room ${targetUserId}`);
                socket.emit('error', 'Unauthorized to join this room');
            }
        });

        socket.on('disconnect', () => {
            console.log('Client disconnected:', socket.id);
        });
    });

    return io;
};

const getIo = () => {
    if (!io) {
        throw new Error('Socket.io not initialized');
    }
    return io;
};

module.exports = { initSocket, getIo };
