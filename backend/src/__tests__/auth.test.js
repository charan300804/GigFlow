const request = require('supertest');
const express = require('express');
const mongoose = require('mongoose');
const cookieParser = require('cookie-parser');
const { MongoMemoryServer } = require('mongodb-memory-server');

const authRoutes = require('../routes/authRoutes');
const errorHandler = require('../middleware/errorHandler');

jest.setTimeout(30000);

let mongoServer;
let app;

beforeAll(async () => {
    mongoServer = await MongoMemoryServer.create();
    const uri = mongoServer.getUri();
    await mongoose.connect(uri);

    app = express();
    app.use(express.json());
    app.use(cookieParser());
    app.use('/api/auth', authRoutes);
    app.use(errorHandler);
});

afterAll(async () => {
    await mongoose.disconnect();
    await mongoServer.stop();
});

afterEach(async () => {
    const collections = mongoose.connection.collections;
    for (const key in collections) {
        await collections[key].deleteMany({});
    }
});

describe('Auth Endpoints', () => {
    describe('POST /api/auth/register', () => {
        it('should register a new client user successfully', async () => {
            const res = await request(app)
                .post('/api/auth/register')
                .send({
                    name: 'Test Client',
                    email: 'client@example.com',
                    password: 'password123',
                    role: 'client'
                });

            expect(res.statusCode).toEqual(201);
            expect(res.body.success).toBe(true);
            expect(res.body.user).toHaveProperty('_id');
            expect(res.body.user.name).toBe('Test Client');
            expect(res.body.user.role).toBe('client');
            expect(res.headers['set-cookie']).toBeDefined();
        });

        it('should default role to freelancer if not provided', async () => {
            const res = await request(app)
                .post('/api/auth/register')
                .send({
                    name: 'Test Freelancer',
                    email: 'freelancer@example.com',
                    password: 'password123'
                });

            expect(res.statusCode).toEqual(201);
            expect(res.body.user.role).toBe('freelancer');
        });

        it('should fail when registration email already exists', async () => {
            await request(app)
                .post('/api/auth/register')
                .send({
                    name: 'First User',
                    email: 'duplicate@example.com',
                    password: 'password123'
                });

            const res = await request(app)
                .post('/api/auth/register')
                .send({
                    name: 'Second User',
                    email: 'duplicate@example.com',
                    password: 'password123'
                });

            expect(res.statusCode).toEqual(400);
            expect(res.body.success).toBe(false);
        });

        it('should fail when missing required fields', async () => {
            const res = await request(app)
                .post('/api/auth/register')
                .send({
                    email: 'incomplete@example.com'
                });

            expect(res.statusCode).toEqual(400);
            expect(res.body.success).toBe(false);
        });
    });

    describe('POST /api/auth/login', () => {
        beforeEach(async () => {
            await request(app)
                .post('/api/auth/register')
                .send({
                    name: 'Login User',
                    email: 'login@example.com',
                    password: 'password123'
                });
        });

        it('should log in existing user with valid credentials', async () => {
            const res = await request(app)
                .post('/api/auth/login')
                .send({
                    email: 'login@example.com',
                    password: 'password123'
                });

            expect(res.statusCode).toEqual(200);
            expect(res.body.success).toBe(true);
            expect(res.body.token).toBeDefined();
        });

        it('should fail login with incorrect password', async () => {
            const res = await request(app)
                .post('/api/auth/login')
                .send({
                    email: 'login@example.com',
                    password: 'wrongpassword'
                });

            expect(res.statusCode).toEqual(401);
            expect(res.body.success).toBe(false);
            expect(res.body.error).toBe('Invalid credentials');
        });
    });

    describe('GET /api/auth/me & logout', () => {
        it('should return user info when authenticated with token', async () => {
            const registerRes = await request(app)
                .post('/api/auth/register')
                .send({
                    name: 'Auth User',
                    email: 'authme@example.com',
                    password: 'password123'
                });

            const token = registerRes.body.token;

            const res = await request(app)
                .get('/api/auth/me')
                .set('Authorization', `Bearer ${token}`);

            expect(res.statusCode).toEqual(200);
            expect(res.body.data.email).toBe('authme@example.com');
        });

        it('should clear cookie on logout', async () => {
            const res = await request(app).get('/api/auth/logout');
            expect(res.statusCode).toEqual(200);
            expect(res.body.success).toBe(true);
        });
    });
});
