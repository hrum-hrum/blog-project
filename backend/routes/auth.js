const express = require('express');
const { register, login } = require('../controllers/user');
const mapUser = require('../helpers/mapUser');

const router = express.Router({ mergeParams: true });

router.post('/register', async (req, res) => {
  try {
    const { user, token } = await register(req.body.login, req.body.password);
    res
      .cookie('token', token, { httpOnly: true })
      .send({ data: mapUser(user) });
  } catch (e) {
    res.send({ error: e.message || 'Unknown error' });
  }
});

router.post('/login', async (req, res) => {
  try {
    const { user, token } = await login(req.body.login, req.body.password);

    //httpOnly: true - нет доступа к кукам из js
    res
      .cookie('token', token, { httpOnly: true })
      .send({ data: mapUser(user) });
  } catch (e) {
    res.send({ error: e.message || 'Unknown error' });
  }
});

router.post('/logout', async (req, res) => {
  res.cookie('token', '', { httpOnly: true }).send({});
});

module.exports = router;
