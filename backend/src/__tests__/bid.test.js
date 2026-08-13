const request = require('supertest');
const express = require('express');
const mongoose = require('mongoose');
const cookieParser = require('cookie-parser');
const { MongoMemoryServer } = require('mongodb-memory-server');

const authRoutes = require('../routes/authRoutes');
const gigRoutes = require('../routes/gigRoutes');
const bidRoutes = require('../routes/bidRoutes');
const errorHandler = require('../middleware/errorHandler');
const { initSocket } = require('../config/socket');
const http = require('http');

jest.setTimeout(30000);

let mongoServer;
let app;
let server;
let clientToken;
let freelancerToken;
let freelancer2Token;
let gigId;

beforeAll(async () => {
    mongoServer = await MongoMemoryServer.create();
    const uri = mongoServer.getUri();
    await mongoose.connect(uri);

    app = express();
    server = http.createServer(app);
    initSocket(server);

    app.use(express.json());
    app.use(cookieParser());
    app.use('/api/auth', authRoutes);
    app.use('/api/gigs', gigRoutes);
    app.use('/api/bids', bidRoutes);
    app.use(errorHandler);
});

afterAll(async () => {
    await mongoose.disconnect();
    await mongoServer.stop();
});

beforeEach(async () => {
    const collections = mongoose.connection.collections;
    for (const key in collections) {
        await collections[key].deleteMany({});
    }

    // Register Client
    const clientRes = await request(app)
        .post('/api/auth/register')
        .send({
            name: 'Client User',
            email: 'client_bid@example.com',
            password: 'password123',
            role: 'client'
        });
    clientToken = clientRes.body.token;

    // Register Freelancer 1
    const freelancerRes = await request(app)
        .post('/api/auth/register')
        .send({
            name: 'Freelancer One',
            email: 'freelancer_bid1@example.com',
            password: 'password123',
            role: 'freelancer'
        });
    freelancerToken = freelancerRes.body.token;

    // Register Freelancer 2
    const freelancer2Res = await request(app)
        .post('/api/auth/register')
        .send({
            name: 'Freelancer Two',
            email: 'freelancer_bid2@example.com',
            password: 'password123',
            role: 'freelancer'
        });
    freelancer2Token = freelancer2Res.body.token;

    // Client posts a gig
    const gigRes = await request(app)
        .post('/api/gigs')
        .set('Authorization', `Bearer ${clientToken}`)
        .send({
            title: 'E-commerce Website',
            description: 'Build a Shopify or custom Node e-commerce store',
            budget: 2000
        });
    gigId = gigRes.body.data._id;
});

describe('Bid Endpoints', () => {
    describe('POST /api/bids', () => {
        it('should allow a freelancer to place a valid bid', async () => {
            const res = await request(app)
                .post('/api/bids')
                .set('Authorization', `Bearer ${freelancerToken}`)
                .send({
                    gigId,
                    message: 'I can complete this e-commerce site in 2 weeks',
                    price: 1800
                });

            expect(res.statusCode).toEqual(201);
            expect(res.body.success).toBe(true);
            expect(res.body.data.price).toBe(1800);
            expect(res.body.data.status).toBe('pending');
        });

        it('should reject bids submitted by clients', async () => {
            const res = await request(app)
                .post('/api/bids')
                .set('Authorization', `Bearer ${clientToken}`)
                .send({
                    gigId,
                    message: 'Client placing bid',
                    price: 1500
                });

            expect(res.statusCode).toEqual(403);
            expect(res.body.success).toBe(false);
            expect(res.body.error).toBe('Only freelancers can submit bids');
        });

        it('should reject duplicate bids by the same freelancer', async () => {
            await request(app)
                .post('/api/bids')
                .set('Authorization', `Bearer ${freelancerToken}`)
                .send({
                    gigId,
                    message: 'First proposal',
                    price: 1800
                });

            const duplicateRes = await request(app)
                .post('/api/bids')
                .set('Authorization', `Bearer ${freelancerToken}`)
                .send({
                    gigId,
                    message: 'Second proposal',
                    price: 1700
                });

            expect(duplicateRes.statusCode).toEqual(400);
            expect(duplicateRes.body.success).toBe(false);
            expect(duplicateRes.body.error).toBe('You have already submitted a bid for this gig');
        });

        it('should reject bids with non-positive price', async () => {
            const res = await request(app)
                .post('/api/bids')
                .set('Authorization', `Bearer ${freelancerToken}`)
                .send({
                    gigId,
                    message: 'Low bid',
                    price: 0
                });

            expect(res.statusCode).toEqual(400);
            expect(res.body.success).toBe(false);
            expect(res.body.error).toBe('Bid price must be greater than 0');
        });
    });

    describe('GET /api/bids/:gigId', () => {
        beforeEach(async () => {
            await request(app)
                .post('/api/bids')
                .set('Authorization', `Bearer ${freelancerToken}`)
                .send({
                    gigId,
                    message: 'Proposal 1',
                    price: 1800
                });
        });

        it('should allow the gig owner to view all bids', async () => {
            const res = await request(app)
                .get(`/api/bids/${gigId}`)
                .set('Authorization', `Bearer ${clientToken}`);

            expect(res.statusCode).toEqual(200);
            expect(res.body.success).toBe(true);
            expect(res.body.count).toBe(1);
        });

        it('should forbid non-owner users from viewing bids', async () => {
            const res = await request(app)
                .get(`/api/bids/${gigId}`)
                .set('Authorization', `Bearer ${freelancerToken}`);

            expect(res.statusCode).toEqual(403);
            expect(res.body.success).toBe(false);
        });
    });

    describe('PATCH /api/bids/:bidId/hire', () => {
        let bid1Id;
        let bid2Id;

        beforeEach(async () => {
            const b1 = await request(app)
                .post('/api/bids')
                .set('Authorization', `Bearer ${freelancerToken}`)
                .send({
                    gigId,
                    message: 'Proposal 1',
                    price: 1800
                });
            bid1Id = b1.body.data._id;

            const b2 = await request(app)
                .post('/api/bids')
                .set('Authorization', `Bearer ${freelancer2Token}`)
                .send({
                    gigId,
                    message: 'Proposal 2',
                    price: 1900
                });
            bid2Id = b2.body.data._id;
        });

        it('should hire selected freelancer, set gig to assigned, and reject other bids', async () => {
            const res = await request(app)
                .patch(`/api/bids/${bid1Id}/hire`)
                .set('Authorization', `Bearer ${clientToken}`);

            expect(res.statusCode).toEqual(200);
            expect(res.body.success).toBe(true);
            expect(res.body.data.gig.status).toBe('assigned');
            expect(res.body.data.bid.status).toBe('hired');

            // Verify second bid is now rejected
            const bidsRes = await request(app)
                .get(`/api/bids/${gigId}`)
                .set('Authorization', `Bearer ${clientToken}`);

            const rejectedBid = bidsRes.body.data.find(b => b._id === bid2Id);
            expect(rejectedBid.status).toBe('rejected');
        });

        it('should prevent hiring on an already assigned gig', async () => {
            await request(app)
                .patch(`/api/bids/${bid1Id}/hire`)
                .set('Authorization', `Bearer ${clientToken}`);

            const secondHireRes = await request(app)
                .patch(`/api/bids/${bid2Id}/hire`)
                .set('Authorization', `Bearer ${clientToken}`);

            expect(secondHireRes.statusCode).toEqual(400);
            expect(secondHireRes.body.error).toBe('Gig is already assigned or closed');
        });
    });
});
