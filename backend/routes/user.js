const express = require('express');
const {
  getUsers,
  updateUser,
  getRoles,
  deleteUser,
} = require('../controllers/user');

const auth = require('../middlewares/auth');
const hasRole = require('../middlewares/hasRole');

const mapUser = require('../helpers/mapUser');

const ROLES = require('../constants/roles');

const router = express.Router({ mergeParams: true });

router.get('/', auth, hasRole([ROLES.ADMIN]), async (req, res) => {
  const users = await getUsers();
  res.send({ data: users.map(mapUser) });
});

router.get('/roles', auth, hasRole([ROLES.ADMIN]), async (req, res) => {
  const roles = getRoles();
  res.send({ data: roles });
});

router.patch('/:id', auth, hasRole([ROLES.ADMIN]), async (req, res) => {
  const user = await updateUser(req.params.id, { role: req.body.roleId });
  res.send({ data: mapUser(user) });
});

router.delete('/:id', auth, hasRole([ROLES.ADMIN]), async (req, res) => {
  const user = await deleteUser(req.params.id);
  res.send({ error: null });
});

module.exports = router;
