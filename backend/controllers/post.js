const Post = require('../models/Post');

//add post
async function addPost(post) {
  const newPost = await Post.create(post);

  return newPost;
}

//edit post
async function editPost(id, post) {
  const newPost = await Post.findByIdAndUpdate(id, post, {
    returnDocument: 'after',
  });

  await newPost.populate({
    path: 'comments',
    populate: 'author',
  });

  return newPost;
}

//delete post
async function deletePost(id) {
  return await Post.deleteOne({ _id: id });
}

function getPost(id) {
  return (
    Post.findById(id)
      //.populate('comments');
      .populate({
        path: 'comments',
        populate: 'author',
      })
  );
}

async function getPosts(search = '', limit = 10, page = 1) {
  // i - регистронезависимый
  const [posts, count] = await Promise.all([
    await Post.find({ title: { $regex: search, $options: 'i' } })
      .limit(limit)
      .skip((page - 1) * limit)
      .sort({ createdAt: -1 }),

    Post.countDocuments({ title: new RegExp(search, 'i') }),
  ]);

  return { posts, lastPage: Math.ceil(count / limit) };
}

module.exports = { addPost, editPost, deletePost, getPost, getPosts };
