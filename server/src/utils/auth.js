import jwt from 'jsonwebtoken';

export function publicUser({ _id, name, email, country, role }) {
    return { id: _id, name, email, country, role };
}

export function createSession(user) {
    const token = jwt.sign({ userId: user._id }, process.env.JWT_SECRET, { expiresIn: '24h' });
    return { token, user: publicUser(user) };
}
