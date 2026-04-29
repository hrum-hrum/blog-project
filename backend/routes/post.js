const express = require('express');
const {
  getPosts,
  getPost,
  addPost,
  editPost,
  deletePost,
} = require('../controllers/post');

const { addComment, deleteComment } = require('../controllers/comment');

const auth = require('../middlewares/auth');
const hasRole = require('../middlewares/hasRole');
const mapPost = require('../helpers/mapPost');
const mapComment = require('../helpers/mapComment');
const ROLES = require('../constants/roles');

const router = express.Router({ mergeParams: true });

router.get('/', async (req, res) => {
  const { posts, lastPage } = await getPosts(
    req.query.search,
    req.query.limit,
    req.query.page,
  );
  res.send({ data: { posts: posts.map(mapPost), lastPage } });
});

router.get('/:id', async (req, res) => {
  const post = await getPost(req.params.id);

  res.send({ data: mapPost(post) });
});

router.post('/', auth, hasRole([ROLES.ADMIN]), async (req, res) => {
  const newPost = await addPost({
    title: req.body.title,
    image: req.body.imageUrl,
    content: req.body.content,
  });
  res.send({ data: mapPost(newPost) });
});

router.patch('/:id', auth, hasRole([ROLES.ADMIN]), async (req, res) => {
  const updatedPost = await editPost(req.params.id, {
    title: req.body.title,
    image: req.body.imageUrl,
    content: req.body.content,
  });
  res.send({ data: mapPost(updatedPost) });
});

router.delete('/:id', auth, hasRole([ROLES.ADMIN]), async (req, res) => {
  await deletePost(req.params.id);
  res.send({ error: null });
});

router.post('/:postId/comments', auth, async (req, res) => {
  const newComment = await addComment(req.params.postId, {
    content: req.body.content,
    author: req.user.id,
  });

  res.send({ data: mapComment(newComment) });
});

router.delete(
  '/:postId/comments/:commentId',
  auth,
  hasRole([ROLES.ADMIN, ROLES.MODERATOR]),
  async (req, res) => {
    await deleteComment(req.params.postId, req.params.commentId);

    res.send({ error: null });
  },
);

module.exports = router;
