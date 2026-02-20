const express = require('express');
const bcrypt = require('bcryptjs');
const { Op } = require('sequelize');
const User = require('../models/User');
const auth = require('../middleware/auth');
const router = express.Router();

router.use(auth); // Protect all user routes

// Get users with pagination, search, and sorting
router.get('/', async (req, res) => {
    try {
        let { page = 1, limit = 5, search = '', sortBy = 'id', sortOrder = 'ASC' } = req.query;
        page = parseInt(page);
        limit = parseInt(limit);
        const offset = (page - 1) * limit;

        // Building the query step-by-step to prevent syntax errors
        const queryOptions = {
            limit: limit,
            offset: offset
        };

        // Add sorting
        queryOptions.order = [[sortBy, sortOrder]];

        // Exclude passwords from being sent to the frontend
        queryOptions.attributes = { exclude: ['password'] };

        // Add search functionality (Search by name OR email)
        if (search) {
            queryOptions.where = {
                [Op.or]: [
                    { name: { [Op.like]: `%${search}%` } },
                    { email: { [Op.like]: `%${search}%` } }
                ]
            };
        }

        const { count, rows } = await User.findAndCountAll(queryOptions);

        res.json({
            users: rows,
            totalPages: Math.ceil(count / limit),
            currentPage: page,
            totalUsers: count
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Server error" });
    }
});

// Create User
router.post('/', async (req, res) => {
    try {
        const { name, email, password } = req.body;
        const hashedPassword = await bcrypt.hash(password, 10);
        const user = await User.create({ name, email, password: hashedPassword });
        res.status(201).json({ message: "User created", user: { id: user.id, name, email } });
    } catch (error) {
        res.status(400).json({ message: "Error creating user" });
    }
});

// Update User
router.put('/:id', async (req, res) => {
    try {
        const { name, email, password } = req.body;
        const user = await User.findByPk(req.params.id);
        if (!user) return res.status(404).json({ message: "User not found" });

        user.name = name || user.name;
        user.email = email || user.email;
        if (password) user.password = await bcrypt.hash(password, 10);
        
        await user.save();
        res.json({ message: "User updated successfully" });
    } catch (error) {
        res.status(400).json({ message: "Error updating user" });
    }
});

// Delete User
router.delete('/:id', async (req, res) => {
    try {
        const user = await User.findByPk(req.params.id);
        if (!user) return res.status(404).json({ message: "User not found" });
        await user.destroy();
        res.json({ message: "User deleted successfully" });
    } catch (error) {
        res.status(500).json({ message: "Error deleting user" });
    }
});

module.exports = router;