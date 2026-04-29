const User = require('../models/User');

module.exports = function (roles) {
  return (req, res, next) => {
    //console.log('roles', roles);
    //console.log('user role', req.user.role);

    if (!roles.includes(req.user.role)) {
      res.send({ error: 'You do not have permission to perform this action' });
      return;
    }
    next();
  };
};
