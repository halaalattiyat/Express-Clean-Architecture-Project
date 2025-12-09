// src/controllers/userController.js
import userService from '../services/userService.js';
// 4) Socket.io instance from app.js will be passed here during module loading
let io;

/**
 * Function to set the Socket.io instance.
 * @param {object} socketIoInstance
 */
export const setSocketIo = (socketIoInstance) => {
    io = socketIoInstance;
};

/**
 * 3) API Spec: GET /api/users
 * Handles fetching the list of users.
 */
const listUsers = async (req, res, next) => {
    try {
        const users = await userService.findAllUsers();
        // 3) Returns JSON list
        res.status(200).json(users);
    } catch (error) {
        // Centralized error handling takes over via next(error)
        next(error);
    }
};

/**
 * 3) API Spec: POST /api/users
 * Handles user registration.
 * 4) Real-time: Broadcasts new user upon success.
 */
const registerUser = async (req, res, next) => {
    // 6) Basic input sanitization (though full sanitization is more complex)
    const name = req.body.name ? String(req.body.name).trim() : null;
    const email = req.body.email ? String(req.body.email).trim().toLowerCase() : null;

    try {
        const newUser = await userService.createUser({ name, email });
        
        // 4) Real-time Broadcast via Socket.io
        if (io) {
            // Broadcasts only the essential data for the UI update
            io.emit('newUser', { 
                id: newUser.id, 
                name: newUser.name, 
                createdAt: newUser.createdAt 
            });
            console.log(`Broadcasted new user: ${newUser.name}`);
        } else {
            console.warn('Socket.io not initialized for broadcast.');
        }

        // 3) Returns created user with 201 status
        res.status(201).json(newUser); 
    } catch (error) {
        next(error);
    }
};

/**
 * 3) API Spec: GET /api/users/:id
 * Handles fetching a single user.
 */
const getUser = async (req, res, next) => {
    try {
        const id = req.params.id;
        if (!id || id.trim() === '') {
            const error = new Error('Invalid User ID.');
            error.status = 400;
            throw error;
        }

        const user = await userService.findUserById(id);
        
        if (!user) {
            // 3) Proper status code for not found
            res.status(404).json({ message: 'User not found.' });
            return;
        }

        res.status(200).json(user);
    } catch (error) {
        next(error);
    }
};

export default {
    listUsers,
    registerUser,
    getUser,
    setSocketIo,
};