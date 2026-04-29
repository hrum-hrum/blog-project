const bcrypt = require('bcrypt');
const User = require('../models/User');
const { generateToken } = require('../helpers/token');
const ROLES = require('../constants/roles');

//register
async function register(login, password) {
  if (!password) {
    throw new Error('Empty password');
  }
  const pwdHash = await bcrypt.hash(password, 10);

  const user = await User.create({ login, password: pwdHash });

  const token = generateToken({ id: user.id });

  return { user, token };
}

//login
async function login(login, password) {
  const user = await User.findOne({ login });
  if (!user) {
    throw new Error('User not found');
  }

  const isPasswordMatch = bcrypt.compare(password, user.password);
  if (!isPasswordMatch) {
    throw new Error('User password is wrong');
  }

  const token = generateToken({ id: user.id });

  return { token, user };
}

// --- admin panel ---

//get all users
async function getUsers() {
  return await User.find();
}

function getRoles() {
  return [
    { id: ROLES.ADMIN, name: 'Admin' },
    { id: ROLES.MODERATOR, name: 'Moderator' },
    { id: ROLES.USER, name: 'User' },
  ];
}

//delete user
async function deleteUser(id) {
  return await User.deleteOne({ _id: id });
}

//update user (only role)
async function updateUser(id, userData) {
  return await User.findByIdAndUpdate(id, userData, {
    returnDocument: 'after',
  });

  //option new is deprecated
  // return await User.findByIdAndUpdate(id, userData, {
  //   new: true, // This tells Mongoose to return the updated doc
  //   runValidators: true, // Optional: runs schema validations
  // });
}

module.exports = {
  register,
  login,
  getUsers,
  getRoles,
  deleteUser,
  updateUser,
};
