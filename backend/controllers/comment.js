const Comment = require('../models/Comment');
const Post = require('../models/Post');

//create comment
async function addComment(postId, comment) {
  const newComment = await Comment.create(comment);

  await Post.findByIdAndUpdate(postId, { $push: { comments: newComment } }); //Добавить элемент в массив

  await newComment.populate('author');

  return newComment;
}

//delete comment
async function deleteComment(postId, commentId) {
  const comment = await Comment.deleteOne({ _id: commentId });
  await Post.findByIdAndUpdate(postId, { $pull: { comments: commentId } }); //Удалить элемент в массив, можно передавать как идентификатор, так и документ

  return comment;
}

//get all comments for post
// Получаем через populate

module.exports = {
  addComment,
  deleteComment,
};
