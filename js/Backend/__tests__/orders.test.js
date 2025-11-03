const request = require('supertest');
const { app } = require('../server');

describe('GET /api/orders', () => {
    it('should return orders with calculated totals', async () => {
        const res = await request(app).get('/api/orders?taxRate=23');
        expect(res.statusCode).toBe(200);
        expect(Array.isArray(res.body)).toBe(true);

        const order = res.body[0];
        expect(order).toHaveProperty('id');
        expect(order).toHaveProperty('net_total');
        expect(order).toHaveProperty('tax');
        expect(order).toHaveProperty('total');
        expect(order).toHaveProperty('items');
        expect(Array.isArray(order.items)).toBe(true);
    });

    it('each item should have net_total and total', async () => {
        const res = await request(app).get('/api/orders?taxRate=23');
        const order = res.body[0];
        order.items.forEach(item => {
            expect(item).toHaveProperty('net_total');
            expect(item).toHaveProperty('total');
            expect(typeof item.net_total).toBe('number');
            expect(typeof item.total).toBe('number');
        });
    });

    it('should have only non-negative values in totals and item fields', async () => {
        const res = await request(app).get('/api/orders?taxRate=23');
        expect(res.statusCode).toBe(200);

        res.body.forEach(order => {
            expect(order.net_total).toBeGreaterThanOrEqual(0);
            expect(order.tax).toBeGreaterThanOrEqual(0);
            expect(order.total).toBeGreaterThanOrEqual(0);

            order.items.forEach(item => {
                expect(parseFloat(item.net_price)).toBeGreaterThanOrEqual(0);
                expect(item.quantity).toBeGreaterThanOrEqual(0);
                expect(item.net_total).toBeGreaterThanOrEqual(0);
                expect(item.total).toBeGreaterThanOrEqual(0);
            });
        });
    });

});
