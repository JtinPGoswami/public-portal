import test from 'node:test';
import assert from 'node:assert/strict';
import { randomUUID } from 'node:crypto';
import { once } from 'node:events';
import mongoose from 'mongoose';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import { MongoMemoryServer } from 'mongodb-memory-server-core';
import app from '../src/app.js';
import User from '../src/models/User.js';

test('registration, login and protected profiles', async t => {
    process.env.JWT_SECRET = randomUUID();
    const db = await MongoMemoryServer.create();
    t.after(async () => {
        await mongoose.disconnect();
        await db.stop();
    });
    await mongoose.connect(db.getUri());
    const server = app.listen(0, '127.0.0.1');
    t.after(() => server.close());
    await once(server, 'listening');
    const base = 'http://127.0.0.1:' + server.address().port + '/api/';
    async function request(path, status, body, token) {
        const response = await fetch(base + path, {
            method: body ? 'POST' : 'GET',
            headers: {
                'Content-Type': 'application/json',
                ...(token && { Authorization: 'Bearer ' + token })
            },
            body: JSON.stringify(body)
        });
        assert.equal(response.status, status, path);
        return response.json();
    }

    assert.equal((await request('health', 200)).status, 'ok');
    const credentials = { email: 'Trader@example.com', password: 'testing123' };
    const account = { ...credentials, name: 'Test', country: 'India', role: 'admin' };
    await request('auth/register', 400, { ...account, name: ' ' });
    await request('auth/register', 400, { ...account, password: 'short' });
    const registration = await request('auth/register', 201, account);
    assert.equal(registration.user.role, 'trader');
    assert.equal(registration.user.email, 'trader@example.com');
    await request('auth/register', 400, account);
    const saved = await User.findById(registration.user.id).select('+password');
    assert.equal(bcrypt.getRounds(saved.password), 10);
    assert.ok(await bcrypt.compare(credentials.password, saved.password));

    await request('auth/login', 400, { ...credentials, email: 42 });
    await request('auth/login', 401, { ...credentials, password: 'wrong' });
    await request('auth/me', 401);
    await request('auth/me', 401, undefined, 'invalid');
    const expired = jwt.sign({ userId: saved.id }, process.env.JWT_SECRET, { expiresIn: -1 });
    await request('auth/me', 401, undefined, expired);
    for (const session of [registration, await request('auth/login', 200, credentials)]) {
        const claims = jwt.verify(session.token, process.env.JWT_SECRET);
        assert.equal(claims.exp - claims.iat, 86400);
        assert.equal(claims.userId, registration.user.id);
        assert.ok(!('password' in session.user));
        const profile = await request('auth/me', 200, undefined, session.token);
        assert.deepEqual(profile.user, registration.user);
    }
    saved.role = 'admin';
    await saved.save();
    assert.equal((await request('auth/login', 200, credentials)).user.role, 'admin');
});
