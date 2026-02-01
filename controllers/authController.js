const User = require('../models/User');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key';


const signup = async (req, res) => {

    try {
    const { name, email, password, preferences } = req.body;

    if(!name || !email || !password) {
        return res.status(400).json({ message: 'All fields are required' });
    }

    const existingUser = User.findByEmail(email);
    if (existingUser) {
        return res.status(400).json({ message: 'User already exists' });
    }

    const saltRounds = 10;
    const hashedPassword = await bcrypt.hash(password, saltRounds);

    const newUser = User.create({ name, email, password: hashedPassword, preferences: preferences || [] });

    res.status(200).json({
        message: 'User created successfully',
        newUser: {
            id: newUser.id,
            name: newUser.name,
            email: newUser.email,
            preferences: u=newUser.preferences
        }   
    });
} catch (error) {
    
    res.status(500).json({ error: 'Internal server error' 

    });
    }
};

const login = async (req, res) =>{

    try {
        const {email, password} = req.body;

        if(!email || !password) {
            return res.status(400).json({ message: 'All fields are required' });
        }

        const user = User.findByEmail(email);
        if(!user) {
            return res.status(401).json({ message: 'Invalid email or password' });
        }
        
        const isPasswordValid = await bcrypt.compare(password, user.password);
        if(!isPasswordValid) {
            return res.status(401).json({ message: 'Invalid email or password' });
        }

        const token = jwt.sign({

            id: user.id,
            email: user.email
        },
        JWT_SECRET,
        { expiresIn: '24h' }
    );

    res.status(200).json({ token: token });
    } catch (error){
        res.status(500).json({error: 'Internal server error'})
    }
};


module.exports = { signup, login };