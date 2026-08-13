const request = require('supertest');
const express = require('express');
const mongoose = require('mongoose');
const cookieParser = require('cookie-parser');
const { MongoMemoryServer } = require('mongodb-memory-server');

const gigRoutes = require('../routes/gigRoutes');
const authRoutes = require('../routes/authRoutes');
const errorHandler = require('../middleware/errorHandler');
const User = require('../models/User');

jest.setTimeout(30000);

let mongoServer;
let app;
let clientToken;
let freelancerToken;
let clientId;

beforeAll(async () => {
    mongoServer = await MongoMemoryServer.create();
    const uri = mongoServer.getUri();
    await mongoose.connect(uri);

    app = express();
    app.use(express.json());
    app.use(cookieParser());
    app.use('/api/auth', authRoutes);
    app.use('/api/gigs', gigRoutes);
    app.use(errorHandler);
});

afterAll(async () => {
    await mongoose.disconnect();
    await mongoServer.stop();
});

beforeEach(async () => {
    await User.deleteMany({});
    const collections = mongoose.connection.collections;
    for (const key in collections) {
        await collections[key].deleteMany({});
    }

    // Register Client
    const clientRes = await request(app)
        .post('/api/auth/register')
        .send({
            name: 'Client One',
            email: 'client1@example.com',
            password: 'password123',
            role: 'client'
        });
    clientToken = clientRes.body.token;
    clientId = clientRes.body.user._id;

    // Register Freelancer
    const freelancerRes = await request(app)
        .post('/api/auth/register')
        .send({
            name: 'Freelancer One',
            email: 'freelancer1@example.com',
            password: 'password123',
            role: 'freelancer'
        });
    freelancerToken = freelancerRes.body.token;
});

describe('Gig Endpoints', () => {
    describe('POST /api/gigs', () => {
        it('should allow a client to post a new gig', async () => {
            const res = await request(app)
                .post('/api/gigs')
                .set('Authorization', `Bearer ${clientToken}`)
                .send({
                    title: 'Full Stack React Developer Needed',
                    description: 'Build a scalable web application using React and Node.js',
                    budget: 1500
                });

            expect(res.statusCode).toEqual(201);
            expect(res.body.success).toBe(true);
            expect(res.body.data).toHaveProperty('_id');
            expect(res.body.data.title).toBe('Full Stack React Developer Needed');
            expect(res.body.data.budget).toBe(1500);
            expect(res.body.data.status).toBe('open');
        });

        it('should reject gig creation by a freelancer', async () => {
            const res = await request(app)
                .post('/api/gigs')
                .set('Authorization', `Bearer ${freelancerToken}`)
                .send({
                    title: 'Invalid Gig',
                    description: 'Freelancer trying to post',
                    budget: 500
                });

            expect(res.statusCode).toEqual(403);
            expect(res.body.success).toBe(false);
            expect(res.body.error).toBe('Only clients can create gigs');
        });

        it('should reject gig creation with non-positive budget', async () => {
            const res = await request(app)
                .post('/api/gigs')
                .set('Authorization', `Bearer ${clientToken}`)
                .send({
                    title: 'Zero Budget Gig',
                    description: 'Invalid budget description',
                    budget: 0
                });

            expect(res.statusCode).toEqual(400);
            expect(res.body.success).toBe(false);
            expect(res.body.error).toBe('Budget must be greater than 0');
        });
    });

    describe('GET /api/gigs & GET /api/gigs/:id', () => {
        let gigId;

        beforeEach(async () => {
            const res = await request(app)
                .post('/api/gigs')
                .set('Authorization', `Bearer ${clientToken}`)
                .send({
                    title: 'Mobile App UI Design',
                    description: 'Design sleek mobile interfaces in Figma',
                    budget: 800
                });
            gigId = res.body.data._id;
        });

        it('should fetch all open gigs', async () => {
            const res = await request(app).get('/api/gigs');

            expect(res.statusCode).toEqual(200);
            expect(res.body.success).toBe(true);
            expect(res.body.count).toBe(1);
            expect(res.body.data[0].title).toBe('Mobile App UI Design');
        });

        it('should search gigs by title regex query', async () => {
            const res = await request(app).get('/api/gigs?search=Figma');
            expect(res.statusCode).toEqual(200);
            expect(res.body.count).toBe(1);

            const noMatchRes = await request(app).get('/api/gigs?search=Python');
            expect(noMatchRes.body.count).toBe(0);
        });

        it('should fetch a single gig by ID', async () => {
            const res = await request(app).get(`/api/gigs/${gigId}`);

            expect(res.statusCode).toEqual(200);
            expect(res.body.success).toBe(true);
            expect(res.body.data._id).toBe(gigId);
        });

        it('should return 404 for non-existent gig ID', async () => {
            const fakeId = new mongoose.Types.ObjectId();
            const res = await request(app).get(`/api/gigs/${fakeId}`);

            expect(res.statusCode).toEqual(404);
            expect(res.body.success).toBe(false);
        });
    });

    describe('GET /api/gigs/my-gigs', () => {
        it('should return all gigs posted by the authenticated client', async () => {
            await request(app)
                .post('/api/gigs')
                .set('Authorization', `Bearer ${clientToken}`)
                .send({
                    title: 'Gig 1',
                    description: 'Description 1',
                    budget: 100
                });

            const res = await request(app)
                .get('/api/gigs/my-gigs')
                .set('Authorization', `Bearer ${clientToken}`);

            expect(res.statusCode).toEqual(200);
            expect(res.body.count).toBe(1);
        });
    });
});
