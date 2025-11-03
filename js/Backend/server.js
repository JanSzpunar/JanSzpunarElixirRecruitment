const express = require('express');
const cors = require('cors');
const { Pool } = require('pg');

const app = express();
const port = 3000;
app.use(cors());

// PostgreSQL connection - password should be secured in real applications or use environment variables but for demo purposes it's hardcoded here
const pool = new Pool({
    user: 'postgres',
    host: 'localhost',
    database: 'orders_db',
    password: 'SzpunarJan',
    port: 5432,
});

function calculateOrder(order, items, taxRate = 23) {
    let net_total = 0, total = 0;

    const enrichedItems = items.map(item => {
        const net = parseFloat(item.net_price) * item.quantity;
        const tax = net * (taxRate / 100);
        const gross = net + tax;
        net_total += net;
        total += gross;
        return { ...item, net_total: net, total: gross };
    });

    const tax = total - net_total;

    return {
        id: order.id,
        net_total: parseFloat(net_total.toFixed(2)),
        tax: parseFloat(tax.toFixed(2)),
        total: parseFloat(total.toFixed(2)),
        items: enrichedItems
    };
}

// API endpoint
app.get('/api/orders', async (req, res) => {
    const taxRate = parseFloat(req.query.taxRate || '23');

    try {
        const ordersRes = await pool.query('SELECT * FROM orders');
        const itemsRes = await pool.query('SELECT * FROM order_items');

        const orders = ordersRes.rows.map(order => {
            const items = itemsRes.rows.filter(i => i.order_id === order.id);
            return calculateOrder(order, items, taxRate);
        });

        res.json(orders);
    } catch (err) {
        console.error("Błąd serwera:", err.message);
        res.status(500).send('Server error');
    }
});

// Start server only if not in test mode
if (require.main === module) {
    app.listen(port, () => {
        console.log(`Server works on: http://localhost:${port} open Index.html to test`);
    });
}

// Export for testing
module.exports = { calculateOrder, app };

