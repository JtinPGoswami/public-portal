
import User from '../models/User.js';
import bcrypt from 'bcrypt';

import { createSession, publicUser } from '../utils/auth.js';

export const registerUser = async (req, res) => {
    try {
        const { name, email, password, country } = req.body ?? {};

        if (!name || !email || !password || !country) {
            return res.status(400).json({
                message: 'All fields are required'
            });
        }

        if (
            typeof name !== 'string' ||
            typeof email !== 'string' ||
            typeof password !== 'string' ||
            typeof country !== 'string' ||
            !name.trim() || !country.trim() || !password.trim()
        ) {
            return res.status(400).json({
                message: 'Invalid input data'
            });
        }

        if (password.length < 8) {
            return res.status(400).json({
                message: 'Password must be at least 8 characters'
            });
        }

        const normalizedEmail = email.trim().toLowerCase();

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailRegex.test(normalizedEmail)) {
            return res.status(400).json({
                message: 'Please enter a valid email address'
            });
        }

        const existingUser = await User.findOne({
            email: normalizedEmail
        });

        if (existingUser) {
            return res.status(400).json({
                message: 'Email already registered'
            });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const user = await User.create({
            name: name.trim(),
            email: normalizedEmail,
            password: hashedPassword,
            country: country.trim(),
        });

        return res.status(201).json({
            message: 'Registration successful',
            ...createSession(user)
        });

    } catch (error) {
        if (error.code === 11000) {
            return res.status(400).json({
                message: 'Email already registered'
            });
        }

        console.error('Registration Error:', error);

        return res.status(500).json({
            message: 'Internal server error'
        });
    }
};

export const loginUser = async (req, res) => {
    try {
        const { email, password } = req.body ?? {};

        if (typeof email !== 'string' || !email.trim() || typeof password !== 'string' || !password) {
            return res.status(400).json({
                message: 'Email and password are required'
            });
        }

        const user = await User.findOne({
            email: email.trim().toLowerCase()
        }).select('+password');

        if (!user) {
            return res.status(401).json({
                message: 'Invalid email or password'
            });
        }

        const isPasswordValid = await bcrypt.compare(
            password,
            user.password
        );

        if (!isPasswordValid) {
            return res.status(401).json({
                message: 'Invalid email or password'
            });
        }

        return res.status(200).json({
            message: 'Login successful',
            ...createSession(user)
        });

    } catch (error) {
        console.error('Login Error:', error);

        return res.status(500).json({
            message: 'Internal server error'
        });
    }
};

export const getCurrentUser = async (req, res) => {
    try {
        const user = await User.findById(req.userId).select('-password');

        if (!user) {
            return res.status(404).json({
                message: 'User not found'
            });
        }

        return res.status(200).json({
            user: publicUser(user)
        });

    } catch (error) {
        console.error('Get Current User Error:', error);

        return res.status(500).json({
            message: 'Internal server error'
        });
    }
};
