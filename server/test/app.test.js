const request = require('supertest');
const app = require('../app');
const mongoose = require('mongoose');
require('dotenv').config();

// describe('Express App Initialization', () => {
//     it('should respond to unknown route with 404', async () => {
//         const res = await request(app).get('/api/unknown');
//         expect(res.statusCode).toBe(404);
//     });

//     it('should have department route mounted', async () => {
//         const res = await request(app).get('/api/admin/department');
//         expect([200, 404]).toContain(res.statusCode); // depends on route logic
//     });

//     it('should parse JSON and cookies', async () => {
//         const res = await request(app)
//             .post('/api/admin/department')
//             .set('Cookie', ['testCookie=value'])
//             .send({ name: 'Cardiology' });

//         expect(res.headers['set-cookie'] || []).toBeDefined();
//         expect([200, 400, 404]).toContain(res.statusCode); // depends on route logic
//     });
// });

/* Connecting to the database before each test. */
beforeAll(async () => {
    await mongoose.connect(process.env.MONGODB_URI);
});
/* Closing database connection after each test. */
afterAll(async () => {
    await mongoose.connection.close();
});

// describe("GET /api/admin/department", () => {
//     it("should return all departments", async () => {
//         const res = await request(app).get("/api/admin/department");
//         expect(res.statusCode).toBe(200);
//         expect(res.body.data.length).toBeGreaterThan(0);
//     });
// });
describe("GET /api/admin/department", () => {
    it("should return all departments", async () => {
        const res = await request(app).get("/api/admin/department");
        expect(res.statusCode).toBe(200);
        expect(res.body.data.length).toBeGreaterThan(0);
    });
    it("should return department with specific Id", async () => {
        const res = await request(app).get("/api/admin/department/68cd2ce32f52ca825bce8135");
        expect(res.statusCode).toBe(200);
        expect(res.body.data.department).toBe("Radiologi");
    });
});

