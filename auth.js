const express = require('express');
const router = express.Router();
const auth = require('../controllers/authController');

router.get('/login', (req, res) => {
  res.render('login', { error: null });
});

router.post('/login', auth.login);

router.get('/logout', (req, res) => {
  req.session.destroy(() => {
    res.redirect('/login');
  });
});

module.exports = router;
