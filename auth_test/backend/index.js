import express from 'express';
import jwt from "jsonwebtoken";
import fs from 'fs';
import cors from 'cors';

const users = () => {
    return JSON.parse(fs.readFileSync('users.json', 'utf8') || '[]');
};

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors({ origin: '*' }));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.post('/api/login', (req, res) => {
    const { email, password } = req.body;
    const user = users().find(user => user.email === email && user.password === password);

    if(user) {
        const token = jwt.sign({ id: user.id, email: user.email }, 'secret1234', { expiresIn: '10h' });
        return res.status(200).json({
            message: 'Login successful', 
            token: token,
            user: user,
        });
    } else {
        return res.status(401).json({ message: 'Invalid email or password' });
    }
});

app.post('/api/register', (req, res) => {
    const { 
        email, password,
        firstName, lastName,
    } = req.body;

    const existingUser = users().find(user => user.email === email);
    if (existingUser) {
        return res.status(400).json({ message: 'User already exists' });
    }

    const newUser = {
        id: users().length + 1,
        email,
        password,
        firstName,
        lastName,
    };

    fs.writeFileSync('users.json', JSON.stringify([...users(), newUser], null, 4));
    res.status(201).json({ message: 'User registered successfully' });
});

app.get('/api/logged-in-user', (req, res) => {
    try {
        const tokenType = req.headers.authorization?.split(' ')[0];
        const token = req.headers.authorization?.split(' ')[1];

        if(token && tokenType && tokenType === 'Bearer') {
            const payload  = jwt.verify(token, 'secret1234');
            if(!payload || typeof payload !== 'object' || !payload.id) {
                return res.status(401).json({ message: 'Unauthorized' });
            }
            const user = users().find(user => user.id === payload.id);
            if(user) {
                return res.status(200).json({ message: "success", user: user });
            } else {
                return res.status(404).json({ message: 'User not found' });
            }
        } else {
            return res.status(401).json({ message: 'Unauthorized' });
        }
    } catch(e) {
        return res.status(500).json({ message: 'Internal server error' });
    }
});
app.get('/api/users', (req, res) => {
    try {
        const tokenType = req.headers.authorization?.split(' ')[0];
        const token = req.headers.authorization?.split(' ')[1];     
    if(token && tokenType && tokenType === 'Bearer') {
            const payload  = jwt.verify(token, 'secret1234');
            if(!payload || typeof payload !== 'object' || !payload.id) {
                return res.status(401).json({ message: 'Unauthorized' });
            }
            const user = users().find(user => user.id === payload.id);
            if(user) {
                return res.status(200).json({ message: "success", users: users() });
            } else {
                return res.status(404).json({ message: 'User not found' });
            }
        } else {
            return res.status(401).json({ message: 'Unauthorized' });
        }
    } catch(e) {
        return res.status(500).json({ message: 'Internal server error' });
    }
});

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});