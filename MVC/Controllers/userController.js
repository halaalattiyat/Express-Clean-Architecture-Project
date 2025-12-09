// controllers/userController.js

const userService = require('../services/userService');

const getAllUsers = async (req, res) => {
  try {
    const users = await userService.getAllUsers();
    res.render('index', { users: users });
  } catch (error) {
    console.error('Error fetching users:', error);
    res.status(500).send('Error loading users list.');
  }
};

const formUser = async (req, res) => {
  res.render('form');
};

const submitUser = async (req, res) => {
  try {
    const user = await userService.createUser(req.body);
    res.redirect('/');
  } catch (error) {
    console.error('Error creating user:', error);
    res.status(500).send('Error submitting registration. Email might be already in use.');
  }
};

module.exports = {
  getAllUsers,
  formUser,
  submitUser
};