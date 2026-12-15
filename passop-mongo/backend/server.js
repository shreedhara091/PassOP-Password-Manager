
const express = require('express');
const { MongoClient } = require('mongodb');
const dotenv = require('dotenv');
const cors = require('cors');

dotenv.config();

const app = express();

app.use(express.json());
app.use(cors());

const url = process.env.MONGO_URI;
const dbName = process.env.DB_NAME || 'passop';
const port = process.env.PORT || 3000;

if (!url) {
    throw new Error('MONGO_URI is missing in environment variables');
}

const client = new MongoClient(url);

async function startServer() {
    try {
        await client.connect();

        console.log('MongoDB connected successfully');

        const db = client.db(dbName);
        const collection = db.collection('passwords');

        // Get all passwords
        app.get('/', async (req, res) => {
            try {
                const passwords = await collection.find({}).toArray();
                res.json(passwords);
            } catch (error) {
                res.status(500).json({ error: 'Failed to fetch passwords' });
            }
        });

        // Save a password
        app.post('/', async (req, res) => {
            try {
                const result = await collection.insertOne(req.body);
                res.json({ success: true, result });
            } catch (error) {
                res.status(500).json({ error: 'Failed to save password' });
            }
        });

        // Delete a password
        app.delete('/', async (req, res) => {
            try {
                const result = await collection.deleteOne(req.body);
                res.json({ success: true, result });
            } catch (error) {
                res.status(500).json({ error: 'Failed to delete password' });
            }
        });

        app.listen(port, () => {
            console.log(`Server running on port ${port}`);
        });

    } catch (error) {
        console.error('Server startup failed:', error);
        process.exit(1);
    }
}

startServer();
