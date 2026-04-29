const mongoose = require('mongoose');
const validator = require('validator');

const PostSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
    },
    image: {
      type: String,
      required: true,
      validate: {
        validator: (value) => {
          return validator.isURL(value);
        },
        message: 'Invalid URL',
      },
    },
    content: {
      type: String,
      required: true,
    },
    comments: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Comment',
      },
    ],
  },
  { timestamps: true },
); //создаст поля createdAt и updatedAt

const Post = mongoose.model('Post', PostSchema);
module.exports = Post;
