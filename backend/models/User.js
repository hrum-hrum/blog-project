const mongoose = require('mongoose');
const roles = require('../constants/roles');

const userSchema = new mongoose.Schema(
  {
    login: {
      type: String,
      required: true,
      unique: true,
    },
    //   email: {
    //     type: String,
    //     required: true,
    //     unique: true,
    //   },
    password: {
      type: String,
      required: true,
    },
    role: {
      type: Number,
      default: roles.USER,
      // enum: ['user', 'admin'],
      // default: 'user'
    },
  },
  { timestamps: true },
); //создаст поля createdAt и updatedAt

const User = mongoose.model('User', userSchema);
module.exports = User;
