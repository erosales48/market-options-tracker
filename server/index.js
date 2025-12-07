const express = require('express');
const cors = require('cors');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const dotenv = require('dotenv');
const pool = require('./db');

dotenv.config();

const app = express();
const port = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

const JWT_SECRET = process.env.JWT_SECRET || 'your_super_secret_key';

// Middleware to authenticate token
const authenticateToken = (req, res, next) => {
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1];

    if (!token) return res.sendStatus(401);

    jwt.verify(token, JWT_SECRET, (err, user) => {
        if (err) return res.sendStatus(403);
        req.user = user;
        next();
    });
};

// Register Endpoint
app.post('/api/register', async (req, res) => {
    try {
        const { username, password } = req.body;
        if (!username || !password) {
            return res.status(400).json({ error: 'Username and password are required' });
        }

        // Check if user exists
        const [existingUsers] = await pool.query('SELECT * FROM users WHERE username = ?', [username]);
        if (existingUsers.length > 0) {
            return res.status(400).json({ error: 'Username already exists' });
        }

        const hashedPassword = await bcrypt.hash(password, 10);
        const [result] = await pool.query('INSERT INTO users (username, password_hash) VALUES (?, ?)', [username, hashedPassword]);

        res.status(201).json({ message: 'User created successfully', userId: result.insertId });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Server error' });
    }
});

// Login Endpoint
app.post('/api/login', async (req, res) => {
    try {
        const { username, password } = req.body;
        const [users] = await pool.query('SELECT * FROM users WHERE username = ?', [username]);

        if (users.length === 0) {
            return res.status(401).json({ error: 'Invalid credentials' });
        }

        const user = users[0];
        const validPassword = await bcrypt.compare(password, user.password_hash);

        if (!validPassword) {
            return res.status(401).json({ error: 'Invalid credentials' });
        }

        const token = jwt.sign({ id: user.id, username: user.username }, JWT_SECRET, { expiresIn: '24h' });
        res.json({ token, user: { id: user.id, username: user.username } });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Server error' });
    }
});

// Get User Trades
app.get('/api/trades', authenticateToken, async (req, res) => {
    try {
        const [trades] = await pool.query('SELECT * FROM trades WHERE user_id = ? ORDER BY created_at DESC', [req.user.id]);
        res.json(trades);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Server error' });
    }
});

// Create Trade
app.post('/api/trades', authenticateToken, async (req, res) => {
    try {
        const { ticker, type, strike, expiration_date, entry_price, entry_date, fees, commission, quantity } = req.body;

        const [result] = await pool.query(
            'INSERT INTO trades (user_id, ticker, type, strike, expiration_date, entry_price, entry_date, fees, commission, quantity) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)',
            [req.user.id, ticker, type, strike, expiration_date, entry_price, entry_date, fees || 0, commission || 0, quantity || 1]
        );

        const [newTrade] = await pool.query('SELECT * FROM trades WHERE id = ?', [result.insertId]);
        res.status(201).json(newTrade[0]);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Server error' });
    }
});

// Update/Close Trade Endpoint
app.put('/api/trades/:id', authenticateToken, async (req, res) => {
    try {
        const tradeId = req.params.id;
        const { close_price, close_date, additional_fees, additional_commission } = req.body;

        // Verify ownership
        const [trade] = await pool.query('SELECT * FROM trades WHERE id = ? AND user_id = ?', [tradeId, req.user.id]);
        if (trade.length === 0) {
            return res.sendStatus(404);
        }

        await pool.query(
            `UPDATE trades 
             SET close_price = ?, 
                 close_date = ?, 
                 fees = fees + ?, 
                 commission = commission + ?, 
                 status = 'CLOSED' 
             WHERE id = ?`,
            [close_price, close_date, additional_fees || 0, additional_commission || 0, tradeId]
        );

        const [updatedTrade] = await pool.query('SELECT * FROM trades WHERE id = ?', [tradeId]);
        res.json(updatedTrade[0]);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Server error' });
    }
});

app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});
