const mongoose = require('mongoose');
const validator = require('validator');

const CommentSchema = new mongoose.Schema(
  {
    content: {
      type: String,
      required: true,
    },
    author: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    // post: {
    //   type: mongoose.Schema.Types.ObjectId,
    //   ref: 'Post',
    //   required: true,
    // },
  },
  { timestamps: true },
); //создаст поля createdAt и updatedAt

const Comment = mongoose.model('Comment', CommentSchema);
module.exports = Comment;
