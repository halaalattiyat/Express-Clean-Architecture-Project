// src/routes/api.js
import express from 'express';
import userController from '../controllers/userController.js';

const router = express.Router();

// 3) API Spec: GET /api/users
router.get('/users', userController.listUsers);

// 3) API Spec: POST /api/users
router.post('/users', userController.registerUser);

// 3) API Spec: GET /api/users/:id
router.get('/users/:id', userController.getUser);

export default router;