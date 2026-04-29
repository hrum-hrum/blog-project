const User = require('../models/User');
const { verifyToken } = require('../helpers/token');

module.exports = async function (req, res, next) {
  const tokenData = verifyToken(req.cookies.token);
  //console.log('tokenData', tokenData);

  const user = await User.findOne({ _id: tokenData.id });
  //console.log('user', user);

  if (!user) {
    //throw new Error('User not found');
    res.send({ error: 'Authenticated user not found' });
    return;
  }

  req.user = user;
  next();
};
