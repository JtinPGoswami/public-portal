
import { fileURLToPath } from 'node:url';
import bcrypt from 'bcrypt';
import dotenv from 'dotenv';
import connectDB from '../config/db.js';
import mongoose from 'mongoose';
import User from '../models/User.js';

dotenv.config({ path: fileURLToPath(new URL('../../.env', import.meta.url)) });

const createAdmin = async () => {
    try {
        await connectDB();

        const name = 'Admin';
        const email = process.env.ADMIN_EMAIL;
        const password = process.env.ADMIN_PASSWORD;
        const country = 'India';

        if (!email || !password) {
            throw new Error('Set ADMIN_EMAIL and ADMIN_PASSWORD in server/.env');
        }

        const existingUser = await User.findOne({ email });

        if (existingUser) {
            console.log('User with this email already exists.');
            return;
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        await User.create({
            name,
            email,
            password: hashedPassword,
            country,
            role: 'admin'
        });

        console.log('Admin account created successfully.');

    } catch (error) {
        console.error('Admin creation failed:', error.message);
    } finally {
        await mongoose.disconnect();
    }
};

createAdmin();
