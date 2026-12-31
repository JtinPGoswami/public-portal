import { randomBytes } from 'node:crypto';
import { MongoMemoryServer } from 'mongodb-memory-server-core';
import mongoose from 'mongoose';

const db = await MongoMemoryServer.create();
process.env.MONGODB_URI = db.getUri();
process.env.JWT_SECRET = randomBytes(32).toString('hex');
console.log('Temporary MongoDB started. Accounts are discarded when this process stops.');

async function shutdown() {
    await mongoose.disconnect();
    await db.stop();
    process.exit(0);
}

process.once('SIGINT', shutdown);
process.once('SIGTERM', shutdown);
await import('../index.js');
