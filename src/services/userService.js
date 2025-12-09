// src/services/userService.js
import prisma from '../../prisma/client.js';

/**
 * 3) API Spec: GET /api/users
 * Fetches all users from the database.
 * @returns {Promise<User[]>}
 */
const findAllUsers = async () => {
    return prisma.user.findMany({
        orderBy: {
            createdAt: 'desc',
        },
    });
};

/**
 * 3) API Spec: POST /api/users
 * Creates a new user.
 * 6) Security: Handles duplicate email constraint error.
 * @param {object} userData - { name, email }
 * @returns {Promise<User>}
 * @throws {Error} if email already exists or validation fails
 */
const createUser = async (userData) => {
    // 6) Input Validation
    if (!userData.name || !userData.email) {
        throw new Error('Name and email are required.');
    }

    try {
        const newUser = await prisma.user.create({
            data: {
                name: userData.name,
                email: userData.email,
                // registeredAt is handled by Prisma default
            },
        });
        return newUser;
    } catch (error) {
        // 6) Prisma error handling for unique constraint violation (P2002 for unique constraint)
        if (error.code === 'P2002' && error.meta?.target.includes('email')) {
            const duplicateError = new Error('Email already registered.');
            duplicateError.status = 409; // Conflict
            throw duplicateError;
        }
        throw error; // Re-throw other errors
    }
};

/**
 * 3) API Spec: GET /api/users/:id
 * Fetches a single user by ID.
 * @param {number} id
 * @returns {Promise<User|null>}
 */
const findUserById = async (id) => {
    return prisma.user.findUnique({
        where: { id: parseInt(id) },
    });
};

export default {
    findAllUsers,
    createUser,
    findUserById,
};